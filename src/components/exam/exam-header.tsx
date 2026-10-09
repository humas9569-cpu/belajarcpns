"use client";

import * as React from "react";
import { Clock, CheckCircle2, AlertTriangle, Cloud, CloudOff, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ExamHeaderProps {
  packageTitle: string;
  userName: string;
  timeRemainingSeconds: number;
  saveStatus: "idle" | "saving" | "saved" | "error";
  onOpenSubmitDialog: () => void;
}

export function ExamHeader({
  packageTitle,
  userName,
  timeRemainingSeconds,
  saveStatus,
  onOpenSubmitDialog,
}: ExamHeaderProps) {
  // Format waktu JJ:MM:DD
  const formatTime = (seconds: number) => {
    if (seconds <= 0) return "00:00:00";
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const isUrgent = timeRemainingSeconds <= 600; // Kurang dari 10 menit
  const isCritical = timeRemainingSeconds <= 180; // Kurang dari 3 menit

  return (
    <header className="sticky top-0 z-30 bg-slate-900 border-b border-slate-800 text-slate-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Identitas Ujian & Peserta */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-9 w-9 rounded-lg bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center font-bold text-sm shrink-0">
            CAT
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-semibold truncate text-white">
              {packageTitle}
            </h1>
            <p className="text-xs text-slate-400 truncate">
              Peserta: <span className="text-slate-200 font-medium">{userName}</span>
            </p>
          </div>
        </div>

        {/* Status Sinkronisasi Jawaban & Countdown Timer */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Status Autosave */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400">
            {saveStatus === "saving" && (
              <span className="flex items-center gap-1 text-slate-300">
                <RefreshCw className="h-3.5 w-3.5 animate-spin text-teal-400" />
                Menyimpan...
              </span>
            )}
            {saveStatus === "saved" && (
              <span className="flex items-center gap-1 text-teal-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Tersimpan
              </span>
            )}
            {saveStatus === "error" && (
              <span className="flex items-center gap-1 text-rose-400">
                <CloudOff className="h-3.5 w-3.5" />
                Koneksi Terganggu
              </span>
            )}
            {saveStatus === "idle" && (
              <span className="flex items-center gap-1 text-slate-400">
                <Cloud className="h-3.5 w-3.5" />
                Siap
              </span>
            )}
          </div>

          {/* Countdown Timer */}
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono font-bold text-sm sm:text-base transition-colors ${
              isCritical
                ? "bg-rose-950/80 border-rose-500/60 text-rose-300 animate-pulse"
                : isUrgent
                ? "bg-amber-950/70 border-amber-500/50 text-amber-300"
                : "bg-slate-800/80 border-slate-700 text-teal-300"
            }`}
          >
            <Clock className="h-4 w-4 shrink-0" />
            <span>{formatTime(timeRemainingSeconds)}</span>
          </div>

          {/* Tombol Selesai Ujian */}
          <Button
            onClick={onOpenSubmitDialog}
            variant="outline"
            className="border-rose-500/40 text-rose-300 hover:bg-rose-950/60 hover:text-rose-200 text-xs sm:text-sm font-semibold h-9 px-3 sm:px-4"
          >
            Selesaikan Ujian
          </Button>
        </div>
      </div>
    </header>
  );
}
