import { z } from "zod";
import { CATEGORY_ORDER, type PackageComposition } from "../exam-policy";

const LOCAL_IMAGE_PATTERN = /^\/assets\/soal\/[A-Za-z0-9._-]+\.(svg|png|jpg|jpeg|webp)$/i;

// Pola deteksi opsi bergambar sama dengan src/components/exam/question-viewer.tsx.
const IMAGE_OPTION_PATTERN = /\.(svg|png|jpg|webp)$/i;

const IMAGE_REF_MESSAGE =
  "Rujukan gambar harus berupa jalur /assets/soal/nama-berkas.(svg|png|jpg|jpeg|webp) atau URL https yang valid";

function isHttpsUrl(value: string): boolean {
  if (!value.startsWith("https://") || /\s/.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.length > 0;
  } catch {
    // URL tidak dapat diurai: perlakukan sebagai rujukan tidak valid.
    return false;
  }
}

export function isValidImageRef(value: string): boolean {
  return LOCAL_IMAGE_PATTERN.test(value) || isHttpsUrl(value);
}

export function isImageOptionText(text: string): boolean {
  return text.startsWith("/") || IMAGE_OPTION_PATTERN.test(text);
}

// Hanya aset lokal terkurasi atau HTTPS yang diterima: menutup http:, javascript:, data:, dan path traversal.
export const imageRefSchema = z.string().refine(isValidImageRef, { message: IMAGE_REF_MESSAGE });

const importOptionSchema = z.object({
  label: z.enum(["A", "B", "C", "D", "E"]),
  optionText: z.string().min(1, { message: "Teks opsi tidak boleh kosong" }),
  isCorrect: z.boolean().optional(),
  scoreWeight: z.number().int().optional(),
});

// Field tak dikenal (mis. number/orderIndex) dibuang oleh zod tanpa menimbulkan galat.
export const importQuestionSchema = z
  .object({
    category: z.enum(["TWK", "TIU", "TKP"]),
    topic: z.string().min(1, { message: "Topik materi wajib diisi" }),
    difficulty: z.enum(["MUDAH", "SEDANG", "SULIT"]).default("SEDANG"),
    questionText: z.string().min(5, { message: "Teks soal minimal 5 karakter" }),
    imageUrl: imageRefSchema.nullable().optional(),
    imageAlt: z.string().nullable().optional(),
    explanation: z.string().min(5, { message: "Pembahasan soal wajib diisi" }),
    reference: z.string().nullable().optional(),
    options: z.array(importOptionSchema).length(5, {
      message: "Soal harus memiliki tepat 5 opsi jawaban (A, B, C, D, E)",
    }),
  })
  .superRefine((question, ctx) => {
    question.options.forEach((option, index) => {
      if (isImageOptionText(option.optionText) && !isValidImageRef(option.optionText)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["options", index, "optionText"],
          message: `Opsi ${option.label} dikenali sebagai gambar. ${IMAGE_REF_MESSAGE}`,
        });
      }
    });
  });

export const importPackageFileSchema = z.object({
  title: z.string().min(3, { message: "Judul paket minimal 3 karakter" }),
  description: z.string().nullable().optional(),
  durationMinutes: z.number().int().positive().optional(),
  twkPassingGrade: z.number().int().positive().optional(),
  tiuPassingGrade: z.number().int().positive().optional(),
  tkpPassingGrade: z.number().int().positive().optional(),
  questions: z.array(importQuestionSchema).min(1, { message: "Berkas harus memuat minimal 1 soal" }),
});

export type ImportQuestion = z.infer<typeof importQuestionSchema>;
export type ImportPackageFile = z.infer<typeof importPackageFileSchema>;

// Bentuk lama (array soal saja) dibungkus menjadi berkas paket agar satu skema melayani keduanya.
export function normalizeImportInput(raw: unknown, fallbackTitle: string): unknown {
  if (Array.isArray(raw)) {
    return { title: fallbackTitle, questions: raw };
  }
  return raw;
}

export interface AuditIssue {
  /** Posisi 0-based soal di berkas; null untuk isu tingkat paket. */
  questionIndex: number | null;
  code: string;
  message: string;
}

export interface AuditReport {
  errors: AuditIssue[];
  warnings: AuditIssue[];
  counts: PackageComposition;
  total: number;
}

