import { ChevronDown, Clock, Flag } from "lucide-react";

const RUMPUN_WARNA = { TWK: "bg-kertas-twk", TIU: "bg-kertas-tiu", TKP: "bg-kertas-tkp" } as const;

function Rumpun({ kode }: { kode: keyof typeof RUMPUN_WARNA }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-kertas-redup">
      <span aria-hidden="true" className={`size-2 rounded-[2px] ${RUMPUN_WARNA[kode]}`} />
      {kode}
    </span>
  );
}

const OPSI = [
  { label: "A", text: "Semua pegawai divisi logistik bukan pegawai teladan", active: false },
  { label: "B", text: "Sebagian pegawai divisi logistik bukan pegawai teladan", active: true },
  { label: "C", text: "Sebagian pegawai teladan berasal dari divisi logistik", active: false },
  { label: "D", text: "Tidak ada pegawai divisi logistik yang datang tepat waktu", active: false },
  { label: "E", text: "Pegawai teladan selalu bekerja di divisi logistik", active: false },
];

export function LandingCatPreview() {
  return (
    <section id="pratinjau" className="overflow-hidden border-y border-kertas-garis bg-kertas py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-serif text-3xl font-medium leading-[1.15] text-kertas-tinta sm:text-4xl">
            Layar ujian yang tenang, pembahasan yang menunggu Anda
          </h2>
          <p className="mt-4 text-base leading-relaxed text-kertas-tinta-2">
            Selama ujian hanya ada soal, opsi, dan sisa waktu. Setelah selesai, pembahasan tetap tertutup sampai Anda
            memilih soal mana yang ingin dikaji.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Layar ujian aktif */}
          <div className="flex flex-col rounded-2xl border border-kertas-garis bg-white p-6">
            <div className="mb-5 flex items-center justify-between border-b border-kertas-garis pb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tabular-nums text-kertas-redup">Soal 14 dari 110</span>
                <Rumpun kode="TIU" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums text-kertas-tinta">
                <Clock className="size-4 text-kertas-redup" strokeWidth={1.5} />
                01:24:18
              </div>
            </div>

            <p className="mb-5 text-sm leading-relaxed text-kertas-tinta">
              Semua pegawai teladan selalu datang tepat waktu. Sebagian pegawai divisi logistik tidak datang tepat
              waktu. Kesimpulan yang tepat adalah…
            </p>

            <div className="mb-6 space-y-2">
              {OPSI.map((opt) => (
                <div
                  key={opt.label}
                  className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-[13px] ${
                    opt.active
                      ? "border-kertas-tinta bg-kertas-naik text-kertas-tinta"
                      : "border-kertas-garis text-kertas-tinta-2"
                  }`}
                >
                  <span
                    className={`flex size-6 shrink-0 items-center justify-center rounded-md font-mono text-xs ${
                      opt.active ? "bg-kertas-tinta text-kertas" : "bg-kertas-naik text-kertas-redup"
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span>{opt.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-kertas-garis pt-4 text-xs text-kertas-redup">
              <span className="flex items-center gap-2">
                <Flag className="size-4" strokeWidth={1.5} />
                Tandai ragu-ragu
              </span>
              <div className="flex gap-1 font-mono text-[11px] tabular-nums">
                <span className="flex size-6 items-center justify-center rounded-md bg-kertas-tinta text-kertas">13</span>
                <span className="flex size-6 items-center justify-center rounded-md bg-kertas-tinta text-kertas ring-2 ring-kertas-tiu ring-offset-1">
                  14
                </span>
                <span className="flex size-6 items-center justify-center rounded-md bg-kertas-naik text-kertas-redup">15</span>
                <span className="flex size-6 items-center justify-center rounded-md bg-kertas-naik text-kertas-redup">16</span>
              </div>
            </div>
          </div>

          {/* Pembahasan tertutup secara bawaan */}
          <div className="flex flex-col rounded-2xl border border-kertas-garis bg-white p-6">
            <div className="mb-5 border-b border-kertas-garis pb-4">
              <h3 className="text-sm font-medium text-kertas-tinta">Pembahasan tertutup</h3>
              <p className="mt-1 text-xs text-kertas-redup">Terbuka hanya untuk soal yang Anda pilih</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-kertas-garis px-4 py-3 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono tabular-nums text-kertas-tinta">Soal 01</span>
                  <Rumpun kode="TWK" />
                  <span className="text-[#1f5a40]">Benar, 5 poin</span>
                </div>
                <span className="flex items-center gap-1 text-kertas-redup">
                  Lihat pembahasan
                  <ChevronDown className="size-4" strokeWidth={1.5} />
                </span>
              </div>

              <div className="space-y-3 rounded-xl border border-kertas-tinta/40 p-4 text-xs">
                <div className="flex items-center justify-between border-b border-kertas-garis pb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono tabular-nums text-kertas-tinta">Soal 02</span>
                    <Rumpun kode="TWK" />
                    <span className="text-[#9b2c18]">Salah, 0 poin</span>
                  </div>
                  <span className="flex items-center gap-1 text-kertas-tinta">
                    Tutup
                    <ChevronDown className="size-4 rotate-180" strokeWidth={1.5} />
                  </span>
                </div>

                <p className="leading-relaxed text-kertas-tinta">
                  Undang-Undang Dasar 1945 Pasal 1 ayat (2) menyatakan bahwa kedaulatan berada di tangan rakyat dan
                  dilaksanakan menurut…
                </p>

                <div className="space-y-1.5 rounded-lg bg-kertas-naik p-3">
                  <p className="text-kertas-tinta-2">
                    <span className="text-[#9b2c18]">Jawaban Anda:</span> B, MPR
                  </p>
                  <p className="text-kertas-tinta">
                    <span className="text-[#1f5a40]">Kunci:</span> D, Undang-Undang Dasar
                  </p>
                  <p className="border-t border-kertas-garis pt-2 leading-relaxed text-kertas-tinta-2">
                    Pasca amandemen ketiga UUD 1945, kedaulatan tidak lagi dilakukan sepenuhnya oleh MPR, melainkan
                    menurut Undang-Undang Dasar.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-kertas-garis px-4 py-3 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono tabular-nums text-kertas-tinta">Soal 03</span>
                  <Rumpun kode="TKP" />
                  <span className="font-mono tabular-nums text-kertas-tinta-2">4 dari 5 poin</span>
                </div>
                <span className="flex items-center gap-1 text-kertas-redup">
                  Lihat pembahasan
                  <ChevronDown className="size-4" strokeWidth={1.5} />
                </span>
              </div>
            </div>

            <p className="mt-auto pt-4 text-xs text-kertas-redup">
              Kunci dan pembahasan baru tampil setelah Anda membuka kartunya sendiri
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
