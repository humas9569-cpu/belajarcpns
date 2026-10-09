import Link from "next/link";
import { ArrowLeft, Award, FileQuestion, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between text-slate-900 selection:bg-teal-100 selection:text-teal-900">
      {/* Top Brand Minimal */}
      <header className="p-6 border-b border-slate-200/80 bg-white">
        <div className="container mx-auto max-w-6xl flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white shadow-2xs">
              <Award className="h-4 w-4" />
            </div>
            <span className="font-bold text-sm tracking-tight text-slate-900">
              Simulasi CPNS SKD
            </span>
          </Link>
          <span className="text-2xs font-mono font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
            KODE STATUS: 404
          </span>
        </div>
      </header>

      {/* Main Content Card */}
      <main className="container mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-8 sm:p-12 shadow-card space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs">
            <FileQuestion className="h-8 w-8 text-teal-700" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Galat Penelusuran Halaman
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-tabular">
              404 — Halaman Tidak Ditemukan
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto pt-1">
              Tautan atau modul yang Anda tuju tidak terdaftar di sistem simulasi CAT atau telah dipindahkan ke direktori lain.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link href="/dashboard">
              <Button className="h-11 px-6 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold shadow-subtle text-xs sm:text-sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Kembali ke Dashboard
              </Button>
            </Link>
            <Link href="/dashboard/ujian">
              <Button variant="outline" className="h-11 px-6 rounded-xl border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-xs sm:text-sm">
                <GraduationCap className="mr-2 h-4 w-4 text-slate-500" />
                Katalog Paket Ujian
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer Minimal */}
      <footer className="p-6 border-t border-slate-200/80 text-center text-xs text-slate-500 bg-white">
        Portal Simulasi Mandiri Berstandar Resmi CAT BKN • Republik Indonesia
      </footer>
    </div>
  );
}
