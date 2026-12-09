"use client";

import * as React from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";

export interface ScoreTrendDataPoint {
  label: string; // e.g. "Sesi 1"
  twk: number;
  tiu: number;
  tkp: number;
  total: number;
}

interface ScoreTrendChartProps {
  data: ScoreTrendDataPoint[];
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
    dataKey: string;
    payload: ScoreTrendDataPoint;
  }>;
  label?: string;
}

const RUMPUN = [
  { key: "twk", kode: "TWK", ambang: 65, warna: "#c2452d", kotak: "bg-kertas-twk" },
  { key: "tiu", kode: "TIU", ambang: 80, warna: "#235e9c", kotak: "bg-kertas-tiu" },
  { key: "tkp", kode: "TKP", ambang: 166, warna: "#2f7d5b", kotak: "bg-kertas-tkp" },
] as const;

const CARD_CLASS =
  "rounded-2xl border border-kertas-tinta/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]";

function CustomScoreTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  const dataPoint = payload[0].payload;

  return (
    <div className="min-w-[200px] space-y-2 rounded-lg border border-kertas-tinta/10 bg-white p-3 text-xs text-kertas-tinta shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <p className="border-b border-kertas-tinta/10 pb-2 font-medium">{label}</p>

      <ul className="space-y-1.5">
        {RUMPUN.map((r) => {
          const nilai = dataPoint[r.key];
          const lolos = nilai >= r.ambang;
          return (
            <li key={r.key} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2 text-kertas-tinta-2">
                <span aria-hidden="true" className={`size-2 rounded-[2px] ${r.kotak}`} />
                {r.kode}
              </span>
              <span className="flex items-baseline gap-2">
                <span className="font-mono font-medium tabular-nums">{nilai}</span>
                <span className={lolos ? "text-[#1f5a40]" : "text-[#9b2c18]"}>
                  {lolos ? "di atas ambang" : "di bawah ambang"}
                </span>
              </span>
            </li>
          );
        })}
      </ul>

      <p className="flex items-center justify-between border-t border-kertas-tinta/10 pt-2">
        <span className="text-kertas-redup">Total</span>
        <span className="font-mono font-medium tabular-nums">
          {dataPoint.total} dari 550
        </span>
      </p>
    </div>
  );
}

function ChartHeader({ withLegend }: { withLegend: boolean }) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
      <div>
        <h2 className="text-lg font-medium text-kertas-tinta">Tren skor per rumpun</h2>
        <p className="mt-1 text-sm text-kertas-redup">
          Garis putus-putus menandai ambang batas paket: TWK 65, TIU 80, TKP 166
        </p>
      </div>
      {withLegend && (
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-kertas-tinta-2">
          {RUMPUN.map((r) => (
            <li key={r.key} className="flex items-center gap-2">
              <span aria-hidden="true" className={`size-2 rounded-[2px] ${r.kotak}`} />
              <span>{r.kode}</span>
              <span className="font-mono tabular-nums text-kertas-redup">ambang {r.ambang}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ScoreTrendChart({ data }: ScoreTrendChartProps) {
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <section className={`${CARD_CLASS} p-5 sm:p-6`} aria-busy="true">
        <ChartHeader withLegend={false} />
        <div className="mt-6 flex h-80 items-center justify-center rounded-lg bg-kertas-sorot text-sm text-kertas-redup">
          Memuat grafik
        </div>
      </section>
    );
  }

  if (!data || data.length === 0) {
    return (
      <section className={`${CARD_CLASS} p-5 sm:p-6`}>
        <ChartHeader withLegend={false} />
        <div className="mt-6 flex h-80 flex-col items-center justify-center gap-2 text-center">
          <p className="text-sm font-medium text-kertas-tinta">Belum ada ujian yang selesai</p>
          <p className="max-w-sm text-sm text-kertas-redup">
            Selesaikan satu paket untuk melihat tren skor per rumpun.
          </p>
          <Link
            href="/dashboard/ujian"
            className="mt-1 rounded-sm text-sm text-kertas-tinta underline underline-offset-4 transition-colors duration-150 hover:text-kertas-tinta-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-tiu"
          >
            Pilih paket ujian
          </Link>
        </div>
      </section>
    );
  }

  const tickStyle = { fontSize: 11, fontFamily: "var(--font-mono, ui-monospace, monospace)", fill: "#7b7266" };

  return (
    <section className={`${CARD_CLASS} p-5 sm:p-6`}>
      <ChartHeader withLegend />
      <div className="mt-6 h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 12, right: 18, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="#ece9e3" vertical={false} />
            <XAxis
              dataKey="label"
              tick={tickStyle}
              tickLine={false}
              axisLine={{ stroke: "#ece9e3" }}
            />
            <YAxis
              tick={tickStyle}
              tickLine={false}
              axisLine={false}
              domain={[0, 225]}
            />
            <Tooltip content={<CustomScoreTooltip />} cursor={{ stroke: "#e3dac8" }} />

            {/* Garis ambang batas paket per rumpun */}
            {RUMPUN.map((r) => (
              <ReferenceLine
                key={`ambang-${r.key}`}
                y={r.ambang}
                stroke={r.warna}
                strokeDasharray="4 4"
                strokeOpacity={0.5}
              />
            ))}

            {RUMPUN.map((r) => (
              <Line
                key={r.key}
                type="monotone"
                dataKey={r.key}
                name={r.kode}
                stroke={r.warna}
                strokeWidth={2}
                dot={{ r: 3, strokeWidth: 0, fill: r.warna }}
                activeDot={{ r: 5, stroke: "#ffffff", strokeWidth: 1.5, fill: r.warna }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
