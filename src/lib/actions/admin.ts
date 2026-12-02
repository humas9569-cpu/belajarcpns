"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { QuestionCategory, PackageStatus, ContentStatus } from "@/types";
import { z, type ZodError, type ZodIssue } from "zod";
import { DEFAULT_PACKAGE_COMPOSITION } from "@/lib/exam-policy";
import {
  auditPackage,
  hasBlockingErrors,
  importPackageFileSchema,
  importQuestionSchema,
  isImageOptionText,
  normalizeImportInput,
  orderForStorage,
  type AuditIssue,
  type AuditReport,
  type ImportPackageFile,
} from "@/lib/validations/package-import";

/**
 * Helper untuk mencatat aktivitas sensitif admin ke tabel AdminAuditLog
 */
export async function logAdminAction(
  adminId: string,
  action: string,
  targetEntity: string,
  entityId: string,
  details?: string
) {
  try {
    await prisma.adminAuditLog.create({
      data: {
        adminId,
        action,
        targetEntity,
        entityId,
        details,
      },
    });
  } catch (error) {
    console.error("Gagal mencatat audit log admin:", error);
  }
}

/**
 * Verifikasi apakah sesi saat ini adalah role ADMIN
 */
async function requireAdminUser() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Akses ditolak: Memerlukan hak akses Administrator.");
  }
  return user;
}

// -------------------------------------------------------------
// 1. MANAJEMEN PENGGUNA (T-039)
// -------------------------------------------------------------

export async function toggleUserSuspendAction(
  targetUserId: string,
  isSuspended: boolean
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdminUser();

    // Dilarang suspend akun diri sendiri
    if (admin.id === targetUserId) {
      return { success: false, error: "Tidak dapat menangguhkan akun Anda sendiri." };
    }

    const updatedUser = await prisma.user.update({
      where: { id: targetUserId },
      data: { isSuspended },
    });

    await logAdminAction(
      admin.id,
      isSuspended ? "SUSPEND_USER" : "UNSUSPEND_USER",
      "User",
      targetUserId,
      `Status penangguhan pengguna ${updatedUser.email} diubah menjadi: ${isSuspended}`
    );

    revalidatePath("/admin/pengguna");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Gagal mengubah status pengguna.",
    };
  }
}

// -------------------------------------------------------------
// 2. CRUD BANK SOAL (T-040)
// -------------------------------------------------------------

export interface CreateQuestionInput {
  category: "TWK" | "TIU" | "TKP";
  topic: string;
  difficulty: "MUDAH" | "SEDANG" | "SULIT";
  questionText: string;
  imageUrl?: string;
  imageAlt?: string;
  explanation: string;
  reference?: string;
  options: {
    label: string; // A, B, C, D, E
    optionText: string;
    isCorrect?: boolean;
    scoreWeight?: number;
  }[];
}

export async function createQuestionAction(
  input: CreateQuestionInput
): Promise<{ success: boolean; questionId?: string; error?: string }> {
  try {
    const admin = await requireAdminUser();

    if (!input.topic || !input.questionText || !input.explanation) {
      return { success: false, error: "Seluruh bidang wajib harus diisi." };
    }

    if (input.options.length < 5) {
      return { success: false, error: "Soal harus memiliki 5 pilihan opsi jawaban (A, B, C, D, E)." };
    }

    // Buat record pertanyaan beserta opsi
    const question = await prisma.question.create({
      data: {
        category: input.category,
        topic: input.topic.trim(),
        difficulty: input.difficulty,
        questionText: input.questionText.trim(),
        imageUrl: input.imageUrl?.trim() || null,
        imageAlt: input.imageAlt?.trim() || null,
        explanation: input.explanation.trim(),
        reference: input.reference?.trim() || null,
        options: {
          create: input.options.map((opt) => ({
            label: opt.label,
            optionText: opt.optionText.trim(),
            isCorrect: input.category !== "TKP" ? !!opt.isCorrect : false,
            scoreWeight: input.category === "TKP" ? Number(opt.scoreWeight) || 1 : 0,
          })),
        },
      },
    });

    await logAdminAction(
      admin.id,
      "CREATE_QUESTION",
      "Question",
      question.id,
      `Membuat butir soal baru kategori ${input.category} topik ${input.topic}`
    );

    revalidatePath("/admin/soal");
    return { success: true, questionId: question.id };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Gagal menambahkan butir soal.",
    };
  }
}