const LABELS = ["A", "B", "C", "D", "E"] as const;
const MIN_QUESTIONS_FOR_BIAS_CHECK = 10;
const MAX_KEY_SHARE = 0.4;
const MAX_LONGEST_KEY_SHARE = 0.5;

function normalizeText(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}

function isBlank(value: string | null | undefined): boolean {
  return value === null || value === undefined || value.trim() === "";
}

function hasImage(question: ImportQuestion): boolean {
  return !isBlank(question.imageUrl) || question.options.some((o) => isImageOptionText(o.optionText));
}

function percent(share: number): string {
  return `${Math.round(share * 100)}%`;
}

type ImportOption = ImportQuestion["options"][number];

// Opsi gambar diberi panjang -1 agar tidak ikut dibandingkan sebagai "terpanjang".
function textLength(option: ImportOption): number {
  return isImageOptionText(option.optionText) ? -1 : option.optionText.trim().length;
}

function isStrictlyLongest(target: ImportOption, options: ImportOption[]): boolean {
  const targetLength = textLength(target);
  return options.filter((o) => o !== target).every((o) => targetLength > textLength(o));
}

/**
 * Audit murni dan deterministik atas satu paket utuh. Tidak melakukan IO.
 * Galat memblokir penyimpanan/penerbitan; peringatan hanya informatif.
 */
