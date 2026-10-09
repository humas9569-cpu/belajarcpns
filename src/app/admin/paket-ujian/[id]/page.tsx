import { redirect, notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  PackageQuestionCurator,
  PackageDetailQuestion,
} from "@/components/admin/package-question-curator";

export const dynamic = "force-dynamic";

interface PackageDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminPackageDetailPage({ params }: PackageDetailPageProps) {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const { id } = await params;

  const pkg = await prisma.examPackage.findUnique({
    where: { id },
    include: {
      packageQuestions: {
        orderBy: { orderIndex: "asc" },
        include: {
          question: {
            include: {
              options: {
                orderBy: { label: "asc" },
              },
            },
          },
        },
      },
    },
  });

  if (!pkg) {
    notFound();
  }

  const formattedQuestions: PackageDetailQuestion[] = pkg.packageQuestions.map((pq) => ({
    id: pq.question.id,
    orderIndex: pq.orderIndex,
    category: pq.question.category as "TWK" | "TIU" | "TKP",
    topic: pq.question.topic,
    difficulty: pq.question.difficulty as "MUDAH" | "SEDANG" | "SULIT",
    questionText: pq.question.questionText,
    imageUrl: pq.question.imageUrl,
    imageAlt: pq.question.imageAlt,
    explanation: pq.question.explanation,
    reference: pq.question.reference,
    options: pq.question.options.map((opt) => ({
      id: opt.id,
      label: opt.label,
      optionText: opt.optionText,
      isCorrect: opt.isCorrect,
      scoreWeight: opt.scoreWeight,
    })),
  }));

  const packageData = {
    id: pkg.id,
    title: pkg.title,
    description: pkg.description,
    durationMinutes: pkg.durationMinutes,
    twkPassingGrade: pkg.twkPassingGrade,
    tiuPassingGrade: pkg.tiuPassingGrade,
    tkpPassingGrade: pkg.tkpPassingGrade,
    status: pkg.status,
    questions: formattedQuestions,
  };

  return <PackageQuestionCurator packageData={packageData} />;
}
