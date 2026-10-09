import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { History, ArrowRight, CheckCircle2, XCircle, Play } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function RiwayatUjianPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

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
      completedAt: "desc",
    },
  });

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <div className="pb-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Riwayat Simulasi Ujian
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Daftar seluruh sesi ujian CAT yang telah Anda selesaikan beserta detail skor dan pembahasannya
          </p>
        </div>

        <div>
          <Link href="/dashboard/ujian">
            <Button className="bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs">
              <Play className="mr-1.5 h-3.5 w-3.5 fill-white" />
              Mulai Ujian Baru
            </Button>
          </Link>
        </div>
      </div>

      {/* Daftar Riwayat Ujian */}
      {attempts.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
          <History className="mx-auto h-12 w-12 text-slate-300" />
          <h2 className="mt-4 text-base font-semibold text-slate-800">
            Belum Ada Riwayat Ujian
          </h2>
          <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
            Anda belum menyelesaikan sesi latihan simulasi SKD apapun. Mulai ujian pertama Anda untuk melihat evaluasi hasil.
          </p>
          <div className="mt-6">
            <Link href="/dashboard/ujian">
              <Button className="bg-slate-900 hover:bg-slate-800 text-white text-xs">
                Buka Katalog Ujian
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {attempts.map((att) => {
            const isPassed = att.score?.isPassed ?? false;
            return (
              <Card
                key={att.id}
                className="border-slate-200 hover:border-slate-300 transition-colors bg-white shadow-xs"
              >
                <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-slate-900 text-base">
                        {att.package.title}
                      </span>
                      <Badge
                        className={`text-[11px] ${
                          isPassed
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        {isPassed ? "LULUS SKD" : "BELUM LULUS"}
                      </Badge>
                    </div>

                    <p className="text-xs text-slate-500">
                      Diselesaikan pada{" "}
                      {new Date(att.completedAt || att.startedAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      WIB
                    </p>

                    {/* Rincian Skor Nilai */}
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-600">
                      <span>TWK: <strong className="text-slate-900">{att.score?.twkScore ?? 0}</strong></span>
                      <span className="text-slate-300">•</span>
                      <span>TIU: <strong className="text-slate-900">{att.score?.tiuScore ?? 0}</strong></span>
                      <span className="text-slate-300">•</span>
                      <span>TKP: <strong className="text-slate-900">{att.score?.tkpScore ?? 0}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 sm:border-l sm:border-slate-200 sm:pl-6">
                    <div className="text-left sm:text-right">
                      <span className="block text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                        Total Skor
                      </span>
                      <span className="text-2xl font-bold text-slate-900">
                        {att.score?.totalScore ?? 0}
                      </span>
                    </div>

                    <Link href={`/dashboard/hasil/${att.id}`}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-slate-300 text-slate-700 hover:bg-slate-50 text-xs"
                      >
                        Pembahasan
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
