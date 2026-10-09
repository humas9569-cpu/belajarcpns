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
      <DialogContent className="sm:max-w-md bg-slate-900 border-slate-800 text-slate-100 rounded-2xl shadow-float p-6">
        <DialogHeader>
          <div className="flex items-center gap-3.5">
            <div
              className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 shadow-subtle ${
                isTimeoutAutoSubmit || hasIncomplete
                  ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                  : "bg-teal-500/15 text-teal-400 border border-teal-500/30"
              }`}
            >
              {isTimeoutAutoSubmit || hasIncomplete ? (
                <AlertTriangle className="h-5 w-5" />
              ) : (
                <CheckCircle2 className="h-5 w-5" />
              )}
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-white tracking-tight">
                {isTimeoutAutoSubmit ? "Waktu Ujian Telah Habis" : "Konfirmasi Selesaikan Ujian"}
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400 mt-1 leading-relaxed">
                {isTimeoutAutoSubmit
                  ? "Sistem memproses finalisasi lembar jawaban Anda secara otomatis."
                  : "Pastikan Anda telah memeriksa kembali seluruh butir soal sebelum menyerahkan ujian."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Ringkasan Lembar Jawaban */}
        <div className="space-y-3.5 py-3">
          <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-3 shadow-subtle">
              <span className="block font-bold text-lg text-emerald-400 font-tabular">{answeredCount}</span>
              <span className="text-slate-400 text-[11px] font-medium">Dijawab</span>
            </div>
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-3 shadow-subtle">
              <span className="block font-bold text-lg text-amber-400 font-tabular">{flaggedCount}</span>
              <span className="text-slate-400 text-[11px] font-medium">Ragu-ragu</span>
            </div>
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-3 shadow-subtle">
              <span className="block font-bold text-lg text-rose-400 font-tabular">{unansweredCount}</span>
              <span className="text-slate-400 text-[11px] font-medium">Belum Diisi</span>
            </div>
          </div>

          {hasIncomplete && !isTimeoutAutoSubmit && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-2.5 leading-relaxed">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" />
              <p>
                Masih terdapat <strong className="font-semibold text-amber-200">{unansweredCount}</strong> soal belum diisi dan{" "}
                <strong className="font-semibold text-amber-200">{flaggedCount}</strong> soal ragu-ragu. Butir soal yang belum dijawab akan dihitung 0 poin.
              </p>
            </div>
          )}

          <p className="text-xs text-slate-400 leading-relaxed">
            Setelah diserahkan, lembar ujian akan dikunci permanen dan sistem akan langsung menghitung skor resmi SKD Anda.
          </p>
        </div>

        <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 pt-2 border-t border-slate-800">
          {!isTimeoutAutoSubmit && (
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
              className="border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm h-11 px-5 rounded-xl cursor-pointer"
            >
              Lanjut Mengerjakan
            </Button>
          )}

          <Button
            type="button"
            onClick={onConfirmSubmit}
            disabled={isSubmitting}
            className={`w-full sm:w-auto text-xs sm:text-sm font-semibold h-11 px-6 rounded-xl shadow-subtle cursor-pointer ${
              hasIncomplete && !isTimeoutAutoSubmit
                ? "bg-amber-600 hover:bg-amber-500 text-white"
                : "bg-teal-600 hover:bg-teal-500 text-white"
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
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
