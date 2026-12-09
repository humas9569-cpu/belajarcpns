import type { Prisma } from "@prisma/client";
import type { QuestionCategory } from "@/types";

/**
 * ZERO-LEAK ANSWER POLICY (AGENTS.md aturan #1)
 *
 * Selama ExamAttempt.isCompleted == false, peserta tidak boleh menerima
 * isCorrect, scoreWeight (opsi) serta explanation, reference (soal).
 * Satu-satunya sumber kebenaran proyeksi soal aktif ada di berkas ini; rute API
 * dan halaman ujian wajib memakai select dan mapper di bawah, tanpa select sendiri.
 */

/** Field rahasia yang DILARANG ada pada soal aktif. */
export const FORBIDDEN_QUESTION_FIELDS = ["explanation", "reference"] as const;

/** Field rahasia yang DILARANG ada pada opsi jawaban aktif. */
export const FORBIDDEN_OPTION_FIELDS = ["isCorrect", "scoreWeight"] as const;

// PENTING (Zero-Leak Answer Policy): DILARANG memuat isCorrect & scoreWeight
export const EXAM_OPTION_SELECT = {
  id: true,
  label: true,
  optionText: true,
} satisfies Prisma.AnswerOptionSelect;

// PENTING (Zero-Leak Answer Policy): DILARANG memuat explanation & reference
export const EXAM_QUESTION_SELECT = {
  id: true,
  category: true,
  topic: true,
  difficulty: true,
  questionText: true,
  imageUrl: true,
  imageAlt: true,
  options: {
    select: EXAM_OPTION_SELECT,
    orderBy: {
      label: "asc",
    },
  },
} satisfies Prisma.QuestionSelect;

/** Opsi seperti yang dikirim ke peserta. */
export interface ExamOptionPayload {
  id: string;
  label: string;
  optionText: string;
}

/** Soal seperti yang dikirim ke peserta (tanpa currentAnswer). */
export interface ExamQuestionPayload {
  id: string;
  orderIndex: number;
  category: QuestionCategory;
  topic: string;
  difficulty: string;
  questionText: string;
  imageUrl: string | null;
  imageAlt: string | null;
  options: ExamOptionPayload[];
}

/** Masukan struktural; objek mentah dengan field rahasia tetap diterima lalu dibuang. */
interface ExamOptionSource {
  id: string;
  label: string;
  optionText: string;
}

interface ExamQuestionSource {
  id: string;
  category: QuestionCategory;
  topic: string;
  difficulty: string;
  questionText: string;
  imageUrl: string | null;
  imageAlt: string | null;
  options: readonly ExamOptionSource[];
}

/** Memilih field yang diizinkan secara eksplisit (defense in depth). */
export function toExamOptionPayload(option: ExamOptionSource): ExamOptionPayload {
  return {
    id: option.id,
    label: option.label,
    optionText: option.optionText,
  };
}

export function toExamQuestionPayload(
  question: ExamQuestionSource,
  orderIndex: number
): ExamQuestionPayload {
  return {
    id: question.id,
    orderIndex,
    category: question.category,
    topic: question.topic,
    difficulty: question.difficulty,
    questionText: question.questionText,
    imageUrl: question.imageUrl,
    imageAlt: question.imageAlt,
    options: question.options.map(toExamOptionPayload),
  };
}
