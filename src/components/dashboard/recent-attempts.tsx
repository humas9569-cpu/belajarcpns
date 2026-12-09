import Link from "next/link";
import { formatDateId } from "@/lib/utils";

export interface RecentAttemptItem {
  id: string;
  packageTitle: string;
  completedAt: Date | string;
  twkScore: number;
  tiuScore: number;
  tkpScore: number;
  totalScore: number;
  isPassed: boolean;
}

interface RecentAttemptsProps {
  attempts: RecentAttemptItem[];
}

const CARD_CLASS =
  "rounded-2xl border border-kertas-tinta/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]";
const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-tiu";

export function RecentAttempts({ attempts }: RecentAttemptsProps) {
  if (attempts.length === 0) {
    return (
      <section className={`${CARD_CLASS} p-5 sm:p-6`}>
        <h2 className="text-lg font-medium text-kertas-tinta">Riwayat terakhir</h2>
        <div className="mt-6 space-y-2 text-center">
          <p className="text-sm font-medium text-kertas-tinta">Belum ada riwayat pengerjaan</p>
          <p className="mx-auto max-w-sm text-sm text-kertas-redup">
            Selesaikan satu paket untuk melihat skor dan pembahasannya di sini.
          </p>
          <Link
            href="/dashboard/ujian"
            className={`inline-block rounded-sm text-sm text-kertas-tinta underline underline-offset-4 transition-colors duration-150 hover:text-kertas-tinta-2 ${FOCUS_RING}`}
          >
            Pilih paket ujian
          </Link>
        </div>
      </section>
    );
  }

  const rumpunHeader = (kode: string, warna: string) => (
    <th scope="col" className="px-4 py-3 text-right font-normal">
      <span className="inline-flex items-center justify-end gap-1.5">
        <span aria-hidden="true" className={`size-2 rounded-[2px] ${warna}`} />
        {kode}
      </span>
    </th>
  );

  return (
    <section className={`${CARD_CLASS} overflow-hidden`}>
      <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
        <h2 className="text-lg font-medium text-kertas-tinta">Riwayat terakhir</h2>
        <Link
          href="/dashboard/riwayat"
          className={`rounded-sm text-sm text-kertas-redup underline-offset-4 transition-colors duration-150 hover:text-kertas-tinta hover:underline ${FOCUS_RING}`}
        >
          Lihat semua
        </Link>
      </div>

      {/* Layar sempit: daftar ringkas agar skor dan status tidak tersembunyi di balik geser tabel */}
      <ul className="divide-y divide-kertas-tinta/10 border-t border-kertas-tinta/10 md:hidden">
        {attempts.map((item) => (
          <li key={item.id}>
            <Link
              href={`/dashboard/hasil/${item.id}`}
              className={`block px-5 py-4 transition-colors duration-150 hover:bg-kertas-sorot ${FOCUS_RING}`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="truncate text-sm font-medium text-kertas-tinta">{item.packageTitle}</span>
                <span className="shrink-0 font-mono text-sm font-medium tabular-nums text-kertas-tinta">
                  {item.totalScore}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between gap-3 text-xs">
                <span className="text-kertas-redup">{formatDateId(item.completedAt)}</span>
                <span className={item.isPassed ? "text-[#1f5a40]" : "text-[#9b2c18]"}>
                  {item.isPassed ? "Lulus" : "Belum lulus"}
                </span>
              </div>
              <div className="mt-2 flex gap-4 font-mono text-xs tabular-nums text-kertas-tinta-2">
                {[
                  { kode: "TWK", nilai: item.twkScore, warna: "bg-kertas-twk" },
                  { kode: "TIU", nilai: item.tiuScore, warna: "bg-kertas-tiu" },
                  { kode: "TKP", nilai: item.tkpScore, warna: "bg-kertas-tkp" },
                ].map((r) => (
                  <span key={r.kode} className="inline-flex items-center gap-1.5">
                    <span aria-hidden="true" className={`size-2 rounded-[2px] ${r.warna}`} />
                    {r.kode} {r.nilai}
                  </span>
                ))}
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-y border-kertas-tinta/10 bg-kertas-sorot text-xs text-kertas-redup">
            <tr>
              <th scope="col" className="px-5 py-3 font-normal">Paket</th>
              <th scope="col" className="px-4 py-3 font-normal">Tanggal</th>
              {rumpunHeader("TWK", "bg-kertas-twk")}
              {rumpunHeader("TIU", "bg-kertas-tiu")}
              {rumpunHeader("TKP", "bg-kertas-tkp")}
              <th scope="col" className="px-4 py-3 text-right font-normal">Total</th>
              <th scope="col" className="px-4 py-3 font-normal">Status</th>
              <th scope="col" className="px-5 py-3 text-right font-normal">
                <span className="sr-only">Aksi</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-kertas-tinta/10 text-kertas-tinta-2">
            {attempts.map((item) => (
              <tr key={item.id} className="transition-colors duration-150 hover:bg-kertas-sorot">
                <td className="max-w-xs truncate px-5 py-3.5 font-medium text-kertas-tinta">
                  {item.packageTitle}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-kertas-redup">
                  {formatDateId(item.completedAt)}
                </td>
                <td className="px-4 py-3.5 text-right font-mono tabular-nums">{item.twkScore}</td>
                <td className="px-4 py-3.5 text-right font-mono tabular-nums">{item.tiuScore}</td>
                <td className="px-4 py-3.5 text-right font-mono tabular-nums">{item.tkpScore}</td>
                <td className="px-4 py-3.5 text-right font-mono font-medium tabular-nums text-kertas-tinta">
                  {item.totalScore}
                </td>
                <td
                  className={`whitespace-nowrap px-4 py-3.5 ${
                    item.isPassed ? "text-[#1f5a40]" : "text-[#9b2c18]"
                  }`}
                >
                  {item.isPassed ? "Lulus" : "Belum lulus"}
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 text-right">
                  <Link
                    href={`/dashboard/hasil/${item.id}`}
                    className={`inline-flex h-8 items-center rounded-lg border border-kertas-tinta/10 px-3 text-xs text-kertas-tinta transition-colors duration-150 hover:bg-kertas-sorot ${FOCUS_RING}`}
                  >
                    Pembahasan
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