export function auditPackage(questions: ImportQuestion[], composition: PackageComposition): AuditReport {
  const errors: AuditIssue[] = [];
  const warnings: AuditIssue[] = [];
  const counts: PackageComposition = { TWK: 0, TIU: 0, TKP: 0 };

  const seenTexts = new Map<string, number>();
  const keyLetters: Record<"TWK" | "TIU", string[]> = { TWK: [], TIU: [] };
  // Hanya soal dengan kunci tunggal berteks yang ikut dihitung pada statistik opsi terpanjang.
  const longestStats: Record<"TWK" | "TIU" | "TKP", { eligible: number; longest: number }> = {
    TWK: { eligible: 0, longest: 0 },
    TIU: { eligible: 0, longest: 0 },
    TKP: { eligible: 0, longest: 0 },
  };

  questions.forEach((question, index) => {
    const no = index + 1;
    counts[question.category] += 1;

    const addError = (code: string, message: string) =>
      errors.push({ questionIndex: index, code, message: `Soal nomor ${no}: ${message}` });
    const addWarning = (code: string, message: string) =>
      warnings.push({ questionIndex: index, code, message: `Soal nomor ${no}: ${message}` });

    const labelSet = new Set<string>(question.options.map((o) => o.label));
    if (labelSet.size !== question.options.length || LABELS.some((l) => !labelSet.has(l))) {
      addError("LABEL_OPSI_TIDAK_VALID", "label opsi harus tepat A, B, C, D, dan E tanpa duplikat.");
    }

    // Soal figural memakai kalimat tanya yang sama dan hanya berbeda pada gambar; kuncinya
    // ikut memuat gambar dan opsi agar templat yang sah tidak dianggap duplikat.
    const normalized = hasImage(question)
      ? [
          normalizeText(question.questionText),
          (question.imageUrl ?? "").trim(),
          ...question.options.map((o) => o.optionText.trim()),
        ].join("|")
      : normalizeText(question.questionText);
    const firstSeen = seenTexts.get(normalized);
    if (firstSeen === undefined) {
      seenTexts.set(normalized, no);
    } else {
      addError("SOAL_DUPLIKAT", `soal identik (teks, gambar, dan opsi) dengan soal nomor ${firstSeen}.`);
    }

    if (question.category === "TKP") {
      const invalid = question.options.filter(
        (o) => o.scoreWeight === undefined || !Number.isInteger(o.scoreWeight) || o.scoreWeight < 1 || o.scoreWeight > 5,
      );
      if (invalid.length > 0) {
        addError(
          "TKP_BOBOT_TIDAK_VALID",
          `opsi ${invalid.map((o) => o.label).join(", ")} harus memiliki bobot bilangan bulat 1 sampai 5 (nilai 0 atau kosong tidak diterima).`,
        );
      }
      const fives = question.options.filter((o) => o.scoreWeight === 5);
      if (fives.length !== 1) {
        addError("TKP_BOBOT_LIMA_TIDAK_TEPAT_SATU", `harus ada tepat satu opsi berbobot 5, ditemukan ${fives.length}.`);
      }
      if (invalid.length === 0) {
        const distinct = new Set(question.options.map((o) => o.scoreWeight));
        if (distinct.size !== question.options.length) {
          addWarning(
            "TKP_BOBOT_TIDAK_BERBEDA",
            `bobot opsi tidak saling berbeda (${question.options.map((o) => o.scoreWeight).join(", ")}); disarankan 1 sampai 5 masing-masing sekali.`,
          );
        }
      }
      const [best] = fives;
      if (fives.length === 1 && best !== undefined && textLength(best) >= 0) {
        longestStats.TKP.eligible += 1;
        if (isStrictlyLongest(best, question.options)) longestStats.TKP.longest += 1;
      }
    } else {
      const keys = question.options.filter((o) => o.isCorrect === true);
      const [key] = keys;
      if (keys.length !== 1 || key === undefined) {
        addError("KUNCI_TIDAK_TEPAT_SATU", `harus ada tepat satu kunci jawaban, ditemukan ${keys.length}.`);
      } else {
        keyLetters[question.category].push(key.label);
        if (textLength(key) >= 0) {
          longestStats[question.category].eligible += 1;
          if (isStrictlyLongest(key, question.options)) longestStats[question.category].longest += 1;
        }
      }
    }

    if (hasImage(question) && isBlank(question.imageAlt)) {
      addWarning("ALT_GAMBAR_HILANG", "memuat gambar tetapi teks alternatif (imageAlt) belum diisi.");
    }
  });

  for (const category of CATEGORY_ORDER) {
    if (counts[category] !== composition[category]) {
      errors.push({
        questionIndex: null,
        code: "KOMPOSISI_TIDAK_SESUAI",
        message: `Jumlah soal ${category} harus ${composition[category]}, tetapi berkas memuat ${counts[category]}.`,
      });
    }
  }

  // Bias hanya diperiksa bila sampel cukup besar agar tidak berisik pada paket kecil.
  for (const category of ["TWK", "TIU"] as const) {
    const letters = keyLetters[category];
    if (counts[category] < MIN_QUESTIONS_FOR_BIAS_CHECK || letters.length === 0) continue;
    for (const letter of LABELS) {
      const used = letters.filter((l) => l === letter).length;
      const share = used / letters.length;
      if (used === 0) {
        warnings.push({
          questionIndex: null,
          code: "KUNCI_HURUF_TIDAK_PERNAH",
          message: `Kategori ${category}: huruf ${letter} tidak pernah menjadi kunci jawaban.`,
        });
      } else if (share > MAX_KEY_SHARE) {
        warnings.push({
          questionIndex: null,
          code: "KUNCI_POSISI_TIMPANG",
          message: `Kategori ${category}: huruf ${letter} menjadi kunci pada ${percent(share)} soal (batas wajar ${percent(MAX_KEY_SHARE)}).`,
        });
      }
    }
  }

  for (const category of CATEGORY_ORDER) {
    const stats = longestStats[category];
    if (counts[category] < MIN_QUESTIONS_FOR_BIAS_CHECK || stats.eligible === 0) continue;
    const share = stats.longest / stats.eligible;
    if (share > MAX_LONGEST_KEY_SHARE) {
      const subject = category === "TKP" ? "opsi berbobot 5" : "kunci jawaban";
      warnings.push({
        questionIndex: null,
        code: "KUNCI_OPSI_TERPANJANG",
        message: `Kategori ${category}: ${subject} adalah opsi terpanjang pada ${percent(share)} soal sehingga mudah ditebak.`,
      });
    }
  }

  return { errors, warnings, counts, total: questions.length };
}

export function hasBlockingErrors(report: AuditReport): boolean {
  return report.errors.length > 0;
}

// Urutan penyimpanan TWK, TIU, TKP; stabil mengikuti urutan berkas dalam tiap kategori.
export function orderForStorage<T extends { category: "TWK" | "TIU" | "TKP" }>(questions: readonly T[]): T[] {
  return CATEGORY_ORDER.flatMap((category) => questions.filter((q) => q.category === category));
}
