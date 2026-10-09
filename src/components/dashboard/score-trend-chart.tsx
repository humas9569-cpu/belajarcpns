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

export function ScoreTrendChart({ data }: ScoreTrendChartProps) {
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <Card className="border border-slate-200/90 shadow-2xs">
        <CardHeader>
          <CardTitle>Tren Capaian Skor SKD</CardTitle>
          <CardDescription>Memuat visualisasi grafik performa...</CardDescription>
        </CardHeader>
        <CardContent className="h-72 flex items-center justify-center text-slate-400 text-sm">
          Memuat diagram...
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-slate-200/90 shadow-2xs">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="text-lg font-bold text-slate-900">
            Tren Capaian Skor SKD
          </CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Perkembangan nilai per kategori (TWK, TIU, TKP) terhadap garis ambang batas
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 10, right: 20, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                dataKey="label"
                stroke="#64748B"
                fontSize={12}
                tickLine={false}
              />
              <YAxis
                stroke="#64748B"
                fontSize={12}
                tickLine={false}
                domain={[0, 225]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0F172A",
                  borderColor: "#334155",
                  borderRadius: "8px",
                  color: "#FFFFFF",
                  fontSize: "12px",
                }}
              />
              <Legend
                verticalAlign="top"
                height={36}
                wrapperStyle={{ fontSize: "12px" }}
              />

              {/* Garis Referensi Passing Grade */}
              <ReferenceLine
                y={65}
                stroke="#6366F1"
                strokeDasharray="4 4"
                label={{ value: "PG TWK (65)", fill: "#6366F1", fontSize: 10, position: "insideTopLeft" }}
              />
              <ReferenceLine
                y={80}
                stroke="#0D9488"
                strokeDasharray="4 4"
                label={{ value: "PG TIU (80)", fill: "#0D9488", fontSize: 10, position: "insideTopLeft" }}
              />
              <ReferenceLine
                y={166}
                stroke="#A855F7"
                strokeDasharray="4 4"
                label={{ value: "PG TKP (166)", fill: "#A855F7", fontSize: 10, position: "insideTopLeft" }}
              />

              <Line
                type="monotone"
                dataKey="twk"
                name="TWK"
                stroke="#6366F1"
                strokeWidth={2.5}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="tiu"
                name="TIU"
                stroke="#0D9488"
                strokeWidth={2.5}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="tkp"
                name="TKP"
                stroke="#A855F7"
                strokeWidth={2.5}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
