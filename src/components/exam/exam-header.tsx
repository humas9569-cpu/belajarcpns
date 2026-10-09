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

  // Perkiraan durasi total 100 menit (6000 detik) untuk progress bar
  const totalSeconds = 6000;
  const progressPercent = Math.max(0, Math.min(100, (timeRemainingSeconds / totalSeconds) * 100));

  return (
    <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Identitas Ujian & Peserta */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-xl bg-teal-500/15 text-teal-400 border border-teal-500/30 flex items-center justify-center font-bold text-xs tracking-wider shrink-0 shadow-subtle">
            CAT
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-semibold truncate text-white tracking-tight">
              {packageTitle}
            </h1>
            <p className="text-xs text-slate-400 truncate flex items-center gap-1.5">
              <span>Peserta:</span>
              <span className="text-slate-200 font-medium">{userName}</span>
            </p>
          </div>
        </div>

        {/* Status Sinkronisasi Jawaban & Countdown Timer */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          {/* Status Autosave */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-slate-800/60 border border-slate-700/60">
            {saveStatus === "saving" && (
              <span className="flex items-center gap-1.5 text-slate-300">
                <RefreshCw className="h-3.5 w-3.5 animate-spin text-teal-400" />
                <span className="text-[11px] font-medium">Menyimpan...</span>
              </span>
            )}
            {saveStatus === "saved" && (
              <span className="flex items-center gap-1.5 text-teal-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span className="text-[11px] font-medium text-slate-200">Tersimpan</span>
              </span>
            )}
            {saveStatus === "error" && (
              <span className="flex items-center gap-1.5 text-rose-400">
                <CloudOff className="h-3.5 w-3.5" />
                <span className="text-[11px] font-medium">Koneksi Terganggu</span>
              </span>
            )}
            {saveStatus === "idle" && (
              <span className="flex items-center gap-1.5 text-slate-400">
                <Cloud className="h-3.5 w-3.5 text-slate-500" />
                <span className="text-[11px] font-medium">Sinkron</span>
              </span>
            )}
          </div>

          {/* Countdown Timer */}
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border font-mono font-bold text-sm sm:text-base font-tabular transition-all duration-250 ${
              isCritical
                ? "bg-rose-950/80 border-rose-500/60 text-rose-300 animate-pulse shadow-sm shadow-rose-900/50"
                : isUrgent
                ? "bg-amber-950/70 border-amber-500/50 text-amber-300 shadow-sm shadow-amber-900/50"
                : "bg-slate-800/90 border-slate-700 text-teal-300 shadow-subtle"
            }`}
            title="Sisa waktu pengerjaan ujian"
          >
            <Clock className="h-4 w-4 shrink-0 text-current" />
            <span className="tracking-wider">{formatTime(timeRemainingSeconds)}</span>
          </div>

          {/* Tombol Selesai Ujian */}
          <Button
            onClick={onOpenSubmitDialog}
            variant="outline"
            className="border-rose-500/30 text-rose-300 hover:bg-rose-950/60 hover:text-rose-100 hover:border-rose-500/60 text-xs sm:text-sm font-semibold h-10 px-3.5 sm:px-4 rounded-xl transition-all duration-250 cursor-pointer"
          >
            Selesaikan Ujian
          </Button>
        </div>
      </div>

      {/* Progress Bar Sisa Waktu (Halus di bagian bawah header) */}
      <div className="h-0.5 w-full bg-slate-800">
        <div
          className={`h-full transition-all duration-1000 ease-linear ${
            isCritical ? "bg-rose-500" : isUrgent ? "bg-amber-500" : "bg-teal-500"
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
}
