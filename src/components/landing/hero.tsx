import Link from "next/link";
import { ArrowRight, CheckCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LandingHero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-slate-200/60 bg-gradient-to-b from-white via-slate-50 to-slate-100/60">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 text-center">
        {/* Label Badge Kontekstual */}
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-700 shadow-2xs mb-8">
          <ShieldCheck className="h-4 w-4 text-teal-600" />
          Format Simulasi Sesuai Kisi-Kisi Resmi BKN
        </div>

        {/* Heading Utama */}
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.15]">
          Persiapkan Ujian SKD CPNS dengan Simulasi CAT yang Akurat
        </h1>

        {/* Deskripsi Nilai Tambah */}
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
          Uji kemampuan Anda melalui 110 butir soal berdurasi 100 menit dengan pembobotan nilai TKP bertingkat (1–5 poin) dan pembahasan soal tersembunyi tanpa spoiler kunci jawaban.
        </p>

        {/* CTA Utama & Sekunder */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/register">
            <Button size="lg" className="h-12 px-7 text-base font-semibold shadow-md">
              Mulai Latihan
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <a href="#kompetensi">
            <Button size="lg" variant="outline" className="h-12 px-7 text-base font-semibold">
              Lihat Fitur
            </Button>
          </a>
        </div>

        {/* Indikator Standar Operasional Nyata */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-1.5">
            <CheckCircle className="h-4 w-4 text-emerald-600" />
            110 Soal (TWK, TIU, TKP)
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle className="h-4 w-4 text-emerald-600" />
            Batas Waktu Otoritatif 100 Menit
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle className="h-4 w-4 text-emerald-600" />
            Pembahasan Tertutup Default
          </div>
        </div>
      </div>
    </section>
  );
}