export async function deleteQuestionAction(
  questionId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdminUser();

    await prisma.question.delete({
      where: { id: questionId },
    });

    await logAdminAction(
      admin.id,
      "DELETE_QUESTION",
      "Question",
      questionId,
      `Menghapus butir soal ID: ${questionId}`
    );

    revalidatePath("/admin/soal");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Gagal menghapus butir soal.",
    };
  }
}

export interface UpdateQuestionInput {
  id: string;
  category: "TWK" | "TIU" | "TKP";
  topic: string;
  difficulty: "MUDAH" | "SEDANG" | "SULIT";
  questionText: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  explanation: string;
  reference?: string | null;
  options: {
    id?: string;
    label: string; // A, B, C, D, E
    optionText: string;
    isCorrect?: boolean;
    scoreWeight?: number;
  }[];
}

export async function updateQuestionAction(
  input: UpdateQuestionInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdminUser();

    if (!input.id || !input.topic || !input.questionText || !input.explanation) {
      return { success: false, error: "Seluruh bidang wajib harus diisi." };
    }

    if (!input.options || input.options.length < 5) {
      return { success: false, error: "Soal harus memiliki 5 pilihan opsi jawaban (A, B, C, D, E)." };
    }

    await prisma.$transaction(async (tx) => {
      await tx.question.update({
        where: { id: input.id },
        data: {
          category: input.category,
          topic: input.topic.trim(),
          difficulty: input.difficulty,
          questionText: input.questionText.trim(),
          imageUrl: input.imageUrl?.trim() || null,
          imageAlt: input.imageAlt?.trim() || null,
          explanation: input.explanation.trim(),
          reference: input.reference?.trim() || null,
        },
      });

      for (const opt of input.options) {
        await tx.answerOption.upsert({
          where: {
            questionId_label: {
              questionId: input.id,
              label: opt.label,
            },
          },
          update: {
            optionText: opt.optionText.trim(),
            isCorrect: input.category !== "TKP" ? !!opt.isCorrect : false,
            scoreWeight: input.category === "TKP" ? Math.max(1, Math.min(5, Number(opt.scoreWeight) || 1)) : 0,
          },
          create: {
            questionId: input.id,
            label: opt.label,
            optionText: opt.optionText.trim(),
            isCorrect: input.category !== "TKP" ? !!opt.isCorrect : false,
            scoreWeight: input.category === "TKP" ? Math.max(1, Math.min(5, Number(opt.scoreWeight) || 1)) : 0,
          },
        });
      }

      await tx.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: "UPDATE_QUESTION",
          targetEntity: "Question",
          entityId: input.id,
          details: `Memperbarui butir soal ID: ${input.id} topik: ${input.topic}`,
        },
      });
    });

    revalidatePath("/admin/soal");
    revalidatePath("/admin/paket-ujian");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Gagal memperbarui butir soal.",
    };
  }
}

// -------------------------------------------------------------
// 3. MANAJEMEN PAKET UJIAN (T-041)
// -------------------------------------------------------------

export interface CreatePackageInput {
  title: string;
  description?: string;
  durationMinutes: number;
  twkPassingGrade: number;
  tiuPassingGrade: number;
  tkpPassingGrade: number;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  questionIds?: string[];
}

export async function createExamPackageAction(
  input: CreatePackageInput
): Promise<{ success: boolean; packageId?: string; error?: string }> {
  try {
    const admin = await requireAdminUser();

    if (!input.title || input.title.trim().length < 3) {
      return { success: false, error: "Judul paket minimal 3 karakter." };
    }

    const examPackage = await prisma.examPackage.create({
      data: {
        title: input.title.trim(),
        description: input.description?.trim() || null,
        durationMinutes: input.durationMinutes || 100,
        twkPassingGrade: input.twkPassingGrade || 65,
        tiuPassingGrade: input.tiuPassingGrade || 80,
        tkpPassingGrade: input.tkpPassingGrade || 166,
        status: input.status as PackageStatus,
      },
    });

    // Jika ada soal yang dipilih, hubungkan ke paket
    if (input.questionIds && input.questionIds.length > 0) {
      await prisma.packageQuestion.createMany({
        data: input.questionIds.map((qId, idx) => ({
          packageId: examPackage.id,
          questionId: qId,
          orderIndex: idx + 1,
        })),
      });
    }

    await logAdminAction(
      admin.id,
      "CREATE_EXAM_PACKAGE",
      "ExamPackage",
      examPackage.id,
      `Membuat paket ujian "${examPackage.title}" status ${examPackage.status}`
    );

    revalidatePath("/admin/paket-ujian");
    revalidatePath("/dashboard/ujian");
    return { success: true, packageId: examPackage.id };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Gagal membuat paket ujian.",
    };
  }
}

