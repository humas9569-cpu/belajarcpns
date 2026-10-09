import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ExamRoom } from "@/components/exam/exam-room";
import { createExamAttemptInternal, finalizeExamAttemptInternal } from "@/lib/actions/exam";
import { QuestionCategory } from "@/types";

export const dynamic = "force-dynamic";

export default async function KerjakanUjianPage(props: {
  params: Promise<{ examId: string }>;
}) {
  const params = await props.params;
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const now = new Date();

  // 1. Ambil paket ujian
  const examPackage = await prisma.examPackage.findUnique({
    where: {
      id: params.examId,
      status: "PUBLISHED",
    },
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
              // ZERO-LEAK: Tidak menyertakan explanation & reference
              options: {
                select: {
                  id: true,
                  label: true,
                  optionText: true,
                  // ZERO-LEAK: Tidak menyertakan isCorrect & scoreWeight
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
  });

  if (!examPackage || examPackage.packageQuestions.length === 0) {
    notFound();
  }

  // 2. Ambil attempt yang sedang aktif
  let attempt = await prisma.examAttempt.findFirst({
    where: {
      userId: user.id,
      packageId: examPackage.id,
      isCompleted: false,
    },
    include: {
      answers: true,
    },
    orderBy: {
      startedAt: "desc",
    },
  });

  // Jika belum ada attempt aktif, inisialisasi attempt baru
  if (!attempt) {
    const startResult = await createExamAttemptInternal(user.id, examPackage.id);
    if (!startResult.success || !startResult.attemptId) {
      redirect(`/dashboard/ujian/${examPackage.id}`);
    }

    attempt = await prisma.examAttempt.findUnique({
      where: { id: startResult.attemptId },
      include: {
        answers: true,
      },
    });
  }

  if (!attempt) {
    redirect(`/dashboard/ujian/${examPackage.id}`);
  }

  // 3. Cek apakah attempt telah kedaluwarsa atau telah selesai
  if (attempt.isCompleted) {
    redirect(`/dashboard/hasil/${attempt.id}`);
  }

  if (now > attempt.expiresAt) {
    // Waktu habis, proses finalisasi otomatis
    await finalizeExamAttemptInternal(attempt.id, user.id);
    redirect(`/dashboard/hasil/${attempt.id}`);
  }

  // 4. Petakan butir soal (dengan Zero-Leak Guarantee)
  const questions = examPackage.packageQuestions.map((pq) => ({
    id: pq.question.id,
    orderIndex: pq.orderIndex,
    category: pq.question.category as QuestionCategory,
    topic: pq.question.topic,
    difficulty: pq.question.difficulty,
    questionText: pq.question.questionText,
    imageUrl: pq.question.imageUrl,
    imageAlt: pq.question.imageAlt,
    options: pq.question.options,
  }));

  // 5. Petakan jawaban yang tersimpan
  const initialAnswers: Record<
    string,
    { selectedOptionId: string | null; isFlaggedReview: boolean }
  > = {};

  attempt.answers.forEach((ans) => {
    initialAnswers[ans.questionId] = {
      selectedOptionId: ans.selectedOptionId,
      isFlaggedReview: ans.isFlaggedReview,
    };
  });

  return (
    <ExamRoom
      attemptId={attempt.id}
      packageId={examPackage.id}
      packageTitle={examPackage.title}
      userName={user.name}
      expiresAt={attempt.expiresAt.toISOString()}
      questions={questions}
      initialAnswers={initialAnswers}
    />
  );
}
