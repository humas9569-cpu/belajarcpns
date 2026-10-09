import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StartExamButton } from "@/components/exam/start-exam-button";
import {
  Clock,
  BookOpen,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  Info,
  CheckCircle2,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ExamInstructionsPage(props: {
  params: Promise<{ examId: string }>;
}) {
  const params = await props.params;
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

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
              category: true,
            },
          },
        },
      },
    },
  });

  if (!examPackage) {
    notFound();
  }

  // Hitung jumlah soal per rumpun kompetensi
  const questions = examPackage.packageQuestions;
  const twkCount = questions.filter((q) => q.question.category === "TWK").length;
  const tiuCount = questions.filter((q) => q.question.category === "TIU").length;
  const tkpCount = questions.filter((q) => q.question.category === "TKP").length;
  const totalCount = questions.length;

  // Cek apakah ada attempt aktif
  const now = new Date();
  const activeAttempt = await prisma.examAttempt.findFirst({
    where: {
      userId: user.id,
      packageId: examPackage.id,
      isCompleted: false,
      expiresAt: {
        gt: now,
      },
    },
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Navigasi Kembali */}
      <div>
        <Link href="/dashboard/ujian">
          <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 -ml-2">
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            Kembali ke Katalog
          </Button>
        </Link>
      </div>

      {/* Header Petunjuk */}
      <div className="space-y-2 border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-slate-900 text-white font-medium text-xs">Standar BKN 2026</Badge>
          <Badge variant="outline" className="text-slate-600 border-slate-300 text-xs">
            Komputer Assisted Test (CAT)
          </Badge>
          {activeAttempt && (
            <Badge className="bg-amber-100 text-amber-800 border-amber-300 text-xs">
              Sesi Sedang Berjalan
            </Badge>
          )}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {examPackage.title}
        </h1>
        <p className="text-sm text-slate-600">
          {examPackage.description || "Petunjuk teknis dan panduan pengerjaan simulasi ujian SKD CPNS."}
        </p>
      </div>

      {/* Rincian Komposisi & Nilai Ambang Batas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-slate-200 shadow-xs bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700 flex items-center justify-between">
              <span>TWK</span>
              <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-700">
                Passing Grade: {examPackage.twkPassingGrade}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-xs text-slate-600">
            <p className="font-medium text-slate-900 text-base">{twkCount} Butir Soal</p>
            <p>Benar: +5 poin</p>
            <p>Salah / Kosong: 0 poin</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-xs bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700 flex items-center justify-between">
              <span>TIU</span>
              <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-700">
                Passing Grade: {examPackage.tiuPassingGrade}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-xs text-slate-600">
            <p className="font-medium text-slate-900 text-base">{tiuCount} Butir Soal</p>
            <p>Benar: +5 poin</p>
            <p>Salah / Kosong: 0 poin</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-xs bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700 flex items-center justify-between">
              <span>TKP</span>
              <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-700">
                Passing Grade: {examPackage.tkpPassingGrade}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-xs text-slate-600">
            <p className="font-medium text-slate-900 text-base">{tkpCount} Butir Soal</p>
            <p>Bobot Nilai Opsi: 1 s/d 5 poin</p>
            <p>Tidak Menjawab: 0 poin</p>
          </CardContent>
        </Card>
      </div>

      {/* Ketentuan Teknis Pengerjaan */}
      <Card className="border-slate-200 shadow-xs bg-white">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Info className="h-4 w-4 text-teal-600" />
            Ketentuan & Tata Tertib Pengerjaan
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
            <p>
              <strong>Batas Waktu {examPackage.durationMinutes} Menit:</strong> Waktu berjalan terus menerus dihitung dari waktu mulai yang tercatat mutlak di server.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
            <p>
              <strong>Penyimpanan Progresif Otomatis:</strong> Setiap opsi yang Anda pilih akan disimpan seketika ke database tanpa perlu menekan tombol simpan khusus.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
            <p>
              <strong>Penanda Ragu-ragu:</strong> Gunakan tombol &quot;Ragu-ragu&quot; jika Anda belum yakin dengan jawaban. Soal akan ditandai dengan warna kuning di matriks nomor.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
            <p>
              <strong>Kerahasiaan Kunci Jawaban:</strong> Sesuai protokol ujian resmi BKN, kunci jawaban dan pembahasan hanya dapat diakses setelah lembar ujian difinalisasi.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
            <p>
              <strong>Auto-Submit Saat Waktu Berakhir:</strong> Bila countdown mencapai 00:00:00, seluruh jawaban terakhir yang tersimpan akan difinalisasi otomatis oleh sistem.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Panel Aksi Mulai */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-lg border border-slate-200 bg-slate-50">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-slate-900">
            Total {totalCount} Butir Soal • Durasi {examPackage.durationMinutes} Menit
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Pastikan koneksi internet stabil sebelum menekan tombol pengerjaan.
          </p>
        </div>

        <StartExamButton packageId={examPackage.id} hasActiveAttempt={!!activeAttempt} />
      </div>
    </div>
  );
}
