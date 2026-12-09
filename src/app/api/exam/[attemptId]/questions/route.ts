import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { EXAM_QUESTION_SELECT, toExamQuestionPayload } from "@/lib/exam/zero-leak";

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
                  // Zero-Leak Answer Policy: select dibatasi oleh modul bersama
                  select: EXAM_QUESTION_SELECT,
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
        ...toExamQuestionPayload(q, pq.orderIndex),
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