export async function togglePackageStatusAction(
  packageId: string,
  newStatus: "DRAFT" | "PUBLISHED" | "ARCHIVED"
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdminUser();

    // Gerbang yang sama dengan impor: paket yang belum lolos audit tidak boleh tampil bagi peserta.
    if (newStatus === "PUBLISHED") {
      const blockers = await collectPublishBlockers(packageId);
      if (blockers === null) {
        return { success: false, error: "Paket ujian tidak ditemukan." };
      }
      if (blockers.length > 0) {
        return { success: false, error: summarizeBlockers(blockers) };
      }
    }

    const updated = await prisma.examPackage.update({
      where: { id: packageId },
      data: { status: newStatus },
    });

    await logAdminAction(
      admin.id,
      "UPDATE_PACKAGE_STATUS",
      "ExamPackage",
      packageId,
      `Mengubah status paket "${updated.title}" menjadi: ${newStatus}`
    );

    revalidatePath("/admin/paket-ujian");
    revalidatePath("/dashboard/ujian");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Gagal memperbarui status paket.",
    };
  }
}

export async function cloneExamPackageAction(
  packageId: string,
  newTitle?: string
): Promise<{ success: boolean; newPackageId?: string; error?: string }> {
  try {
    const admin = await requireAdminUser();

    const original = await prisma.examPackage.findUnique({
      where: { id: packageId },
      include: {
        packageQuestions: {
          orderBy: { orderIndex: "asc" },
          include: {
            question: {
              include: { options: true },
            },
          },
        },
      },
    });

    if (!original) {
      return { success: false, error: "Paket ujian sumber tidak ditemukan." };
    }

    const title = newTitle?.trim() || `${original.title} (Salinan)`;

    const newPackage = await prisma.$transaction(async (tx) => {
      const pkg = await tx.examPackage.create({
        data: {
          title,
          description: original.description ? `Salinan dari: ${original.title}. ${original.description}` : null,
          durationMinutes: original.durationMinutes,
          twkPassingGrade: original.twkPassingGrade,
          tiuPassingGrade: original.tiuPassingGrade,
          tkpPassingGrade: original.tkpPassingGrade,
          status: "DRAFT",
        },
      });

      for (const pq of original.packageQuestions) {
        const q = pq.question;
        const clonedQ = await tx.question.create({
          data: {
            category: q.category,
            topic: q.topic,
            difficulty: q.difficulty,
            questionText: q.questionText,
            imageUrl: q.imageUrl,
            imageAlt: q.imageAlt,
            explanation: q.explanation,
            reference: q.reference,
            options: {
              create: q.options.map((opt) => ({
                label: opt.label,
                optionText: opt.optionText,
                isCorrect: opt.isCorrect,
                scoreWeight: opt.scoreWeight,
              })),
            },
          },
        });

        await tx.packageQuestion.create({
          data: {
            packageId: pkg.id,
            questionId: clonedQ.id,
            orderIndex: pq.orderIndex,
          },
        });
      }

      await tx.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: "CLONE_PACKAGE",
          targetEntity: "ExamPackage",
          entityId: pkg.id,
          details: `Mengkloning paket ID: ${packageId} menjadi paket baru ID: ${pkg.id} (${title})`,
        },
      });

      return pkg;
    });

    revalidatePath("/admin/paket-ujian");
    return { success: true, newPackageId: newPackage.id };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Gagal mengkloning paket ujian.",
    };
  }
}

// --- Gerbang validasi impor & publikasi -------------------------------------------------

const MAX_SCHEMA_ISSUES = 100;
const MAX_BLOCKERS_IN_MESSAGE = 5;

