"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle2, Bookmark, HelpCircle, Loader2 } from "lucide-react";

interface ExamSubmitDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmSubmit: () => void;
  isSubmitting: boolean;
  totalQuestions: number;
  answeredCount: number;
  flaggedCount: number;
  unansweredCount: number;
  isTimeoutAutoSubmit?: boolean;
}

export function ExamSubmitDialog({
  isOpen,
  onClose,
  onConfirmSubmit,
  isSubmitting,
  totalQuestions,
  answeredCount,
  flaggedCount,
  unansweredCount,
  isTimeoutAutoSubmit = false,
}: ExamSubmitDialogProps) {
  const hasIncomplete = unansweredCount > 0 || flaggedCount > 0;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !isSubmitting && !open && onClose()}>
      <DialogContent className="sm:max-w-md bg-slate-900 border-slate-800 text-slate-100">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div
              className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                isTimeoutAutoSubmit || hasIncomplete
                  ? "bg-amber-500/20 text-amber-400"
                  : "bg-teal-500/20 text-teal-400"
              }`}
            >
              {isTimeoutAutoSubmit || hasIncomplete ? (
                <AlertTriangle className="h-5 w-5" />
              ) : (
                <CheckCircle2 className="h-5 w-5" />
              )}
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-white">
                {isTimeoutAutoSubmit ? "Waktu Ujian Telah Habis" : "Konfirmasi Selesaikan Ujian"}
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400 mt-1">
                {isTimeoutAutoSubmit
                  ? "Sistem memproses finalisasi lembar jawaban Anda secara otomatis."
                  : "Pastikan Anda telah memeriksa kembali seluruh butir soal sebelum menyerahkan ujian."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Ringkasan Lembar Jawaban */}
        <div className="space-y-3 py-3">
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-lg p-2.5">
              <span className="block font-bold text-base text-emerald-400">{answeredCount}</span>
              <span className="text-slate-400 text-[11px]">Dijawab</span>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-lg p-2.5">
              <span className="block font-bold text-base text-amber-400">{flaggedCount}</span>
              <span className="text-slate-400 text-[11px]">Ragu-ragu</span>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-lg p-2.5">
              <span className="block font-bold text-base text-rose-400">{unansweredCount}</span>
              <span className="text-slate-400 text-[11px]">Belum Diisi</span>
            </div>
          </div>

          {hasIncomplete && !isTimeoutAutoSubmit && (
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <p>
                Masih terdapat <strong>{unansweredCount}</strong> soal belum diisi dan{" "}
                <strong>{flaggedCount}</strong> soal ragu-ragu. Butir soal yang belum dijawab akan dihitung 0 poin.
              </p>
            </div>
          )}

          <p className="text-xs text-slate-400">
            Setelah diserahkan, lembar ujian akan dikunci permanen dan sistem akan langsung menghitung skor resmi SKD Anda.
          </p>
        </div>

        <DialogFooter className="gap-2 sm:gap-0 pt-2 border-t border-slate-800">
          {!isTimeoutAutoSubmit && (
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
              className="border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs"
            >
              Lanjut Mengerjakan
            </Button>
          )}

          <Button
            type="button"
            onClick={onConfirmSubmit}
            disabled={isSubmitting}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                Memproses Penilaian...
              </>
            ) : isTimeoutAutoSubmit ? (
              "Kirim Jawaban Otomatis"
            ) : (
              "Ya, Selesaikan Ujian"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
