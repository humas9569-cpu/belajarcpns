import { Clock, Eye, Flag, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function LandingCatPreview() {
  return (
    <section id="pratinjau" className="py-20 sm:py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge className="bg-slate-800 text-teal-400 border border-slate-700 mb-3">
            Antarmuka Terstandar
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Desain Ujian & Peninjauan Hasil yang Tertata
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed text-base">
            Dirancang khusus untuk menghadirkan fokus penuh selama ujian, serta memudahkan analisis evaluasi tanpa spoiler pembahasan.
          </p>
        </div>

        {/* Dual Mockup: Exam Screen vs Collapsible Review */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Mockup 1: Ruang Ujian CAT Aktif */}
          <div className="rounded-2xl border border-slate-700/80 bg-slate-800/90 p-6 shadow-xl flex flex-col justify-between">
            <div>
              {/* Header Mockup Ujian */}
              <div className="flex items-center justify-between border-b border-slate-700 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-400">Soal No. 14 / 110</span>
                  <Badge variant="tiu">TIU</Badge>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2.5 py-1 rounded-md">
                  <Clock className="h-3.5 w-3.5" />
                  <span>01:24:18</span>
                </div>
              </div>

              {/* Teks Soal Mockup */}
              <p className="text-sm text-slate-200 font-medium leading-relaxed mb-5">
                Semua pegawai teladan selalu datang tepat waktu. Sebagian pegawai divisi logistik tidak datang tepat waktu. Kesimpulan yang tepat adalah...
              </p>

              {/* Opsi Jawaban Mockup */}
              <div className="space-y-2 mb-6">
                {[
                  { label: "A", text: "Semua pegawai divisi logistik bukan pegawai teladan.", active: false },
                  { label: "B", text: "Sebagian pegawai divisi logistik bukan pegawai teladan.", active: true },
                  { label: "C", text: "Sebagian pegawai teladan berasal dari divisi logistik.", active: false },
                  { label: "D", text: "Tidak ada pegawai divisi logistik yang datang tepat waktu.", active: false },
                  { label: "E", text: "Pegawai teladan selalu bekerja di divisi logistik.", active: false },
                ].map((opt) => (
                  <div
                    key={opt.label}
                    className={`flex items-center gap-3 rounded-lg border p-2.5 text-xs font-medium transition-colors ${
                      opt.active
                        ? "border-teal-500 bg-teal-950/40 text-teal-200"
                        : "border-slate-700 bg-slate-900/60 text-slate-300"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-2xs font-bold ${
                        opt.active ? "bg-teal-500 text-slate-950" : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span>{opt.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigator Mini Mockup */}
            <div className="pt-4 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-1">
                <Flag className="h-3.5 w-3.5 text-amber-400" />
                <span>Tandai Ragu-Ragu</span>
              </div>
              <div className="flex gap-1">
                <span className="h-5 w-5 flex items-center justify-center bg-teal-600 text-white rounded-xs font-mono text-2xs">13</span>
                <span className="h-5 w-5 flex items-center justify-center bg-teal-600 text-white rounded-xs font-mono text-2xs ring-2 ring-white">14</span>
                <span className="h-5 w-5 flex items-center justify-center bg-slate-700 text-slate-300 rounded-xs font-mono text-2xs">15</span>
                <span className="h-5 w-5 flex items-center justify-center bg-slate-700 text-slate-300 rounded-xs font-mono text-2xs">16</span>
              </div>
            </div>
          </div>

          {/* Mockup 2: Fitur Khusus Collapsible Answer Review */}
          <div className="rounded-2xl border border-slate-700/80 bg-slate-800/90 p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-700 pb-4 mb-5">
                <div>
                  <h3 className="text-sm font-bold text-white">Fitur Evaluasi: Collapsible Review</h3>
                  <p className="text-xs text-slate-400">Tertutup default untuk mencegah bocoran kunci jawaban</p>
                </div>
                <Eye className="h-4 w-4 text-teal-400" />
              </div>

              {/* Contoh Kartu 1 (Tertutup) */}
              <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-3.5 mb-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="font-bold text-slate-300">Soal 01</span>
                  <Badge variant="twk">TWK</Badge>
                  <span className="text-emerald-400 font-semibold bg-emerald-950/60 px-2 py-0.5 rounded-sm border border-emerald-800/40">
                    Benar (+5)
                  </span>
                </div>
                <div className="flex items-center gap-1 text-slate-400 hover:text-white cursor-pointer">
                  <span>Lihat Pembahasan</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Contoh Kartu 2 (Terbuka Sengaja oleh Pengguna) */}
              <div className="rounded-xl border border-teal-500/60 bg-slate-900 p-4 mb-3 text-xs space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-slate-200">Soal 02</span>
                    <Badge variant="twk">TWK</Badge>
                    <span className="text-red-400 font-semibold bg-red-950/60 px-2 py-0.5 rounded-sm border border-red-800/40">
                      Salah (0)
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-teal-400 font-medium">
                    <span>Tutup Pembahasan</span>
                    <ChevronDown className="h-3.5 w-3.5 rotate-180" />
                  </div>
                </div>

                <p className="text-slate-300 leading-relaxed font-medium">
                  Undang-Undang Dasar 1945 Pasal 1 ayat (2) menyatakan bahwa kedaulatan berada di tangan rakyat dan dilaksanakan menurut...
                </p>

                <div className="rounded-lg bg-slate-800/80 p-2.5 space-y-1.5 border border-slate-700">
                  <p className="text-slate-400">
                    <span className="text-red-400 font-semibold">Jawaban Anda:</span> Opsi B (MPR)
                  </p>
                  <p className="text-slate-200">
                    <span className="text-emerald-400 font-semibold">Kunci Benar:</span> Opsi D (Undang-Undang Dasar)
                  </p>
                  <p className="text-slate-400 pt-1 text-2xs leading-relaxed border-t border-slate-700/60">
                    Pembahasan: Pasca amandemen ketiga UUD 1945, kedaulatan tidak lagi dilakukan sepenuhnya oleh MPR, melainkan menurut Undang-Undang Dasar.
                  </p>
                </div>
              </div>

              {/* Contoh Kartu 3 (Tertutup) */}
              <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-3.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="font-bold text-slate-300">Soal 03</span>
                  <Badge variant="tkp">TKP</Badge>
                  <span className="text-amber-400 font-semibold bg-amber-950/60 px-2 py-0.5 rounded-sm border border-amber-800/40">
                    Skor: 4 / 5
                  </span>
                </div>
                <div className="flex items-center gap-1 text-slate-400">
                  <span>Lihat Pembahasan</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>

            <p className="pt-4 text-2xs text-slate-500 text-center">
              *Detail hanya tampil saat kartu dibuka secara sadar oleh peserta.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