const FIELD_LABELS: Record<string, string> = {
  title: "judul paket",
  description: "deskripsi paket",
  durationMinutes: "durasi",
  twkPassingGrade: "passing grade TWK",
  tiuPassingGrade: "passing grade TIU",
  tkpPassingGrade: "passing grade TKP",
  questions: "daftar soal",
  category: "kategori",
  topic: "topik",
  difficulty: "tingkat kesulitan",
  questionText: "teks soal",
  imageUrl: "rujukan gambar (imageUrl)",
  imageAlt: "teks alternatif gambar (imageAlt)",
  explanation: "pembahasan",
  reference: "rujukan materi",
  options: "opsi jawaban",
  label: "label",
  optionText: "teks opsi",
  isCorrect: "penanda kunci (isCorrect)",
  scoreWeight: "bobot (scoreWeight)",
};

function describePath(path: ReadonlyArray<string | number>): string {
  const parts: string[] = [];
  path.forEach((segment, position) => {
    if (typeof segment === "number") {
      // Indeks setelah "options" adalah posisi opsi; indeks lain tidak perlu disebut.
      if (path[position - 1] === "options") parts.push(`ke-${segment + 1}`);
      return;
    }
    parts.push(FIELD_LABELS[segment] ?? segment);
  });
  return parts.join(" ");
}

function describeZodIssue(issue: ZodIssue): string {
  switch (issue.code) {
    case "invalid_type":
      return issue.received === "undefined"
        ? "wajib diisi"
        : `tipe data tidak sesuai (diharapkan ${issue.expected})`;
    case "invalid_enum_value":
      return `nilai "${String(issue.received)}" tidak dikenali (pilihan: ${issue.options.join(", ")})`;
    default:
      return issue.message;
  }
}

