import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StatCards } from "@/components/dashboard/stat-cards";
import { ScoreTrendChart, ScoreTrendDataPoint } from "@/components/dashboard/score-trend-chart";
import { RecentAttempts, RecentAttemptItem } from "@/components/dashboard/recent-attempts";
import { DashboardEmptyState } from "@/components/dashboard/empty-state";
import { ArrowRight } from "lucide-react";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  // Ambil riwayat ujian peserta yang telah selesai dari basis data PostgreSQL
  const attempts = await prisma.examAttempt.findMany({
    where: {
      userId: user.id,
      isCompleted: true,
    },
    include: {
      package: true,
      score: true,
    },
    orderBy: {
      completedAt: "asc",
    },
  });

  const totalCompleted = attempts.length;

  if (totalCompleted === 0) {
    return <DashboardEmptyState userName={user.name} />;
  }

  // Hitung metrik performa riil
  const scores = attempts.map((a) => a.score?.totalScore ?? 0);
  const highestScore = Math.max(...scores, 0);
  const latestAttempt = attempts[attempts.length - 1];
  const latestScore = latestAttempt?.score?.totalScore ?? 0;
  const isLatestPassed = latestAttempt?.score?.isPassed ?? false;
  const averageScore = scores.reduce((acc, curr) => acc + curr, 0) / totalCompleted;

  // Format data untuk grafik Recharts
  const chartData: ScoreTrendDataPoint[] = attempts.map((a, idx) => ({
    label: `Sesi ${idx + 1}`,
    twk: a.score?.twkScore ?? 0,
    tiu: a.score?.tiuScore ?? 0,
    tkp: a.score?.tkpScore ?? 0,
    total: a.score?.totalScore ?? 0,
  }));

  // Format 5 riwayat terkini (urut descending)
  const recentAttempts: RecentAttemptItem[] = [...attempts]
    .reverse()
    .slice(0, 5)
    .map((a) => ({
      id: a.id,
      packageTitle: a.package.title,
      completedAt: a.completedAt ?? a.startedAt,
      twkScore: a.score?.twkScore ?? 0,
      tiuScore: a.score?.tiuScore ?? 0,
      tkpScore: a.score?.tkpScore ?? 0,
      totalScore: a.score?.totalScore ?? 0,
      isPassed: a.score?.isPassed ?? false,
    }));

  return (
    <div className="space-y-8">
      {/* Header Dashboard & CTA Ujian Baru */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-kertas-tinta sm:text-3xl">
            Ringkasan latihan
          </h1>
          <p className="mt-1 text-sm text-kertas-redup">
            Tren skor per rumpun dibanding ambang batas paket
          </p>
        </div>

        <Link
          href="/dashboard/ujian"
          className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-[10px] bg-kertas-tinta px-4 text-sm font-medium text-kertas-gelap-teks transition-colors duration-150 hover:bg-kertas-tinta-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-tiu"
        >
          Mulai ujian
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      </div>

      {/* 1. Kartu Statistik Utama */}
      <StatCards
        totalCompleted={totalCompleted}
        highestScore={highestScore}
        latestScore={latestScore}
        isLatestPassed={isLatestPassed}
        averageScore={averageScore}
      />

      {/* 2. Visualisasi Grafik Recharts */}
      <ScoreTrendChart data={chartData} />

      {/* 3. Riwayat Ujian Terkini */}
      <RecentAttempts attempts={recentAttempts} />
    </div>
  );
}
