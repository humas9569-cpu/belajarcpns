import { Award, CheckCircle, Clock, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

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
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* 1. Total Ujian Selesai */}
      <Card className="border border-slate-200/90 shadow-2xs">
        <CardContent className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Ujian Diselesaikan
            </p>
            <p className="text-2xl font-bold tracking-tight text-slate-900 font-mono">
              {totalCompleted} <span className="text-sm font-normal text-slate-500">Sesi</span>
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
            <Clock className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>

      {/* 2. Skor Tertinggi */}
      <Card className="border border-slate-200/90 shadow-2xs">
        <CardContent className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Skor Tertinggi
            </p>
            <p className="text-2xl font-bold tracking-tight text-slate-900 font-mono">
              {highestScore} <span className="text-xs font-normal text-slate-400">/ 550</span>
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Award className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>

      {/* 3. Skor Terakhir */}
      <Card className="border border-slate-200/90 shadow-2xs">
        <CardContent className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Skor Terakhir
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-slate-900 font-mono">
                {latestScore}
              </span>
              <span
                className={`text-2xs font-semibold px-2 py-0.5 rounded-sm ${
                  isLatestPassed
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {isLatestPassed ? "Lulus PG" : "Belum Lulus"}
              </span>
            </div>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <CheckCircle className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>

      {/* 4. Rata-rata Skor */}
      <Card className="border border-slate-200/90 shadow-2xs">
        <CardContent className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Rata-rata Skor
            </p>
            <p className="text-2xl font-bold tracking-tight text-slate-900 font-mono">
              {Math.round(averageScore)} <span className="text-xs font-normal text-slate-400">Poin</span>
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
            <TrendingUp className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
