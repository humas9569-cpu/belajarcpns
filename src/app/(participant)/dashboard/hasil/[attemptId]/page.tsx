import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ExamResultView } from "@/components/review/exam-result-view";
import { ReviewQuestionItem } from "@/components/review/collapsible-question-card";

export const dynamic = "force-dynamic";

export default async function ExamResultPage(props: {
  params: Promise<{ attemptId: string }>;
}) {
  const params = await props.params;
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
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
    notFound();
  }

  // Proteksi kepemilikan attempt
  if (attempt.userId !== user.id && user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  // Jika ujian belum selesai, larang melihat hasil dan arahkan kembali ke ruang ujian
  if (!attempt.isCompleted) {
    redirect(`/dashboard/ujian/${attempt.packageId}/kerjakan`);
  }

  if (!attempt.score) {
    // Sesi selesai tapi skor belum terhitung (edge-case fallback)
    redirect("/dashboard");
  }

  const answersMap = new Map(
    attempt.answers.map((ans) => [ans.questionId, ans.selectedOptionId])
  );

  const reviewItems: ReviewQuestionItem[] = attempt.package.packageQuestions.map((pq) => {
    const q = pq.question;
    const userSelectedOptionId = answersMap.get(q.id) ?? null;

    let isCorrect = false;
    let earnedScore = 0;
    let correctOptionId: string | null = null;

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
      const selectedOpt = q.options.find((opt) => opt.id === userSelectedOptionId);
      earnedScore = selectedOpt?.scoreWeight ?? 0;
      isCorrect = earnedScore === 5;
    }

    return {
      questionId: q.id,
      orderIndex: pq.orderIndex,
      category: q.category as "TWK" | "TIU" | "TKP",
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
    };
  });

  return (
    <ExamResultView
      packageTitle={attempt.package.title}
      packageId={attempt.packageId}
      startedAt={attempt.startedAt.toISOString()}
      completedAt={attempt.completedAt?.toISOString() || attempt.startedAt.toISOString()}
      durationMinutes={attempt.package.durationMinutes}
      twkPassingGrade={attempt.package.twkPassingGrade}
      tiuPassingGrade={attempt.package.tiuPassingGrade}
      tkpPassingGrade={attempt.package.tkpPassingGrade}
      score={{
        twkScore: attempt.score.twkScore,
        tiuScore: attempt.score.tiuScore,
        tkpScore: attempt.score.tkpScore,
        totalScore: attempt.score.totalScore,
        isPassed: attempt.score.isPassed,
        correctCount: attempt.score.correctCount,
        incorrectCount: attempt.score.incorrectCount,
        unansweredCount: attempt.score.unansweredCount,
      }}
      reviewItems={reviewItems}
    />
  );
}
