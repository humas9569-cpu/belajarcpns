import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, BookCheck, AlertCircle, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ExamCatalogPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const now = new Date();

  // 1. Ambil paket ujian berstatus PUBLISHED
  const packages = await prisma.examPackage.findMany({
    where: {
      status: "PUBLISHED",
    },
    include: {
      _count: {
        select: {
          packageQuestions: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // 2. Cek apakah pengguna memiliki sesi ujian yang sedang aktif
  const activeAttempt = await prisma.examAttempt.findFirst({
    where: {
      userId: user.id,
      isCompleted: false,
      expiresAt: {
        gt: now,
      },
    },
    include: {
      package: true,
    },
  });

  return (
    <div className="space-y-8">
      {/* Header Halaman */}
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Katalog Simulasi Ujian SKD
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Pilih paket latihan simulasi Computer Assisted Test (CAT) resmi sesuai standar BKN
        </p>
      </div>

      {/* Banner Sesi Ujian Aktif (Jika Ada) */}
      {activeAttempt && (
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 sm:p-5 text-amber-900 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-amber-900">
                  Anda Memiliki Sesi Ujian yang Sedang Berjalan
                </p>
                <p className="text-xs text-amber-700 mt-0.5">
                  Paket: <span className="font-medium">{activeAttempt.package.title}</span>. Waktu batas:{" "}
                  {new Date(activeAttempt.expiresAt).toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}{" "}
                  WIB.
                </p>
              </div>
            </div>
            <div>
              <Link href={`/dashboard/ujian/${activeAttempt.packageId}/kerjakan`}>
                <Button className="w-full sm:w-auto bg-amber-700 hover:bg-amber-800 text-white font-medium text-xs">
                  Lanjutkan Ujian
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Grid Paket Ujian */}
      {packages.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center">
          <BookCheck className="mx-auto h-12 w-12 text-slate-300" />
          <h2 className="mt-4 text-base font-semibold text-slate-800">
            Belum Ada Paket Ujian yang Tersedia
          </h2>
          <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
            Paket simulasi baru sedang disiapkan oleh tim pengajar. Silakan cek kembali dalam waktu dekat.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => {
            const isThisPackageActive = activeAttempt?.packageId === pkg.id;
            const questionCount = pkg._count.packageQuestions;

            return (
              <Card
                key={pkg.id}
                className="flex flex-col justify-between border-slate-200 hover:border-slate-300 transition-colors shadow-xs bg-white"
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge variant="secondary" className="bg-slate-100 text-slate-700 font-medium text-xs">
                      Standar BKN 2026
                    </Badge>
                    {isThisPackageActive && (
                      <Badge className="bg-amber-100 text-amber-800 border border-amber-300 text-xs">
                        Sesi Aktif
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg font-semibold text-slate-900 leading-snug">
                    {pkg.title}
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-500 line-clamp-2 mt-1">
                    {pkg.description || "Simulasi lengkap SKD CPNS dengan passing grade resmi."}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 pt-0">
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-md border border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      <span>{pkg.durationMinutes} Menit</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BookCheck className="h-3.5 w-3.5 text-slate-400" />
                      <span>{questionCount} Butir Soal</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                      <ShieldCheck className="h-3.5 w-3.5 text-teal-600" />
                      <span>Ambang Batas (Passing Grade):</span>
                    </div>
                    <div className="flex justify-between text-xs bg-white px-2 py-1.5 rounded border border-slate-100">
                      <span>TWK: <strong className="text-slate-800">{pkg.twkPassingGrade}</strong></span>
                      <span>TIU: <strong className="text-slate-800">{pkg.tiuPassingGrade}</strong></span>
                      <span>TKP: <strong className="text-slate-800">{pkg.tkpPassingGrade}</strong></span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="pt-2 border-t border-slate-100">
                  {isThisPackageActive ? (
                    <Link href={`/dashboard/ujian/${pkg.id}/kerjakan`} className="w-full">
                      <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium text-xs">
                        Lanjutkan Sesi Aktif
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  ) : (
                    <Link href={`/dashboard/ujian/${pkg.id}`} className="w-full">
                      <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs">
                        Petunjuk & Mulai Ujian
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
