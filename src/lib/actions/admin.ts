"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { QuestionCategory, PackageStatus, ContentStatus } from "@/types";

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

    const updated = await prisma.examPackage.update({
      where: { id: packageId },
      data: { status: newStatus as PackageStatus },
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

export interface ImportPackageQuestionItem {
  number?: number;
  category: "TWK" | "TIU" | "TKP";
  topic: string;
  difficulty?: "MUDAH" | "SEDANG" | "SULIT";
  questionText: string;
  imageUrl?: string | null;
  explanation: string;
  reference?: string | null;
  options: {
    label: string; // A..E
    optionText: string;
    isCorrect?: boolean;
    scoreWeight?: number;
  }[];
}

export interface ImportExamPackageInput {
  title: string;
  description?: string;
  durationMinutes?: number;
  twkPassingGrade?: number;
  tiuPassingGrade?: number;
  tkpPassingGrade?: number;
  questions: ImportPackageQuestionItem[];
}

export async function importExamPackageAction(
  input: ImportExamPackageInput
): Promise<{ success: boolean; packageId?: string; error?: string }> {
  try {
    const admin = await requireAdminUser();

    if (!input.title || input.title.trim().length < 3) {
      return { success: false, error: "Judul paket minimal 3 karakter." };
    }

    if (!input.questions || input.questions.length === 0) {
      return { success: false, error: "Data butir soal impor tidak boleh kosong." };
    }

    const newPackage = await prisma.$transaction(async (tx) => {
      const pkg = await tx.examPackage.create({
        data: {
          title: input.title.trim(),
          description: input.description?.trim() || null,
          durationMinutes: input.durationMinutes || 100,
          twkPassingGrade: input.twkPassingGrade || 65,
          tiuPassingGrade: input.tiuPassingGrade || 80,
          tkpPassingGrade: input.tkpPassingGrade || 166,
          status: "DRAFT",
        },
      });

      for (let i = 0; i < input.questions.length; i++) {
        const item = input.questions[i];
        const q = await tx.question.create({
          data: {
            category: item.category,
            topic: item.topic.trim(),
            difficulty: item.difficulty || "SEDANG",
            questionText: item.questionText.trim(),
            imageUrl: item.imageUrl?.trim() || null,
            explanation: item.explanation.trim(),
            reference: item.reference?.trim() || null,
            options: {
              create: item.options.map((opt) => ({
                label: opt.label,
                optionText: opt.optionText.trim(),
                isCorrect: item.category !== "TKP" ? !!opt.isCorrect : false,
                scoreWeight: item.category === "TKP" ? Math.max(1, Math.min(5, Number(opt.scoreWeight) || 1)) : 0,
              })),
            },
          },
        });

        await tx.packageQuestion.create({
          data: {
            packageId: pkg.id,
            questionId: q.id,
            orderIndex: item.number || i + 1,
          },
        });
      }

      await tx.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: "IMPORT_PACKAGE",
          targetEntity: "ExamPackage",
          entityId: pkg.id,
          details: `Mengimpor paket baru ID: ${pkg.id} (${input.title}) dengan ${input.questions.length} butir soal`,
        },
      });

      return pkg;
    });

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
