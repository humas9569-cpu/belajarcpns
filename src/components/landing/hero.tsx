import Link from "next/link";
import { ArrowRight, CheckCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CatHeroCockpit } from "@/components/landing/cat-hero-cockpit";

export function LandingHero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50 to-slate-100/70">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          {/* Kolom Kiri: Narasi Nilai & CTA */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            {/* Label Badge Kontekstual */}
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/80 px-4 py-1.5 text-xs font-semibold text-teal-800 shadow-2xs">
              <ShieldCheck className="h-4 w-4 text-teal-600" />
              Format Simulasi Berstandar Resmi CAT BKN
            </div>

            {/* Heading Utama */}
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl leading-[1.18]">
              Persiapkan Ujian SKD CPNS dengan Simulasi CAT yang Akurat
            </h1>

            {/* Deskripsi Nilai Tambah */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-xl mx-auto lg:mx-0">
              Uji kesiapan kompetensi Anda melalui 110 butir soal berdurasi 100 menit dengan pembobotan nilai TKP bertingkat (1–5 poin) dan sistem peninjauan jawaban terstruktur tanpa spoiler kunci.
            </p>

            {/* CTA Utama & Sekunder */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link href="/register">
                <Button size="lg" className="h-12 px-7 text-sm sm:text-base font-semibold shadow-subtle rounded-xl bg-teal-600 hover:bg-teal-700 text-white">
                  Mulai Ujian Sekarang
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href="#kompetensi">
                <Button size="lg" variant="outline" className="h-12 px-7 text-sm sm:text-base font-semibold rounded-xl border-slate-300 text-slate-700 hover:bg-slate-50">
                  Pelajari Kisi-Kisi
                </Button>
              </a>
            </div>

            {/* Indikator Standar Operasional Nyata */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-5 sm:gap-6 text-xs text-slate-600 font-medium border-t border-slate-200/80">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>110 Soal (TWK, TIU, TKP)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Batas Waktu Otoritatif 100 Menit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Pembahasan Tertutup Default</span>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Interactive CAT Cockpit Console */}
          <div className="lg:col-span-6">
            <CatHeroCockpit />
          </div>
        </div>
      </div>
    </section>
  );
}
