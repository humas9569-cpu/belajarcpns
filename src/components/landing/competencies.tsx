const RUMPUN = [
  {
    kode: "TWK",
    nama: "Tes Wawasan Kebangsaan",
    soal: 30,
    ambang: 65,
    warna: "bg-kertas-twk",
    isi: "Wawasan nasional, ideologi Pancasila, konstitusi, dan integritas sebagai aparatur sipil",
    topik: ["Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika", "Nasionalisme, bela negara, bahasa Indonesia"],
    nilai: "Benar 5 poin, salah atau kosong 0",
  },
  {
    kode: "TIU",
    nama: "Tes Intelegensia Umum",
    soal: 35,
    ambang: 80,
    warna: "bg-kertas-tiu",
    isi: "Penalaran verbal, numerik, analitis, serta logika spasial figural",
    topik: ["Analogi, silogisme, penalaran analitis", "Deret angka, aljabar, penalaran figural"],
    nilai: "Benar 5 poin, salah atau kosong 0",
  },
  {
    kode: "TKP",
    nama: "Tes Karakteristik Pribadi",
    soal: 45,
    ambang: 166,
    warna: "bg-kertas-tkp",
    isi: "Pelayanan publik, jejaring kerja, sosial budaya, dan adaptasi teknologi",
    topik: ["Pelayanan publik dan profesionalisme", "Sosial budaya, TIK, anti-radikalisme"],
    nilai: "Setiap opsi berbobot 1 sampai 5 poin",
  },
] as const;

export function LandingCompetencies() {
  return (
    <section id="kompetensi" className="bg-kertas-kartu py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-serif text-3xl font-medium leading-[1.15] text-kertas-tinta sm:text-4xl">
            Tiga rumpun soal, tiga cara penilaian
          </h2>
          <p className="mt-4 text-base leading-relaxed text-kertas-tinta-2">
            Ketiganya harus melewati ambang batas masing-masing secara bersamaan. Nilai tinggi di satu rumpun tidak
            menutup kekurangan di rumpun lain.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-kertas-garis bg-white md:grid-cols-3">
          {RUMPUN.map((r) => (
            <article
              key={r.kode}
              className="flex flex-col border-b border-kertas-garis p-6 last:border-b-0 sm:p-8 md:border-b-0 md:border-r md:last:border-r-0"
            >
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className={`size-2.5 rounded-[3px] ${r.warna}`} />
                <span className="font-mono text-xs text-kertas-redup">
                  {r.kode} · {r.soal} soal
                </span>
              </div>

              <h3 className="mt-4 text-lg font-medium text-kertas-tinta">{r.nama}</h3>
              <p className="mt-2 text-sm leading-relaxed text-kertas-tinta-2">{r.isi}</p>

              <ul className="mb-8 mt-6 space-y-2 text-sm text-kertas-tinta-2">
                {r.topik.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span aria-hidden="true" className="mt-[0.55em] h-px w-3 shrink-0 bg-kertas-redup" />
                    {t}
                  </li>
                ))}
              </ul>

              <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-kertas-garis pt-5 text-sm">
                <div className="col-span-2">
                  <dt className="text-xs text-kertas-redup">Penilaian</dt>
                  <dd className="mt-1 text-kertas-tinta">{r.nilai}</dd>
                </div>
                <div>
                  <dt className="text-xs text-kertas-redup">Ambang batas</dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums text-kertas-tinta">{r.ambang}</dd>
                </div>
                <div>
                  <dt className="text-xs text-kertas-redup">Nilai maksimum</dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums text-kertas-redup">{r.soal * 5}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
