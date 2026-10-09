"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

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

function CustomScoreTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  const dataPoint = payload[0].payload;
  const isPassed = dataPoint.twk >= 65 && dataPoint.tiu >= 80 && dataPoint.tkp >= 166;

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-900/95 p-3.5 shadow-xl backdrop-blur-md text-white text-xs space-y-2 min-w-[190px]">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <span className="font-semibold text-slate-200">{label}</span>
        <span
          className={`px-2 py-0.5 rounded-full font-bold text-2xs uppercase tracking-wider ${
            isPassed ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
          }`}
        >
          {isPassed ? "Lulus PG" : "Belum Lulus"}
        </span>
      </div>

      <div className="space-y-1.5 pt-0.5">
        <div className="flex items-center justify-between text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
            <span>TWK</span>
          </span>
          <span className="font-mono font-semibold text-white">
            {dataPoint.twk}{" "}
            <span className="text-2xs text-slate-400 font-normal">
              ({dataPoint.twk >= 65 ? "✓" : "✗"})
            </span>
          </span>
        </div>

        <div className="flex items-center justify-between text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-teal-400" />
            <span>TIU</span>
          </span>
          <span className="font-mono font-semibold text-white">
            {dataPoint.tiu}{" "}
            <span className="text-2xs text-slate-400 font-normal">
              ({dataPoint.tiu >= 80 ? "✓" : "✗"})
            </span>
          </span>
        </div>

        <div className="flex items-center justify-between text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-purple-400" />
            <span>TKP</span>
          </span>
          <span className="font-mono font-semibold text-white">
            {dataPoint.tkp}{" "}
            <span className="text-2xs text-slate-400 font-normal">
              ({dataPoint.tkp >= 166 ? "✓" : "✗"})
            </span>
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-semibold">
        <span className="text-slate-400">Total Skor</span>
        <span className="font-mono text-sm text-teal-300">{dataPoint.total} / 550</span>
      </div>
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
      <Card className="border border-slate-200/90 rounded-2xl shadow-subtle bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-bold text-slate-900">Tren Capaian Skor SKD</CardTitle>
          <CardDescription className="text-xs text-slate-500">Memuat visualisasi grafik performa...</CardDescription>
        </CardHeader>
        <CardContent className="h-72 flex items-center justify-center text-slate-400 text-sm">
          Memuat diagram...
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card className="border border-slate-200/90 rounded-2xl shadow-subtle bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-bold text-slate-900">Tren Capaian Skor SKD</CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Perkembangan nilai per kategori (TWK, TIU, TKP) terhadap garis passing grade
          </CardDescription>
        </CardHeader>
        <CardContent className="h-72 flex flex-col items-center justify-center text-center p-6 space-y-2">
          <div className="h-12 w-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100 shadow-subtle">
            <TrendingUp className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-slate-800">Belum Ada Riwayat Ujian</p>
          <p className="text-xs text-slate-500 max-w-sm">
            Selesaikan setidaknya satu paket simulasi ujian SKD untuk melihat grafik perkembangan kompetensi Anda.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-slate-200/90 rounded-2xl shadow-subtle hover:shadow-card transition-shadow duration-250 bg-white">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="text-base font-bold text-slate-900">
            Tren Capaian Skor SKD
          </CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Perkembangan nilai per kategori (TWK, TIU, TKP) terhadap batas passing grade resmi
          </CardDescription>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-2xs text-slate-500">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-indigo-500" /> TWK (PG 65)
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-teal-600" /> TIU (PG 80)
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-purple-500" /> TKP (PG 166)
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 12, right: 18, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis
                dataKey="label"
                stroke="#64748B"
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: "#E2E8F0" }}
              />
              <YAxis
                stroke="#64748B"
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: "#E2E8F0" }}
                domain={[0, 225]}
              />
              <Tooltip content={<CustomScoreTooltip />} />
              <Legend
                verticalAlign="top"
                height={32}
                iconType="circle"
                wrapperStyle={{ fontSize: "12px", paddingTop: "-8px" }}
              />

              {/* Garis Referensi Passing Grade */}
              <ReferenceLine
                y={65}
                stroke="#6366F1"
                strokeDasharray="4 4"
                strokeOpacity={0.6}
              />
              <ReferenceLine
                y={80}
                stroke="#0D9488"
                strokeDasharray="4 4"
                strokeOpacity={0.6}
              />
              <ReferenceLine
                y={166}
                stroke="#A855F7"
                strokeDasharray="4 4"
                strokeOpacity={0.6}
              />

              <Line
                type="monotone"
                dataKey="twk"
                name="TWK"
                stroke="#6366F1"
                strokeWidth={2.5}
                dot={{ r: 4, strokeWidth: 1.5, stroke: "#FFFFFF", fill: "#6366F1" }}
                activeDot={{ r: 6, stroke: "#6366F1", strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="tiu"
                name="TIU"
                stroke="#0D9488"
                strokeWidth={2.5}
                dot={{ r: 4, strokeWidth: 1.5, stroke: "#FFFFFF", fill: "#0D9488" }}
                activeDot={{ r: 6, stroke: "#0D9488", strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="tkp"
                name="TKP"
                stroke="#A855F7"
                strokeWidth={2.5}
                dot={{ r: 4, strokeWidth: 1.5, stroke: "#FFFFFF", fill: "#A855F7" }}
                activeDot={{ r: 6, stroke: "#A855F7", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
