"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Flag, Bookmark } from "lucide-react";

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

        {/* Teks Soal */}
        <div className="text-slate-100 text-sm sm:text-base leading-relaxed whitespace-pre-line font-normal select-text">
          {question.questionText}
        </div>

        {/* Pilihan Jawaban (A, B, C, D, E) */}
        <div className="space-y-3 pt-2">
          {question.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectOption(option.id)}
                className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer select-none group ${
                  isSelected
                    ? "bg-teal-500/15 border-teal-400/80 shadow-xs ring-1 ring-teal-400/50"
                    : "bg-slate-800/60 border-slate-700 hover:border-slate-500 hover:bg-slate-800"
                }`}
              >
                {/* Lingkaran / Kotak Label A-E */}
                <span
                  className={`h-7 w-7 sm:h-8 sm:w-8 rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 transition-colors ${
                    isSelected
                      ? "bg-teal-500 text-slate-950 shadow-sm"
                      : "bg-slate-700 text-slate-300 group-hover:bg-slate-600 group-hover:text-white"
                  }`}
                >
                  {option.label}
                </span>

                {/* Teks Opsi Jawaban */}
                <span
                  className={`text-xs sm:text-sm leading-relaxed self-center ${
                    isSelected
                      ? "text-teal-100 font-medium"
                      : "text-slate-200 group-hover:text-white"
                  }`}
                >
                  {option.optionText}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigasi Bawah & Tombol Ragu-ragu */}
      <div className="pt-6 mt-6 border-t border-slate-700/70 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Tombol Sebelumnya */}
        <Button
          onClick={onPrev}
          disabled={!hasPrev}
          variant="outline"
          className="w-full sm:w-auto border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm h-10 px-4"
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          Sebelumnya
        </Button>

        {/* Tombol Ragu-ragu (Toggle Mark for Review) */}
        <Button
          onClick={onToggleFlagReview}
          variant="outline"
          className={`w-full sm:w-auto h-10 px-4 text-xs sm:text-sm font-medium transition-all ${
            isFlaggedReview
              ? "bg-amber-500/20 text-amber-300 border-amber-500/60 hover:bg-amber-500/30"
              : "border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-300"
          }`}
        >
          <Bookmark
            className={`mr-1.5 h-4 w-4 ${
              isFlaggedReview ? "fill-amber-400 text-amber-400" : "text-slate-400"
            }`}
          />
          {isFlaggedReview ? "Ditandai Ragu-ragu" : "Tandai Ragu-ragu"}
        </Button>

        {/* Tombol Selanjutnya */}
        <Button
          onClick={onNext}
          disabled={!hasNext}
          className="w-full sm:w-auto bg-slate-700 hover:bg-slate-600 text-white text-xs sm:text-sm h-10 px-5"
        >
          Selanjutnya
          <ArrowRight className="ml-1.5 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
