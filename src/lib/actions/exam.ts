"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { calculateSkdScore, EvaluatedQuestion } from "@/lib/scoring";
import { QuestionCategory } from "@/types";

export interface StartExamResult {
  success: boolean;
  attemptId?: string;
  error?: string;
}

export interface SaveAnswerResult {
  success: boolean;
  savedAt?: string;
  error?: string;
  isExpired?: boolean;
}

export interface FinalizeExamResult {
  success: boolean;
  attemptId?: string;
  error?: string;
  totalScore?: number;
  twkScore?: number;
  tiuScore?: number;
  tkpScore?: number;
  isPassed?: boolean;
}

/**
 * Internal logic untuk memulai sesi ujian baru atau mengambil sesi yang sedang berjalan
 * (Aman dipanggil di dalam Server Component render karena tidak memanggil revalidatePath)
 */
export async function createExamAttemptInternal(
  userId: string,
  packageId: string
): Promise<StartExamResult> {
  try {
    // 1. Cek apakah ada attempt aktif untuk paket ini yang belum kedaluwarsa
    const now = new Date();
    const existingActiveAttempt = await prisma.examAttempt.findFirst({
      where: {
        userId,
        packageId,
        isCompleted: false,
        expiresAt: {
          gt: now,
        },
      },
      select: {
        id: true,
      },
    });

    if (existingActiveAttempt) {
      return {
        success: true,
        attemptId: existingActiveAttempt.id,
      };
    }

    // 2. Ambil paket ujian untuk membaca durasi
    const examPackage = await prisma.examPackage.findUnique({
      where: {
        id: packageId,
        status: "PUBLISHED",
      },
      include: {
        _count: {
          select: { packageQuestions: true },
        },
      },
    });

    if (!examPackage) {
      return {
        success: false,
        error: "Paket ujian tidak ditemukan atau belum dipublikasikan.",
      };
    }

    if (examPackage._count.packageQuestions === 0) {
      return {
        success: false,
        error: "Paket ujian belum memiliki butir soal yang aktif.",
      };
    }

    // 3. Tentukan timestamp absolut server
    const startedAt = new Date();
    const expiresAt = new Date(startedAt.getTime() + examPackage.durationMinutes * 60 * 1000);

    // 4. Buat record ExamAttempt baru
    const newAttempt = await prisma.examAttempt.create({
      data: {
        userId,
        packageId: examPackage.id,
        startedAt,
        expiresAt,
        isCompleted: false,
      },
    });

    return {
      success: true,
      attemptId: newAttempt.id,
    };
  } catch (error) {
    console.error("Gagal memulai attempt ujian:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Terjadi kesalahan internal sistem.",
    };
  }
}

/**
 * Server Action: Memulai sesi ujian dari interaksi klien (dengan revalidatePath)
 */
export async function startExamAttemptAction(packageId: string): Promise<StartExamResult> {
  try {
    const user = await requireAuth();
    const result = await createExamAttemptInternal(user.id, packageId);

    if (result.success) {
      revalidatePath("/dashboard");
      revalidatePath("/dashboard/ujian");
    }

    return result;
  } catch (error) {
    console.error("Gagal memulai attempt ujian via action:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Terjadi kesalahan internal sistem.",
    };
  }
}

/**
 * Menyimpan jawaban butir soal secara progresif (idempoten upsert)
 */
export async function saveAnswerAction(
  attemptId: string,
  questionId: string,
  selectedOptionId: string | null,
  isFlaggedReview: boolean
): Promise<SaveAnswerResult> {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Sesi tidak valid. Silakan login kembali." };
    }

    // Verifikasi kepemilikan dan batas waktu attempt
    const attempt = await prisma.examAttempt.findUnique({
      where: { id: attemptId },
      select: {
        id: true,
        userId: true,
        isCompleted: true,
        expiresAt: true,
      },
    });

    if (!attempt || attempt.userId !== user.id) {
      return { success: false, error: "Sesi ujian tidak valid atau bukan milik Anda." };
    }

    if (attempt.isCompleted) {
      return { success: false, error: "Ujian telah selesai dan lembar jawaban telah dikunci." };
    }

    const now = new Date();
    if (now > attempt.expiresAt) {
      // Waktu habis, picu auto submit
      await finalizeExamAttemptAction(attemptId);
      return {
        success: false,
        isExpired: true,
        error: "Waktu ujian telah berakhir. Lembar ujian telah difinalisasi otomatis.",
      };
    }

    // Upsert jawaban
    await prisma.attemptAnswer.upsert({
      where: {
        attemptId_questionId: {
          attemptId,
          questionId,
        },
      },
      create: {
        attemptId,
        questionId,
        selectedOptionId,
        isFlaggedReview,
      },
      update: {
        selectedOptionId,
        isFlaggedReview,
      },
    });

    return {
      success: true,
      savedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Gagal menyimpan jawaban:", error);
    return {
      success: false,
      error: "Gagal menyimpan jawaban ke basis data.",
    };
  }
}

