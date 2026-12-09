interface CategoryDistribution {
  category: "TWK" | "TIU" | "TKP";
  count: number;
}

interface AdminChartProps {
  distribution: CategoryDistribution[];
}

const categoryMeta: Record<
  CategoryDistribution["category"],
  { name: string; swatch: string }
> = {
  TWK: { name: "Tes Wawasan Kebangsaan", swatch: "bg-kertas-twk" },
  TIU: { name: "Tes Intelegensia Umum", swatch: "bg-kertas-tiu" },
  TKP: { name: "Tes Karakteristik Pribadi", swatch: "bg-kertas-tkp" },
};

const numberFormat = new Intl.NumberFormat("id-ID");

export function AdminCategoryChart({ distribution }: AdminChartProps) {
  const total = distribution.reduce((sum, item) => sum + item.count, 0);
  const percentOf = (count: number) => (total === 0 ? 0 : (count / total) * 100);
  const summary = distribution
    .map((item) => `${item.category} ${numberFormat.format(item.count)}`)
    .join(", ");

  return (
    <section
      aria-labelledby="komposisi-bank-soal"
      className="rounded-2xl border border-white/10 bg-kertas-gelap-kartu p-5 sm:p-6"
    >
      <h2
        id="komposisi-bank-soal"
        className="text-base font-medium text-kertas-gelap-teks"
      >
        Komposisi bank soal
      </h2>
      <p className="mt-1 text-sm text-kertas-gelap-redup">
        <span className="font-mono tabular-nums">{numberFormat.format(total)}</span> butir soal per rumpun
      </p>

      {total === 0 ? (
        <p className="mt-6 text-sm text-kertas-gelap-redup">Belum ada soal</p>
      ) : (
        <>
          <div
            role="img"
            aria-label={`Komposisi bank soal: ${summary}`}
            className="mt-6 flex h-3 w-full gap-0.5 overflow-hidden rounded-full"
          >
            {distribution
              .filter((item) => item.count > 0)
              .map((item) => (
                <div
                  key={item.category}
                  className={categoryMeta[item.category].swatch}
                  style={{ width: `${percentOf(item.count)}%` }}
                />
              ))}
          </div>

          <ul className="mt-5 divide-y divide-white/[0.06]">
            {distribution.map((item) => (
              <li
                key={item.category}
                className="flex items-center gap-3 py-2.5 text-sm first:pt-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className={`size-2 shrink-0 rounded-[2px] ${categoryMeta[item.category].swatch}`}
                />
                <span className="font-mono text-kertas-gelap-teks">{item.category}</span>
                <span className="min-w-0 flex-1 truncate text-kertas-gelap-teks-2">
                  {categoryMeta[item.category].name}
                </span>
                <span className="font-mono tabular-nums text-kertas-gelap-teks">
                  {numberFormat.format(item.count)}
                </span>
                <span className="w-12 text-right font-mono tabular-nums text-kertas-gelap-redup">
                  {Math.round(percentOf(item.count))}%
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
