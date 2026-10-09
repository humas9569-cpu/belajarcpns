"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Flag, Bookmark } from "lucide-react";
import { MathRenderer } from "@/components/common/math-renderer";

export interface QuestionData {
  id: string;
  orderIndex: number;
  category: "TWK" | "TIU" | "TKP";
  topic: string;
  difficulty: string;
  questionText: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  options: {
    id: string;
    label: string;
    optionText: string;
  }[];
}

interface QuestionViewerProps {
  question: QuestionData;
  currentIndex: number;
  totalQuestions: number;
  selectedOptionId: string | null;
  isFlaggedReview: boolean;
  onSelectOption: (optionId: string) => void;
  onToggleFlagReview: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export function QuestionViewer({
  question,
  currentIndex,
  totalQuestions,
  selectedOptionId,
  isFlaggedReview,
  onSelectOption,
  onToggleFlagReview,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: QuestionViewerProps) {
  // Warna badge kategori
  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case "TWK":
        return "bg-indigo-500/10 text-indigo-400 border-indigo-500/30";
      case "TIU":
        return "bg-cyan-500/10 text-cyan-400 border-cyan-500/30";
      case "TKP":
        return "bg-teal-500/10 text-teal-400 border-teal-500/30";
      default:
        return "bg-slate-500/10 text-slate-400 border-slate-500/30";
    }
  };

  const getCategoryFullName = (category: string) => {
    switch (category) {
      case "TWK":
        return "Tes Wawasan Kebangsaan (TWK)";
      case "TIU":
        return "Tes Inteligensia Umum (TIU)";
      case "TKP":
        return "Tes Karakteristik Pribadi (TKP)";
      default:
        return category;
    }
  };

  return (
    <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-5 sm:p-7 flex flex-col justify-between shadow-lg h-full">
      <div className="space-y-6">
        {/* Info Header Soal */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-700/70">
          <div className="flex items-center gap-2">
            <span className="text-base sm:text-lg font-bold text-white tracking-tight">
              Soal No. {currentIndex + 1}
            </span>
            <span className="text-xs text-slate-400">/ {totalQuestions}</span>
          </div>

          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={`text-xs font-medium px-2.5 py-0.5 ${getCategoryBadgeClass(
                question.category
              )}`}
            >
              {getCategoryFullName(question.category)}
            </Badge>
            <span className="text-xs text-slate-400 hidden sm:inline">•</span>
            <span className="text-xs text-slate-300 hidden sm:inline bg-slate-700/50 px-2 py-0.5 rounded">
              {question.topic}
            </span>
          </div>
        </div>

        {/* Gambar Soal (Jika Tersedia) */}
        {question.imageUrl && (
          <div className="rounded-lg overflow-hidden border border-slate-700 bg-slate-900/60 p-2 sm:p-4 max-w-xl mx-auto flex flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={question.imageUrl}
              alt={question.imageAlt || "Ilustrasi soal"}
              className="max-h-72 w-auto object-contain rounded"
            />
            {question.imageAlt && (
              <p className="text-xs text-slate-400 text-center mt-2 italic">
                {question.imageAlt}
              </p>
            )}
          </div>
        )}

        {/* Teks Soal (Tipografi Ergonomis 17px, Leading 1.8 untuk kenyamanan membaca 100 menit) */}
        <div className="text-slate-100 text-[16px] sm:text-[17px] leading-[1.8] tracking-normal whitespace-pre-line font-normal select-text">
          <MathRenderer text={question.questionText} />
        </div>

        {/* Pilihan Jawaban (A, B, C, D, E) — Target Sentuh Luas & Transisi Fluida */}
        <div className="space-y-3 pt-2">
          {question.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectOption(option.id)}
                className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-200 flex items-start gap-3.5 cursor-pointer select-none group min-h-[52px] focus-ring ${
                  isSelected
                    ? "bg-teal-500/15 border-teal-400 shadow-card ring-1 ring-teal-400/50"
                    : "bg-slate-800/60 border-slate-700/80 hover:border-slate-500 hover:bg-slate-800"
                }`}
              >
                {/* Kotak Label A-E */}
                <span
                  className={`h-8 w-8 rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 transition-all duration-200 ${
                    isSelected
                      ? "bg-teal-500 text-slate-950 shadow-sm scale-105"
                      : "bg-slate-700/80 text-slate-300 group-hover:bg-slate-600 group-hover:text-white"
                  }`}
                >
                  {option.label}
                </span>

                {/* Teks Opsi Jawaban atau Gambar Figural */}
                {option.optionText.startsWith("/") || option.optionText.match(/\.(svg|png|jpg|webp)$/i) ? (
                  <div className="flex-1 bg-slate-900/80 border border-slate-700/70 rounded-lg p-3 flex items-center justify-start max-w-sm group-hover:border-slate-600 transition-colors">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={option.optionText}
                      alt={`Pilihan ${option.label}`}
                      className="max-h-24 w-auto object-contain rounded"
                    />
                  </div>
                ) : (
                  <span
                    className={`text-sm sm:text-[15px] leading-relaxed self-center flex-1 ${
                      isSelected
                        ? "text-teal-50 font-medium"
                        : "text-slate-200 group-hover:text-white"
                    }`}
                  >
                    <MathRenderer text={option.optionText} inline />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigasi Bawah, Tombol Ragu-ragu, & Petunjuk Aksesibilitas */}
      <div className="pt-6 mt-6 border-t border-slate-700/70 space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Tombol Sebelumnya */}
          <Button
            onClick={onPrev}
            disabled={!hasPrev}
            variant="outline"
            className="w-full sm:w-auto border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm h-11 px-5 rounded-xl cursor-pointer transition-all"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Sebelumnya
          </Button>

          {/* Tombol Ragu-ragu (Toggle Mark for Review) */}
          <Button
            onClick={onToggleFlagReview}
            variant="outline"
            className={`w-full sm:w-auto h-11 px-5 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
              isFlaggedReview
                ? "bg-amber-500/20 text-amber-300 border-amber-500/60 hover:bg-amber-500/30 shadow-sm"
                : "border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-300"
            }`}
          >
            <Bookmark
              className={`mr-2 h-4 w-4 ${
                isFlaggedReview ? "fill-amber-400 text-amber-400" : "text-slate-400"
              }`}
            />
            {isFlaggedReview ? "Ditandai Ragu-ragu" : "Tandai Ragu-ragu"}
          </Button>

          {/* Tombol Selanjutnya (Primary CTA) */}
          <Button
            onClick={onNext}
            disabled={!hasNext}
            className="w-full sm:w-auto bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs sm:text-sm h-11 px-6 rounded-xl shadow-subtle cursor-pointer transition-all"
          >
            Selanjutnya
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Petunjuk Pintasan Keyboard (Ramah Aksesibilitas) */}
        <p className="text-[11px] text-slate-400 text-center hidden sm:block select-none">
          Pintasan Cepat: <span className="font-mono text-slate-300">[A–E]</span> Pilih Opsi •{" "}
          <span className="font-mono text-slate-300">[R]</span> Ragu-ragu •{" "}
          <span className="font-mono text-slate-300">[← / →]</span> Soal Sebelumnya / Selanjutnya
        </p>
      </div>
    </div>
  );
}
