import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  props: { params: Promise<{ attemptId: string }> }
) {
  try {
    const params = await props.params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Akses ditolak. Sesi tidak ditemukan." },
        { status: 401 }
      );
    }

    const attempt = await prisma.examAttempt.findUnique({
      where: { id: params.attemptId },
      include: {
        package: {
          include: {
            packageQuestions: {
              include: {
                question: {
                  include: {
                    options: {
                      orderBy: {
                        label: "asc",
                      },
                    },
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

    if (!attempt) {
      return NextResponse.json(
        { success: false, error: "Sesi ujian tidak ditemukan." },
        { status: 404 }
      );
    }

    // Proteksi Kepemilikan (hanya pemilik attempt atau admin)
    if (attempt.userId !== user.id && user.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Anda tidak memiliki akses ke lembar hasil ujian ini." },
        { status: 403 }
      );
    }

    // Proteksi Zero-Leak: HANYA boleh dibuka jika attempt SUDAH SELESAI
    if (!attempt.isCompleted) {
      return NextResponse.json(
        {
          success: false,
          error: "Ujian masih berlangsung. Pembahasan dan kunci jawaban belum dapat diakses.",
        },
        { status: 403 }
      );
    }

    const answersMap = new Map(
      attempt.answers.map((a) => [a.questionId, a.selectedOptionId])
    );

    const reviewItems = attempt.package.packageQuestions.map((pq) => {
      const q = pq.question;
      const userSelectedOptionId = answersMap.get(q.id) ?? null;

      let isCorrect = false;
      let earnedScore = 0;
      let correctOptionId: string | null = null;
      const optionScoreBreakdown: Record<string, number> = {};

      if (q.category === "TWK" || q.category === "TIU") {
        const correctOpt = q.options.find((opt) => opt.isCorrect);
        correctOptionId = correctOpt?.id ?? null;
        if (userSelectedOptionId && userSelectedOptionId === correctOptionId) {
          isCorrect = true;
          earnedScore = 5;
        } else {
          isCorrect = false;
          earnedScore = 0;
        }
      } else if (q.category === "TKP") {
        q.options.forEach((opt) => {
          optionScoreBreakdown[opt.id] = opt.scoreWeight;
        });
        const selectedOpt = q.options.find((opt) => opt.id === userSelectedOptionId);
        earnedScore = selectedOpt?.scoreWeight ?? 0;
        isCorrect = earnedScore === 5;
      }

      return {
        questionId: q.id,
        orderIndex: pq.orderIndex,
        category: q.category,
        topic: q.topic,
        difficulty: q.difficulty,
        questionText: q.questionText,
        imageUrl: q.imageUrl,
        imageAlt: q.imageAlt,
        explanation: q.explanation,
        reference: q.reference,
        userSelectedOptionId,
        isCorrect,
        correctOptionId,
        earnedScore,
        maxPossibleScore: 5,
        options: q.options.map((opt) => ({
          id: opt.id,
          label: opt.label,
          optionText: opt.optionText,
          isCorrect: opt.isCorrect,
          scoreWeight: opt.scoreWeight,
        })),
        optionScoreBreakdown,
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        attemptId: attempt.id,
        packageTitle: attempt.package.title,
        score: attempt.score,
        reviewItems,
      },
    });
  } catch (error) {
    console.error("API /api/exam/[attemptId]/review error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan server internal." },
      { status: 500 }
    );
  }
}
