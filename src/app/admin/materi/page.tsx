import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  MaterialManager,
  AdminMaterialRowItem,
} from "@/components/admin/material-manager";

export const dynamic = "force-dynamic";

export default async function AdminMateriPage() {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const materials = await prisma.learningMaterial.findMany({
    orderBy: [
      { category: "asc" },
      { orderIndex: "asc" },
      { createdAt: "desc" },
    ],
  });

  const formattedMaterials: AdminMaterialRowItem[] = materials.map((m) => ({
    id: m.id,
    category: m.category as "TWK" | "TIU" | "TKP",
    title: m.title,
    slug: m.slug,
    readingTimeMinutes: m.readingTimeMinutes,
    status: m.status as "DRAFT" | "PUBLISHED",
    createdAt: m.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Editor Modul Materi Belajar
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Kelola artikel bahan ajar mandiri untuk peserta pada rumpun TWK, TIU, dan TKP
        </p>
      </div>

      <MaterialManager materials={formattedMaterials} />
    </div>
  );
}
