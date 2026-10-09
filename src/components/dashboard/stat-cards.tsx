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
      <Card className="border border-slate-200/90 rounded-2xl shadow-subtle hover:shadow-card hover:border-slate-300 transition-all duration-250 bg-white">
        <CardContent className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Ujian Diselesaikan
            </p>
            <p className="text-2xl font-bold tracking-tight text-slate-900 font-tabular">
              {totalCompleted} <span className="text-xs font-normal text-slate-400">Sesi</span>
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 shadow-subtle">
            <Clock className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>

      {/* 2. Skor Tertinggi */}
      <Card className="border border-slate-200/90 rounded-2xl shadow-subtle hover:shadow-card hover:border-amber-300 transition-all duration-250 bg-white">
        <CardContent className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Skor Tertinggi
            </p>
            <p className="text-2xl font-bold tracking-tight text-slate-900 font-tabular">
              {highestScore} <span className="text-xs font-normal text-slate-400">/ 550</span>
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-100 shadow-subtle">
            <Award className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>

      {/* 3. Skor Terakhir */}
      <Card className="border border-slate-200/90 rounded-2xl shadow-subtle hover:shadow-card hover:border-teal-300 transition-all duration-250 bg-white">
        <CardContent className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Skor Terakhir
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-slate-900 font-tabular">
                {latestScore}
              </span>
              <span
                className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
                  isLatestPassed
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : "bg-rose-50 text-rose-800 border-rose-200"
                }`}
              >
                {isLatestPassed ? "Lulus PG" : "Belum Lulus"}
              </span>
            </div>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 border border-teal-100 shadow-subtle">
            <CheckCircle className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>

      {/* 4. Rata-rata Skor */}
      <Card className="border border-slate-200/90 rounded-2xl shadow-subtle hover:shadow-card hover:border-indigo-300 transition-all duration-250 bg-white">
        <CardContent className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Rata-rata Skor
            </p>
            <p className="text-2xl font-bold tracking-tight text-slate-900 font-tabular">
              {Math.round(averageScore)} <span className="text-xs font-normal text-slate-400">Poin</span>
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-subtle">
            <TrendingUp className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
