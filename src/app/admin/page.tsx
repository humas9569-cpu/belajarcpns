import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AdminCategoryChart } from "@/components/admin/admin-chart";
import {
  Users,
  FileQuestion,
  Layers,
  GraduationCap,
  ArrowRight,
  ShieldAlert,
  Clock,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();

  if (!user || user.role !== "ADMIN") {
    redirect("/admin/login");
  }

  // Agregasi metrik global platform
  const [
    totalParticipants,
    totalQuestions,
    totalPublishedPackages,
    totalCompletedAttempts,
    twkCount,
    tiuCount,
    tkpCount,
    recentAttempts,
    recentAuditLogs,
  ] = await Promise.all([
    prisma.user.count({ where: { role: "PARTICIPANT" } }),
    prisma.question.count(),
    prisma.examPackage.count({ where: { status: "PUBLISHED" } }),
    prisma.examAttempt.count({ where: { isCompleted: true } }),
    prisma.question.count({ where: { category: "TWK" } }),
    prisma.question.count({ where: { category: "TIU" } }),
    prisma.question.count({ where: { category: "TKP" } }),
    prisma.examAttempt.findMany({
      where: { isCompleted: true },
      include: {
        user: { select: { name: true, email: true } },
        package: { select: { title: true } },
        score: true,
      },
      orderBy: { completedAt: "desc" },
      take: 5,
    }),
    prisma.adminAuditLog.findMany({
      include: {
        admin: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  const distribution = [
    { category: "TWK", count: twkCount, color: "#6366f1" },
    { category: "TIU", count: tiuCount, color: "#06b6d4" },
    { category: "TKP", count: tkpCount, color: "#14b8a6" },
  ];

  return (
    <div className="space-y-8">
      {/* Header Halaman */}
      <div className="pb-4 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Ringkasan Operasional Sistem
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Selamat datang, <strong className="text-slate-200">{user.name}</strong>. Pantau metrik dan kelola konten simulasi.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/admin/soal/baru">
            <Button className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs h-9">
              + Tambah Butir Soal
            </Button>
          </Link>
        </div>
      </div>

      {/* 1. 4 Kartu Metrik Operasional Utama */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Peserta */}
        <Card className="bg-slate-950 border-slate-800 text-slate-100 shadow-xs">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Peserta Terdaftar
            </CardTitle>
            <Users className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">
              {totalParticipants}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Akun peserta terverifikasi</p>
          </CardContent>
        </Card>

        {/* Bank Soal */}
        <Card className="bg-slate-950 border-slate-800 text-slate-100 shadow-xs">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Butir Soal
            </CardTitle>
            <FileQuestion className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">
              {totalQuestions}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">TWK, TIU, dan TKP aktif</p>
          </CardContent>
        </Card>

        {/* Paket Ujian Aktif */}
        <Card className="bg-slate-950 border-slate-800 text-slate-100 shadow-xs">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Paket Ujian Aktif
            </CardTitle>
            <Layers className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">
              {totalPublishedPackages}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Paket berstatus dipublikasikan</p>
          </CardContent>
        </Card>

        {/* Sesi Diselesaikan */}
        <Card className="bg-slate-950 border-slate-800 text-slate-100 shadow-xs">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Sesi Ujian Selesai
            </CardTitle>
            <GraduationCap className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">
              {totalCompletedAttempts}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Lembar ujian berhasil dinilai</p>
          </CardContent>
        </Card>
      </div>

      {/* 2. Visualisasi Grafik Recharts */}
      <AdminCategoryChart distribution={distribution} />

      {/* 3. Dua Kolom: Sesi Terkini & Audit Log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Kolom Kiri: Sesi Ujian Terkini */}
        <Card className="bg-slate-950 border-slate-800 text-slate-100 shadow-xs">
          <CardHeader className="pb-3 border-b border-slate-800 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-400" />
              Sesi Ujian Terkini
            </CardTitle>
            <Link href="/admin/paket-ujian" className="text-xs text-amber-400 hover:underline">
              Kelola Paket
            </Link>
          </CardHeader>
          <CardContent className="pt-3 space-y-3">
            {recentAttempts.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4">Belum ada sesi ujian yang diselesaikan.</p>
            ) : (
              recentAttempts.map((att) => (
                <div
                  key={att.id}
                  className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-white truncate">{att.user.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{att.package.title}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-bold text-sm text-slate-200">
                      {att.score?.totalScore ?? 0} Poin
                    </span>
                    <Badge
                      className={`block text-[10px] mt-0.5 ${
                        att.score?.isPassed
                          ? "bg-emerald-950 text-emerald-400 border-emerald-800"
                          : "bg-amber-950 text-amber-400 border-amber-800"
                      }`}
                    >
                      {att.score?.isPassed ? "LULUS" : "TIDAK LULUS"}
                    </Badge>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Kolom Kanan: Log Aktivitas Admin Terkini */}
        <Card className="bg-slate-950 border-slate-800 text-slate-100 shadow-xs">
          <CardHeader className="pb-3 border-b border-slate-800 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-amber-400" />
              Audit Log Terkini
            </CardTitle>
            <Link href="/admin/audit" className="text-xs text-amber-400 hover:underline">
              Lihat Semua Log
            </Link>
          </CardHeader>
          <CardContent className="pt-3 space-y-3">
            {recentAuditLogs.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4">Belum ada aktivitas admin tercatat.</p>
            ) : (
              recentAuditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[10px] text-amber-400 border-amber-500/40">
                      {log.action}
                    </Badge>
                    <span className="text-[11px] text-slate-500">
                      {new Date(log.createdAt).toLocaleTimeString("id-ID", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 line-clamp-1">{log.details || log.targetEntity}</p>
                  <p className="text-[10px] text-slate-500">Oleh: {log.admin.name}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
