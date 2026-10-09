"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Bookmark, CircleDot, Grid } from "lucide-react";

export interface QuestionSummaryItem {
  id: string;
  orderIndex: number;
  category: "TWK" | "TIU" | "TKP";
}

interface QuestionNavigatorProps {
  questions: QuestionSummaryItem[];
  currentIndex: number;
  answers: Record<string, { selectedOptionId: string | null; isFlaggedReview: boolean }>;
  onSelectIndex: (index: number) => void;
}

export function QuestionNavigator({
  questions,
  currentIndex,
  answers,
  onSelectIndex,
}: QuestionNavigatorProps) {
  const [filterCategory, setFilterCategory] = React.useState<"ALL" | "TWK" | "TIU" | "TKP">("ALL");

  // Hitung jumlah status
  let answeredCount = 0;
  let flaggedCount = 0;
  let unansweredCount = 0;

  questions.forEach((q) => {
    const ans = answers[q.id];
    if (ans?.isFlaggedReview) {
      flaggedCount++;
    } else if (ans?.selectedOptionId) {
      answeredCount++;
    } else {
      unansweredCount++;
    }
  });

  const filteredQuestions = questions.filter((q) => {
    if (filterCategory === "ALL") return true;
    return q.category === filterCategory;
  });

  return (
    <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 sm:p-5 flex flex-col gap-4 shadow-card h-full">
      {/* Header Navigator */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-700/70">
        <h2 className="text-sm font-bold text-white flex items-center gap-2 tracking-tight">
          <Grid className="h-4 w-4 text-teal-400" />
          Nomor Soal
        </h2>
        <span className="text-xs text-slate-300 font-mono font-medium px-2 py-0.5 rounded-md bg-slate-700/60 font-tabular">
          {answeredCount + flaggedCount}/{questions.length} Selesai
        </span>
      </div>

      {/* Ringkasan Indikator Status */}
      <div className="grid grid-cols-3 gap-2 text-[11px]">
        <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-2.5 text-center flex flex-col items-center justify-center transition-colors">
          <span className="font-bold text-emerald-400 text-sm font-tabular">{answeredCount}</span>
          <span className="text-emerald-300/90 font-medium mt-0.5 text-[11px]">Dijawab</span>
        </div>
        <div className="bg-amber-950/40 border border-amber-500/30 rounded-xl p-2.5 text-center flex flex-col items-center justify-center transition-colors">
          <span className="font-bold text-amber-400 text-sm font-tabular">{flaggedCount}</span>
          <span className="text-amber-300/90 font-medium mt-0.5 text-[11px]">Ragu-ragu</span>
        </div>
        <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-2.5 text-center flex flex-col items-center justify-center transition-colors">
          <span className="font-bold text-slate-300 text-sm font-tabular">{unansweredCount}</span>
          <span className="text-slate-400 font-medium mt-0.5 text-[11px]">Kosong</span>
        </div>
      </div>

      {/* Filter Kategori Soal (Segmented Tab Bar) */}
      <div className="flex items-center gap-1 p-1 bg-slate-900/80 rounded-xl border border-slate-700/70 text-xs">
        {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCategory(cat)}
            className={`flex-1 py-1.5 rounded-lg text-center font-semibold transition-all duration-200 cursor-pointer ${
              filterCategory === cat
                ? "bg-slate-700 text-teal-300 shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {cat === "ALL" ? "Semua" : cat}
          </button>
        ))}
      </div>

      {/* Matriks Grid Nomor Soal */}
      <div className="flex-1 overflow-y-auto max-h-[50vh] sm:max-h-[55vh] pr-1 scrollbar-thin scrollbar-thumb-slate-700">
        <div className="grid grid-cols-5 gap-2 sm:gap-2.5">
          {filteredQuestions.map((q) => {
            const actualIndex = questions.findIndex((item) => item.id === q.id);
            const isCurrent = actualIndex === currentIndex;
            const ans = answers[q.id];
            const isFlagged = ans?.isFlaggedReview;
            const isAnswered = !!ans?.selectedOptionId;

            let stateStyle = "bg-slate-700/60 text-slate-300 border-slate-600/70 hover:bg-slate-700";

            if (isFlagged) {
              stateStyle = "bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-xs";
            } else if (isAnswered) {
              stateStyle = "bg-teal-600 text-white font-bold border-teal-500 shadow-xs";
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onSelectIndex(actualIndex)}
                className={`h-10 rounded-xl border text-xs flex items-center justify-center font-medium transition-all duration-150 relative cursor-pointer font-tabular focus-ring ${stateStyle} ${
                  isCurrent
                    ? "ring-2 ring-teal-400 ring-offset-2 ring-offset-slate-900 scale-105 z-10 shadow-sm"
                    : ""
                }`}
                title={`Soal No. ${actualIndex + 1} (${q.category})`}
              >
                <span>{actualIndex + 1}</span>
                {isFlagged && (
                  <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-300 ring-2 ring-slate-900" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
