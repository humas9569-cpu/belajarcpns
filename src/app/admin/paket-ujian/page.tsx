import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  PackageManager,
  ExamPackageRowItem,
  AvailableQuestionOption,
} from "@/components/admin/package-manager";
import { adminPageSubtitle, adminPageTitle } from "@/components/admin/admin-styles";

export const dynamic = "force-dynamic";

export default async function AdminPaketUjianPage() {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const [packages, questions] = await Promise.all([
    prisma.examPackage.findMany({
      include: {
        _count: {
          select: {
            packageQuestions: true,
            attempts: { where: { isCompleted: true } },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    }),
    prisma.question.findMany({
      select: {
        id: true,
        category: true,
        topic: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    }),
  ]);

  const formattedPackages: ExamPackageRowItem[] = packages.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    durationMinutes: p.durationMinutes,
    twkPassingGrade: p.twkPassingGrade,
    tiuPassingGrade: p.tiuPassingGrade,
    tkpPassingGrade: p.tkpPassingGrade,
    status: p.status,
    questionCount: p._count.packageQuestions,
    attemptCount: p._count.attempts,
  }));

  const availableQuestions: AvailableQuestionOption[] = questions.map((q) => ({
    id: q.id,
    category: q.category,
    topic: q.topic,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className={adminPageTitle}>Paket ujian</h1>
        <p className={adminPageSubtitle}>
          Atur paket simulasi CAT, ambang kelulusan tiap rumpun, durasi, dan status terbit
        </p>
      </div>

      <PackageManager
        packages={formattedPackages}
        availableQuestions={availableQuestions}
      />
    </div>
  );
}
