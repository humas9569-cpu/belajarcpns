import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MaterialCatalog, MaterialItem } from "@/components/material/material-catalog";
import { BookOpen } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function MateriPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  // Ambil seluruh materi yang dipublikasikan
  const materials = await prisma.learningMaterial.findMany({
    where: {
      status: "PUBLISHED",
    },
    include: {
      progress: {
        where: {
          userId: user.id,
        },
      },
    },
    orderBy: [
      { category: "asc" },
      { orderIndex: "asc" },
      { createdAt: "asc" },
    ],
  });

  const materialItems: MaterialItem[] = materials.map((m) => {
    const isCompleted = m.progress.length > 0 ? m.progress[0].isCompleted : false;
    return {
      id: m.id,
      category: m.category as "TWK" | "TIU" | "TKP",
      title: m.title,
      slug: m.slug,
      readingTimeMinutes: m.readingTimeMinutes,
      isCompleted,
      contentPreview: m.content.slice(0, 150) + "...",
    };
  });

  const totalMaterials = materialItems.length;
  const completedMaterials = materialItems.filter((m) => m.isCompleted).length;
  const progressPercent = totalMaterials > 0 ? Math.round((completedMaterials / totalMaterials) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header Halaman & Metrik Progres */}
      <div className="pb-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Pusat Materi Belajar SKD
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Modul pembelajaran mandiri terstruktur untuk rumpun TWK, TIU, dan TKP
          </p>
        </div>

        {/* Ringkasan Progres Baca */}
        {totalMaterials > 0 && (
          <div className="bg-white border border-slate-200 rounded-lg p-3 sm:px-4 flex items-center gap-3 shrink-0 shadow-xs">
            <BookOpen className="h-5 w-5 text-teal-600 shrink-0" />
            <div>
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-semibold text-slate-800">
                  Progres Belajar: {completedMaterials}/{totalMaterials} Selesai
                </span>
                <span className="font-bold text-teal-700">{progressPercent}%</span>
              </div>
              <div className="w-36 sm:w-44 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1.5">
                <div
                  className="h-full bg-teal-600 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Katalog Modul Interaktif */}
      <MaterialCatalog materials={materialItems} />
    </div>
  );
}
