import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminCategoryChart } from "@/components/admin/admin-chart";
import { Plus } from "lucide-react";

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
    { category: "TWK" as const, count: twkCount },
    { category: "TIU" as const, count: tiuCount },
    { category: "TKP" as const, count: tkpCount },
  ];

  const stats = [
    { label: "Peserta terdaftar", value: totalParticipants, note: "Akun peserta terverifikasi" },
    { label: "Butir soal", value: totalQuestions, note: "TWK, TIU, dan TKP" },
    { label: "Paket aktif", value: totalPublishedPackages, note: "Berstatus dipublikasikan" },
    { label: "Sesi selesai", value: totalCompletedAttempts, note: "Lembar ujian sudah dinilai" },
  ];

  const focusRing =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-gelap-teks-2";
  const quietLink = `rounded text-sm text-kertas-gelap-teks-2 transition-colors duration-150 hover:text-kertas-gelap-teks ${focusRing}`;
  const panel = "rounded-2xl border border-white/10 bg-kertas-gelap-kartu";

  return (
    <div className="space-y-8">
      {/* Header halaman */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-medium text-kertas-gelap-teks sm:text-3xl">
            Ringkasan
          </h1>
          <p className="mt-1 text-sm text-kertas-gelap-redup">
            Peserta, bank soal, paket, dan aktivitas admin terakhir
          </p>
        </div>

        <Link
          href="/admin/soal/baru"
          className={`inline-flex h-10 items-center justify-center gap-2 self-start rounded-[10px] bg-kertas-gelap-teks px-4 text-sm font-medium text-kertas-gelap transition-colors duration-150 hover:bg-white sm:self-auto ${focusRing}`}
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          Tambah soal
        </Link>
      </div>

      {/* 1. Statistik utama */}
      <section aria-label="Statistik utama" className={panel}>
        <dl className="grid grid-cols-1 divide-y divide-white/[0.06] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`p-5 ${index % 2 === 0 ? "sm:border-r sm:border-white/[0.06]" : ""} ${
                index < 2 ? "sm:border-b sm:border-white/[0.06]" : ""
              } lg:border-b-0 lg:border-r lg:last:border-r-0`}
            >
              <dt className="text-xs text-kertas-gelap-redup">{stat.label}</dt>
              <dd className="mt-2 font-mono text-3xl font-medium tabular-nums text-kertas-gelap-teks">
                {stat.value}
              </dd>
              <p className="mt-1 text-xs text-kertas-gelap-redup">{stat.note}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* 2. Komposisi bank soal */}
      <AdminCategoryChart distribution={distribution} />

      {/* 3. Dua kolom: sesi terkini dan audit log */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section aria-labelledby="sesi-terkini" className={`${panel} p-5 sm:p-6`}>
          <div className="flex items-center justify-between gap-4">
            <h2 id="sesi-terkini" className="text-base font-medium text-kertas-gelap-teks">
              Sesi ujian terkini
            </h2>
            <Link href="/admin/paket-ujian" className={quietLink}>
              Lihat paket
            </Link>
          </div>

          {recentAttempts.length === 0 ? (
            <p className="mt-4 text-sm text-kertas-gelap-redup">
              Belum ada sesi ujian yang selesai
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-white/[0.06]">
              {recentAttempts.map((att) => (
                <li key={att.id} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="truncate text-sm text-kertas-gelap-teks">{att.user.name}</p>
                    <p className="truncate text-xs text-kertas-gelap-teks-2">{att.package.title}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p>
                      <span className="font-mono text-sm tabular-nums text-kertas-gelap-teks">
                        {att.score?.totalScore ?? 0}
                      </span>
                      <span className="ml-1.5 text-xs text-kertas-gelap-redup">dari 550</span>
                    </p>
                    <p
                      className={`text-xs ${
                        att.score?.isPassed ? "text-kertas-gelap-lulus" : "text-kertas-gelap-gagal"
                      }`}
                    >
                      {att.score?.isPassed ? "Lulus" : "Belum lulus"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="audit-terkini" className={`${panel} p-5 sm:p-6`}>
          <div className="flex items-center justify-between gap-4">
            <h2 id="audit-terkini" className="text-base font-medium text-kertas-gelap-teks">
              Audit log terkini
            </h2>
            <Link href="/admin/audit" className={quietLink}>
              Lihat semua
            </Link>
          </div>

          {recentAuditLogs.length === 0 ? (
            <p className="mt-4 text-sm text-kertas-gelap-redup">
              Belum ada aktivitas admin yang tercatat
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-white/[0.06]">
              {recentAuditLogs.map((log) => (
                <li key={log.id} className="space-y-1 py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-4">
                    <span className="truncate font-mono text-xs text-kertas-gelap-redup">
                      {log.action}
                    </span>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-kertas-gelap-redup">
                      {new Date(log.createdAt).toLocaleString("id-ID", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                        // Server Vercel berjalan di UTC; samakan dengan log audit yang ditampilkan dalam WIB.
                        timeZone: "Asia/Jakarta",
                      })}
                    </span>
                  </div>
                  <p className="line-clamp-1 text-sm text-kertas-gelap-teks-2">
                    {log.details || log.targetEntity}
                  </p>
                  <p className="text-xs text-kertas-gelap-redup">oleh {log.admin.name}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
