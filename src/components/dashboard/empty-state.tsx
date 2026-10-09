import Link from "next/link";
import { ArrowRight, BookOpen, Clock, ShieldCheck, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function DashboardEmptyState({ userName }: { userName: string }) {
  return (
    <div className="space-y-8">
      {/* Banner Selamat Datang */}
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white shadow-md">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-800 border border-slate-700 px-3 py-1 text-xs font-medium text-teal-300">
            <Award className="h-4 w-4" />
            Akun Latihan Aktif
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Selamat Datang, {userName}!
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed">
            Anda belum memiliki riwayat pengerjaan ujian. Mulai sesi simulasi perdana Anda untuk menguji kesiapan materi TWK, TIU, dan TKP secara komprehensif.
          </p>
          <div className="pt-2">
            <Link href="/dashboard/ujian">
              <Button size="lg" className="bg-teal-500 text-slate-950 hover:bg-teal-400 font-semibold shadow-xs">
                Mulai Simulasi Ujian Pertama
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Ringkasan Format SKD untuk Pengguna Baru */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          Panduan Standar Simulasi CAT BKN
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="border border-slate-200 bg-white shadow-2xs">
            <CardContent className="p-5 space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Tes Wawasan Kebangsaan</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                30 butir soal seputar Pancasila, UUD 1945, NKRI, dan integritas. Ambang batas kelulusan: <strong>65 poin</strong>.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-slate-200 bg-white shadow-2xs">
            <CardContent className="p-5 space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Tes Intelegensia Umum</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                35 butir soal penalaran verbal, numerik, deret, dan logika spasial figural. Ambang batas kelulusan: <strong>80 poin</strong>.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-slate-200 bg-white shadow-2xs">
            <CardContent className="p-5 space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-700">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Tes Karakteristik Pribadi</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                45 butir soal berskala nilai 1–5 poin menguji pelayanan dan profesionalisme. Ambang batas kelulusan: <strong>166 poin</strong>.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