/**
 * Internal logic untuk finalisasi sesi ujian dan perhitungan skor
 * (Aman dipanggil di dalam Server Component render karena tidak memanggil revalidatePath)
 */
export async function finalizeExamAttemptInternal(
  attemptId: string,
  userId?: string
): Promise<FinalizeExamResult> {
  try {
    // Ambil data attempt bersama relasi paket dan jawaban yang telah tersimpan
    const attempt = await prisma.examAttempt.findUnique({
      where: { id: attemptId },
      include: {
        package: {
          include: {
            packageQuestions: {
              include: {
                question: {
                  include: {
                    options: true,
                  },
                },
              },
              orderBy: {
                orderIndex: "asc",
              },
            },
          },
        },
        answers: true,
        score: true,
      },
    });

    if (!attempt || (userId && attempt.userId !== userId)) {
      return { success: false, error: "Sesi ujian tidak ditemukan." };
    }

    // Jika sudah selesai sebelumnya, kembalikan data skor yang sudah tersimpan (idempoten)
    if (attempt.isCompleted && attempt.score) {
      return {
        success: true,
        attemptId: attempt.id,
        totalScore: attempt.score.totalScore,
        twkScore: attempt.score.twkScore,
        tiuScore: attempt.score.tiuScore,
        tkpScore: attempt.score.tkpScore,
        isPassed: attempt.score.isPassed,
      };
    }

    // Siapkan struktur evaluasi untuk engine kalkulator skor
    const savedAnswersMap = new Map(attempt.answers.map((ans) => [ans.questionId, ans.selectedOptionId]));

    const evaluatedQuestions: EvaluatedQuestion[] = attempt.package.packageQuestions.map((pq) => {
      const q = pq.question;
      const selectedOptionId = savedAnswersMap.get(q.id) ?? null;
      return {
        questionId: q.id,
        category: q.category as QuestionCategory,
        selectedOptionId,
        options: q.options.map((opt) => ({
          id: opt.id,
          isCorrect: opt.isCorrect,
          scoreWeight: opt.scoreWeight,
        })),
      };
    });

    // Jalankan kalkulator skor resmi SKD
    const scoreResult = calculateSkdScore(evaluatedQuestions, {
      twkPassingGrade: attempt.package.twkPassingGrade,
      tiuPassingGrade: attempt.package.tiuPassingGrade,
      tkpPassingGrade: attempt.package.tkpPassingGrade,
    });

    // Simpan snapshot skor dan tandai ujian selesai dalam transaksi atomik
    await prisma.$transaction(async (tx) => {
      // Simpan skor
      await tx.attemptScore.upsert({
        where: { attemptId: attempt.id },
        create: {
          attemptId: attempt.id,
          twkScore: scoreResult.twkScore,
          tiuScore: scoreResult.tiuScore,
          tkpScore: scoreResult.tkpScore,
          totalScore: scoreResult.totalScore,
          isPassed: scoreResult.isPassed,
          correctCount: scoreResult.correctCount,
          incorrectCount: scoreResult.incorrectCount,
          unansweredCount: scoreResult.unansweredCount,
        },
        update: {
          twkScore: scoreResult.twkScore,
          tiuScore: scoreResult.tiuScore,
          tkpScore: scoreResult.tkpScore,
          totalScore: scoreResult.totalScore,
          isPassed: scoreResult.isPassed,
          correctCount: scoreResult.correctCount,
          incorrectCount: scoreResult.incorrectCount,
          unansweredCount: scoreResult.unansweredCount,
        },
      });

      // Kunci attempt
      await tx.examAttempt.update({
        where: { id: attempt.id },
        data: {
          isCompleted: true,
          completedAt: new Date(),
        },
      });
    });

    return {
      success: true,
      attemptId: attempt.id,
      totalScore: scoreResult.totalScore,
      twkScore: scoreResult.twkScore,
      tiuScore: scoreResult.tiuScore,
      tkpScore: scoreResult.tkpScore,
      isPassed: scoreResult.isPassed,
    };
  } catch (error) {
    console.error("Gagal memfinalisasi ujian:", error);
    return {
      success: false,
      error: "Gagal memproses evaluasi hasil ujian.",
    };
  }
}

/**
 * Finalisasi sesi ujian dari interaksi klien (dengan revalidatePath)
 */
export async function finalizeExamAttemptAction(attemptId: string): Promise<FinalizeExamResult> {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Sesi tidak valid." };
    }

    const result = await finalizeExamAttemptInternal(attemptId, user.id);

    if (result.success) {
      revalidatePath("/dashboard");
      revalidatePath("/dashboard/riwayat");
      revalidatePath(`/dashboard/hasil/${attemptId}`);
    }

    return result;
  } catch (error) {
    console.error("Gagal memfinalisasi ujian via action:", error);
    return {
      success: false,
      error: "Gagal memproses evaluasi hasil ujian.",
    };
  }
}
