import Link from "next/link";
import { ArrowRight } from "lucide-react";

const RUMPUN = [
  {
    kode: "TWK",
    nama: "Tes Wawasan Kebangsaan",
    soal: 30,
    ambang: 65,
    warna: "bg-kertas-twk",
    isi: "Pancasila, UUD 1945, NKRI, dan integritas sebagai aparatur sipil",
  },
  {
    kode: "TIU",
    nama: "Tes Intelegensia Umum",
    soal: 35,
    ambang: 80,
    warna: "bg-kertas-tiu",
    isi: "Penalaran verbal, numerik, analitis, dan logika figural",
  },
  {
    kode: "TKP",
    nama: "Tes Karakteristik Pribadi",
    soal: 45,
    ambang: 166,
    warna: "bg-kertas-tkp",
    isi: "Pelayanan publik, profesionalisme, dan adaptasi, dengan bobot 1 sampai 5 poin",
  },
] as const;

// userName dipertahankan agar antarmuka komponen tetap kompatibel dengan pemanggil.
export function DashboardEmptyState({ userName }: { userName: string }) {
  void userName;

  return (
    <div className="space-y-8">
      <div className="max-w-2xl space-y-4">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-kertas-tinta sm:text-3xl">
            Ringkasan latihan
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-kertas-tinta-2">
            Belum ada ujian yang selesai. Kerjakan satu paket untuk melihat skor per rumpun dan pembahasan.
          </p>
        </div>
        <Link
          href="/dashboard/ujian"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] bg-kertas-tinta px-4 text-sm font-medium text-kertas-gelap-teks transition-colors duration-150 hover:bg-kertas-tinta-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-tiu"
        >
          Mulai ujian pertama
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      </div>

      <section aria-labelledby="isi-paket">
        <h2 id="isi-paket" className="mb-4 text-lg font-medium text-kertas-tinta">
          Isi satu paket
        </h2>
        <div className="grid overflow-hidden rounded-2xl border border-kertas-tinta/10 bg-white md:grid-cols-3">
          {RUMPUN.map((r) => (
            <article
              key={r.kode}
              className="flex flex-col border-b border-kertas-tinta/10 p-5 last:border-b-0 sm:p-6 md:border-b-0 md:border-r md:last:border-r-0"
            >
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className={`size-2 rounded-[2px] ${r.warna}`} />
                <span className="font-mono text-xs text-kertas-redup">
                  {r.kode} · {r.soal} soal
                </span>
              </div>
              <h3 className="mt-3 text-base font-medium text-kertas-tinta">{r.nama}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-kertas-tinta-2">{r.isi}</p>
              <p className="mt-5 text-xs text-kertas-redup">
                Ambang batas{" "}
                <span className="font-mono text-sm tabular-nums text-kertas-tinta">{r.ambang}</span>
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