/** Mengubah galat skema zod menjadi AuditIssue berbahasa Indonesia agar UI menampilkan satu daftar yang seragam. */
function zodErrorToIssues(error: ZodError): AuditIssue[] {
  const seen = new Set<string>();
  const issues: AuditIssue[] = [];
  for (const issue of error.issues) {
    const indexPosition = issue.path.findIndex((segment) => typeof segment === "number");
    const questionIndexSegment = indexPosition === -1 ? undefined : issue.path[indexPosition];
    const questionIndex = typeof questionIndexSegment === "number" ? questionIndexSegment : null;
    const field = describePath(questionIndex === null ? issue.path : issue.path.slice(indexPosition + 1));
    const detail = describeZodIssue(issue);
    const message =
      questionIndex === null
        ? `Berkas paket, ${field || "isi berkas"}: ${detail}`
        : `Soal nomor ${questionIndex + 1}: ${field ? `${field}: ` : ""}${detail}`;
    if (seen.has(message)) continue;
    seen.add(message);
    issues.push({ questionIndex, code: `SKEMA_${issue.code.toUpperCase()}`, message });
  }
  if (issues.length > MAX_SCHEMA_ISSUES) {
    const hidden = issues.length - MAX_SCHEMA_ISSUES;
    return [
      ...issues.slice(0, MAX_SCHEMA_ISSUES),
      {
        questionIndex: null,
        code: "SKEMA_TERPOTONG",
        message: `Masih ada ${hidden} kesalahan format lain yang tidak ditampilkan. Perbaiki yang di atas lalu periksa ulang.`,
      },
    ];
  }
  return issues;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Hitungan kasar per kategori dari data mentah, supaya ringkasan tetap berguna saat skema gagal. */
function tallyCategories(value: unknown): { counts: Record<"TWK" | "TIU" | "TKP", number>; total: number } {
  const counts = { TWK: 0, TIU: 0, TKP: 0 };
  const questions = isRecord(value) ? value.questions : undefined;
  if (!Array.isArray(questions)) return { counts, total: 0 };
  for (const item of questions) {
    if (!isRecord(item)) continue;
    const category = item.category;
    if (category === "TWK" || category === "TIU" || category === "TKP") counts[category] += 1;
  }
  return { counts, total: questions.length };
}

type ParsedImport = { ok: true; data: ImportPackageFile } | { ok: false; report: AuditReport };

function parseImportInput(raw: unknown): ParsedImport {
  const normalized = normalizeImportInput(raw, "");
  const result = importPackageFileSchema.safeParse(normalized);
  if (result.success) return { ok: true, data: result.data };
  const { counts, total } = tallyCategories(normalized);
  return { ok: false, report: { errors: zodErrorToIssues(result.error), warnings: [], counts, total } };
}

function summarizeBlockers(blockers: AuditIssue[]): string {
  const shown = blockers.slice(0, MAX_BLOCKERS_IN_MESSAGE).map((issue) => issue.message);
  const rest = blockers.length - shown.length;
  const tail = rest > 0 ? `, dan ${rest} lainnya` : "";
  return `Paket belum dapat dipublikasikan karena ${blockers.length} kesalahan: ${shown.join(" ")}${tail}`;
}

/**
 * Memuat soal paket dari basis data lalu menjalankan audit yang sama dengan impor.
 * Mengembalikan null bila paket tidak ada; daftar kosong berarti lolos.
 */
async function collectPublishBlockers(packageId: string): Promise<AuditIssue[] | null> {
  const examPackage = await prisma.examPackage.findUnique({
    where: { id: packageId },
    select: {
      packageQuestions: {
        orderBy: { orderIndex: "asc" },
        select: {
          question: {
            select: {
              category: true,
              topic: true,
              difficulty: true,
              questionText: true,
              imageUrl: true,
              imageAlt: true,
              explanation: true,
              reference: true,
              options: {
                orderBy: { label: "asc" },
                select: { label: true, optionText: true, isCorrect: true, scoreWeight: true },
              },
            },
          },
        },
      },
    },
  });
  if (!examPackage) return null;

  // Baris basis data diperlakukan sebagai data tak tepercaya: dipetakan lewat skema yang sama dengan impor.
  const parsed = z
    .array(importQuestionSchema)
    .safeParse(examPackage.packageQuestions.map((link) => link.question));
  if (!parsed.success) return zodErrorToIssues(parsed.error);

  const report = auditPackage(parsed.data, DEFAULT_PACKAGE_COMPOSITION);
  return report.errors;
}

export interface ImportPreviewResult {
  success: boolean;
  report?: AuditReport;
  /** Rujukan gambar unik yang sudah lolos validasi, untuk pratinjau di UI. */
  imageRefs?: string[];
  error?: string;
}

export async function previewImportPackageAction(raw: unknown): Promise<ImportPreviewResult> {
  try {
    await requireAdminUser();

    const parsed = parseImportInput(raw);
    if (!parsed.ok) {
      return { success: true, report: parsed.report, imageRefs: [] };
    }

    const questions = parsed.data.questions;
    const report = auditPackage(questions, DEFAULT_PACKAGE_COMPOSITION);

    // Soal figural dengan kalimat tanya sama lazim dipakai berulang; teks saja tidak
    // menandai duplikat bagi soal bergambar, jadi hanya soal tanpa gambar yang dicek.
    const bankCandidates = questions
      .map((question, index) => ({ index, text: question.questionText.trim(), question }))
      .filter(
        ({ question }) =>
          !question.imageUrl && !question.options.some((option) => isImageOptionText(option.optionText)),
      );
    const bankWarnings: AuditIssue[] = [];
    if (bankCandidates.length > 0) {
      const existing = await prisma.question.findMany({
        where: { questionText: { in: [...new Set(bankCandidates.map((c) => c.text))] } },
        select: { questionText: true },
      });
      const existingTexts = new Set(existing.map((row) => row.questionText));
      for (const candidate of bankCandidates) {
        if (existingTexts.has(candidate.text)) {
          bankWarnings.push({
            questionIndex: candidate.index,
            code: "SOAL_SUDAH_ADA_DI_BANK",
            message: `Soal nomor ${candidate.index + 1}: teks yang sama persis sudah ada di bank soal.`,
          });
        }
      }
    }

    const imageRefs = new Set<string>();
    for (const question of questions) {
      if (question.imageUrl) imageRefs.add(question.imageUrl);
      for (const option of question.options) {
        if (isImageOptionText(option.optionText)) imageRefs.add(option.optionText);
      }
    }

    return {
      success: true,
      report: { ...report, warnings: [...report.warnings, ...bankWarnings] },
      imageRefs: [...imageRefs],
    };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Gagal memeriksa berkas paket.",
    };
  }
}

