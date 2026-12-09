interface StatCardsProps {
  totalCompleted: number;
  highestScore: number;
  latestScore: number;
  isLatestPassed: boolean;
  averageScore: number;
}

export function StatCards({
  totalCompleted,
  highestScore,
  latestScore,
  isLatestPassed,
  averageScore,
}: StatCardsProps) {
  const numberClass = "font-mono tabular-nums text-3xl font-medium text-kertas-tinta";
  const unitClass = "ml-1.5 text-sm font-normal text-kertas-redup";

  return (
    <section
      aria-label="Statistik latihan"
      className="rounded-2xl border border-kertas-tinta/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
    >
      <dl className="grid grid-cols-2 lg:grid-cols-4">
        <div className="border-b border-r border-kertas-tinta/10 p-5 lg:border-b-0">
          <dt className="text-xs text-kertas-redup">Ujian selesai</dt>
          <dd className="mt-2">
            <span className={numberClass}>{totalCompleted}</span>
            <span className={unitClass}>sesi</span>
          </dd>
        </div>

        <div className="border-b border-kertas-tinta/10 p-5 lg:border-b-0 lg:border-r">
          <dt className="text-xs text-kertas-redup">Skor tertinggi</dt>
          <dd className="mt-2">
            <span className={numberClass}>{highestScore}</span>
            <span className={unitClass}>dari 550</span>
          </dd>
        </div>

        <div className="border-r border-kertas-tinta/10 p-5">
          <dt className="text-xs text-kertas-redup">Skor terakhir</dt>
          <dd className="mt-2">
            <span className={numberClass}>{latestScore}</span>
            <span className={unitClass}>dari 550</span>
            <p className={`mt-1 text-xs ${isLatestPassed ? "text-[#1f5a40]" : "text-[#9b2c18]"}`}>
              {isLatestPassed ? "Lulus ambang batas" : "Belum lulus ambang batas"}
            </p>
          </dd>
        </div>

        <div className="p-5">
          <dt className="text-xs text-kertas-redup">Rata-rata skor</dt>
          <dd className="mt-2">
            <span className={numberClass}>{Math.round(averageScore)}</span>
            <span className={unitClass}>dari 550</span>
          </dd>
        </div>
      </dl>
    </section>
  );
}
