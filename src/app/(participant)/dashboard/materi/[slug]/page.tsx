import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MaterialReaderActions } from "@/components/material/material-reader-actions";
import { ArrowLeft, ArrowRight, Clock, BookOpen } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function MaterialDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const material = await prisma.learningMaterial.findUnique({
    where: {
      slug: params.slug,
      status: "PUBLISHED",
    },
    include: {
      progress: {
        where: {
          userId: user.id,
        },
      },
    },
  });

  if (!material) {
    notFound();
  }

  const isCompleted = material.progress.length > 0 ? material.progress[0].isCompleted : false;

  // Catat waktu terakhir baca secara otomatis
  await prisma.learningProgress.upsert({
    where: {
      userId_materialId: {
        userId: user.id,
        materialId: material.id,
      },
    },
    create: {
      userId: user.id,
      materialId: material.id,
      isCompleted: false,
      lastReadAt: new Date(),
    },
    update: {
      lastReadAt: new Date(),
    },
  });

  // Cari modul sebelumnya dan berikutnya dalam kategori yang sama
  const siblingMaterials = await prisma.learningMaterial.findMany({
    where: {
      category: material.category,
      status: "PUBLISHED",
    },
    orderBy: {
      orderIndex: "asc",
    },
    select: {
      id: true,
      title: true,
      slug: true,
      orderIndex: true,
    },
  });

  const currentIndex = siblingMaterials.findIndex((m) => m.id === material.id);
  const prevMaterial = currentIndex > 0 ? siblingMaterials[currentIndex - 1] : null;
  const nextMaterial = currentIndex < siblingMaterials.length - 1 ? siblingMaterials[currentIndex + 1] : null;

  const getCategoryClass = (cat: string) => {
    switch (cat) {
      case "TWK":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "TIU":
        return "bg-cyan-50 text-cyan-700 border-cyan-200";
      case "TKP":
        return "bg-teal-50 text-teal-700 border-teal-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <article className="max-w-4xl mx-auto space-y-8">
      {/* 1. Baris Navigasi Kembali & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <Link href="/dashboard/materi">
            <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 -ml-2 mb-2 text-xs">
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
              Kembali ke Daftar Materi
            </Button>
          </Link>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className={`text-xs font-medium ${getCategoryClass(material.category)}`}>
              {material.category}
            </Badge>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {material.readingTimeMinutes} Menit Baca
            </span>
          </div>
        </div>

        {/* Tombol Aksi Penanda Selesai */}
        <MaterialReaderActions
          materialId={material.id}
          initialCompleted={isCompleted}
        />
      </div>

      {/* 2. Judul Artikel */}
      <div className="space-y-3">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
          {material.title}
        </h1>
        <p className="text-xs text-slate-400">
          Diperbarui pada{" "}
          {new Date(material.updatedAt).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      {/* 3. Isi Konten Artikel */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-10 shadow-xs">
        <div className="text-slate-800 text-sm sm:text-base leading-relaxed whitespace-pre-line space-y-4">
          {material.content}
        </div>
      </div>

      {/* 4. Navigasi Artikel Sebelumnya / Selanjutnya */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
        {prevMaterial ? (
          <Link href={`/dashboard/materi/${prevMaterial.slug}`}>
            <div className="p-4 rounded-lg border border-slate-200 bg-white hover:border-slate-300 transition-colors">
              <span className="text-xs text-slate-400 block mb-1">← Modul Sebelumnya</span>
              <span className="text-sm font-semibold text-slate-900 line-clamp-1">
                {prevMaterial.title}
              </span>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextMaterial ? (
          <Link href={`/dashboard/materi/${nextMaterial.slug}`}>
            <div className="p-4 rounded-lg border border-slate-200 bg-white hover:border-slate-300 transition-colors text-right">
              <span className="text-xs text-slate-400 block mb-1">Modul Selanjutnya →</span>
              <span className="text-sm font-semibold text-slate-900 line-clamp-1">
                {nextMaterial.title}
              </span>
            </div>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </article>
  );
}
