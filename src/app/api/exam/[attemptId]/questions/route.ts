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
                  select: {
                    id: true,
                    category: true,
                    topic: true,
                    difficulty: true,
                    questionText: true,
                    imageUrl: true,
                    imageAlt: true,
                    // PENTING (Zero-Leak Answer Policy): DILARANG memuat explanation & reference
                    options: {
                      select: {
                        id: true,
                        label: true,
                        optionText: true,
                        // PENTING (Zero-Leak Answer Policy): DILARANG memuat isCorrect & scoreWeight
                      },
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
        answers: {
          select: {
            questionId: true,
            selectedOptionId: true,
            isFlaggedReview: true,
          },
        },
      },
    });

    if (!attempt || attempt.userId !== user.id) {
      return NextResponse.json(
        { success: false, error: "Sesi ujian tidak ditemukan atau bukan milik Anda." },
        { status: 404 }
      );
    }

    if (attempt.isCompleted) {
      return NextResponse.json(
        { success: false, error: "Sesi ujian ini telah difinalisasi." },
        { status: 403 }
      );
    }

    // Peta jawaban yang tersimpan
    const answerMap = new Map(
      attempt.answers.map((a) => [
        a.questionId,
        { selectedOptionId: a.selectedOptionId, isFlaggedReview: a.isFlaggedReview },
      ])
    );

    const questions = attempt.package.packageQuestions.map((pq) => {
      const q = pq.question;
      const currentAns = answerMap.get(q.id) || {
        selectedOptionId: null,
        isFlaggedReview: false,
      };

      return {
        id: q.id,
        orderIndex: pq.orderIndex,
        category: q.category,
        topic: q.topic,
        difficulty: q.difficulty,
        questionText: q.questionText,
        imageUrl: q.imageUrl,
        imageAlt: q.imageAlt,
        options: q.options,
        currentAnswer: currentAns,
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        attemptId: attempt.id,
        packageId: attempt.packageId,
        packageTitle: attempt.package.title,
        startedAt: attempt.startedAt.toISOString(),
        expiresAt: attempt.expiresAt.toISOString(),
        totalQuestions: questions.length,
        questions,
      },
    });
  } catch (error) {
    console.error("API /api/exam/[attemptId]/questions error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan server internal." },
      { status: 500 }
    );
  }
}