export async function importExamPackageAction(
  raw: unknown
): Promise<{ success: boolean; packageId?: string; error?: string; report?: AuditReport }> {
  try {
    const admin = await requireAdminUser();

    // Hasil pratinjau dari klien tidak dipercaya: berkas diurai dan diaudit ulang di server.
    const parsed = parseImportInput(raw);
    if (!parsed.ok) {
      return {
        success: false,
        error: "Berkas belum memenuhi aturan format. Periksa daftar kesalahan.",
        report: parsed.report,
      };
    }

    const input = parsed.data;
    const report = auditPackage(input.questions, DEFAULT_PACKAGE_COMPOSITION);
    if (hasBlockingErrors(report)) {
      return {
        success: false,
        error: `Berkas ditolak karena ${report.errors.length} kesalahan. Periksa daftar kesalahan.`,
        report,
      };
    }

    const ordered = orderForStorage(input.questions);

    const newPackage = await prisma.$transaction(
      async (tx) => {
        const pkg = await tx.examPackage.create({
          data: {
            title: input.title.trim(),
            description: input.description?.trim() || null,
            durationMinutes: input.durationMinutes ?? 100,
            twkPassingGrade: input.twkPassingGrade ?? 65,
            tiuPassingGrade: input.tiuPassingGrade ?? 80,
            tkpPassingGrade: input.tkpPassingGrade ?? 166,
            status: "DRAFT",
          },
        });

        for (let i = 0; i < ordered.length; i++) {
          const item = ordered[i];
          const q = await tx.question.create({
            data: {
              category: item.category,
              topic: item.topic.trim(),
              difficulty: item.difficulty,
              questionText: item.questionText.trim(),
              imageUrl: item.imageUrl?.trim() || null,
              imageAlt: item.imageAlt?.trim() || null,
              explanation: item.explanation.trim(),
              reference: item.reference?.trim() || null,
              options: {
                create: item.options.map((opt) => ({
                  label: opt.label,
                  optionText: opt.optionText.trim(),
                  isCorrect: item.category !== "TKP" && opt.isCorrect === true,
                  // Bobot TKP sudah lolos audit (bilangan bulat 1 sampai 5), jadi disimpan apa adanya.
                  scoreWeight: item.category === "TKP" ? (opt.scoreWeight ?? 0) : 0,
                })),
              },
            },
          });

          await tx.packageQuestion.create({
            data: {
              packageId: pkg.id,
              questionId: q.id,
              orderIndex: i + 1,
            },
          });
        }

        await tx.adminAuditLog.create({
          data: {
            adminId: admin.id,
            action: "IMPORT_PACKAGE",
            targetEntity: "ExamPackage",
            entityId: pkg.id,
            details: `Mengimpor paket baru ID: ${pkg.id} (${input.title}) dengan ${ordered.length} butir soal`,
          },
        });

        return pkg;
      },
      { timeout: 60000 }
    );

    revalidatePath("/admin/paket-ujian");
    return { success: true, packageId: newPackage.id };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Gagal mengimpor paket ujian.",
    };
  }
}

// -------------------------------------------------------------
// 4. EDITOR MODUL MATERI BELAJAR (T-042)
// -------------------------------------------------------------

export interface CreateMaterialInput {
  title: string;
  slug: string;
  category: "TWK" | "TIU" | "TKP";
  readingTimeMinutes: number;
  content: string;
  status: "DRAFT" | "PUBLISHED";
  orderIndex?: number;
}

export async function createMaterialAction(
  input: CreateMaterialInput
): Promise<{ success: boolean; materialId?: string; error?: string }> {
  try {
    const admin = await requireAdminUser();

    if (!input.title || !input.slug || !input.content) {
      return { success: false, error: "Judul, slug, dan isi konten materi wajib diisi." };
    }

    const material = await prisma.learningMaterial.create({
      data: {
        title: input.title.trim(),
        slug: input.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-"),
        category: input.category,
        readingTimeMinutes: input.readingTimeMinutes || 5,
        content: input.content.trim(),
        status: input.status as ContentStatus,
        orderIndex: input.orderIndex || 0,
      },
    });

    await logAdminAction(
      admin.id,
      "CREATE_LEARNING_MATERIAL",
      "LearningMaterial",
      material.id,
      `Membuat modul belajar baru "${material.title}" (${material.category})`
    );

    revalidatePath("/admin/materi");
    revalidatePath("/dashboard/materi");
    return { success: true, materialId: material.id };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Gagal menambahkan modul materi.",
    };
  }
}

export async function deleteMaterialAction(
  materialId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireAdminUser();

    await prisma.learningMaterial.delete({
      where: { id: materialId },
    });

    await logAdminAction(
      admin.id,
      "DELETE_LEARNING_MATERIAL",
      "LearningMaterial",
      materialId,
      `Menghapus modul belajar ID: ${materialId}`
    );

    revalidatePath("/admin/materi");
    revalidatePath("/dashboard/materi");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Gagal menghapus modul materi.",
    };
  }
}
