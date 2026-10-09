import { Shield, Brain, HeartHandshake, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function LandingCompetencies() {
  return (
    <section id="kompetensi" className="py-20 sm:py-24 bg-white">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Tiga Rumpun Kompetensi Standar SKD
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed text-base">
            Setiap kategori memiliki karakteristik pengujian dan sistem penilaian khusus yang harus dipenuhi secara serentak untuk lolos ambang batas kelulusan.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* TWK Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-7 shadow-2xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                  <Shield className="h-6 w-6" />
                </div>
                <Badge variant="twk">30 Butir Soal</Badge>
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Tes Wawasan Kebangsaan (TWK)
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Menguji penguasaan wawasan nasional, ideologi Pancasila, konstitusi negara, dan integritas sebagai aparatur sipil.
              </p>

              <div className="mt-6 space-y-2.5 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Pancasila, UUD 1945, NKRI, & Bhinneka Tunggal Ika</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Nasionalisme, Bela Negara, & Bahasa Indonesia</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Benar: +5 Poin | Salah / Kosong: 0 Poin</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Ambang Batas Minimal</span>
              <span className="font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-sm">
                65 Poin
              </span>
            </div>
          </div>

          {/* TIU Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-7 shadow-2xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <Brain className="h-6 w-6" />
                </div>
                <Badge variant="tiu">35 Butir Soal</Badge>
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Tes Intelegensia Umum (TIU)
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Mengukur kemampuan penalaran verbal, kuantitatif numerik, dan analisis logika posisi serta spasial figural.
              </p>

              <div className="mt-6 space-y-2.5 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Analogi, Silogisme, & Penalaran Analitis</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Deret Angka, Aljabar, & Penalaran Figural Gambar</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Benar: +5 Poin | Salah / Kosong: 0 Poin</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Ambang Batas Minimal</span>
              <span className="font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-sm">
                80 Poin
              </span>
            </div>
          </div>

          {/* TKP Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-7 shadow-2xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <Badge variant="tkp">45 Butir Soal</Badge>
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Tes Karakteristik Pribadi (TKP)
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Menilai kepribadian, orientasi pelayanan publik, jejaring kerja, dan adaptasi teknologi melalui opsi bernilai skala 1 sampai 5.
              </p>

              <div className="mt-6 space-y-2.5 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Pelayanan Publik & Profesionalisme Kerja</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Sosial Budaya, TIK, & Anti-Radikalisme</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Bobot Opsi: 1 s/d 5 Poin (Tidak Ada Nilai Minus)</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Ambang Batas Minimal</span>
              <span className="font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-sm">
                166 Poin
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
