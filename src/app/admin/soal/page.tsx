import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { QuestionList, QuestionRowItem } from "@/components/admin/question-list";

export const dynamic = "force-dynamic";

export default async function AdminBankSoalPage() {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const questions = await prisma.question.findMany({
    orderBy: [
      { category: "asc" },
      { createdAt: "desc" },
    ],
  });

  const formattedQuestions: QuestionRowItem[] = questions.map((q) => ({
    id: q.id,
    category: q.category as "TWK" | "TIU" | "TKP",
    topic: q.topic,
    difficulty: q.difficulty,
    questionText: q.questionText,
    hasImage: !!q.imageUrl,
    createdAt: q.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Bank Soal Simulasi SKD
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Kelola seluruh bank butir soal untuk rumpun TWK, TIU, dan TKP beserta kunci jawaban dan pembahasannya
        </p>
      </div>

      <QuestionList questions={formattedQuestions} />
    </div>
  );
}
