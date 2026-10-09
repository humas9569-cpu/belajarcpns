"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  BookOpen,
  Award,
  HelpCircle,
} from "lucide-react";
import { accordionVariants } from "@/lib/motion";
import { MathRenderer } from "@/components/common/math-renderer";

export interface ReviewOption {
  id: string;
  label: string;
  optionText: string;
  isCorrect?: boolean;
  scoreWeight?: number;
}

export interface ReviewQuestionItem {
  questionId: string;
  orderIndex: number;
  category: "TWK" | "TIU" | "TKP";
  topic: string;
  difficulty: string;
  questionText: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  explanation: string;
  reference?: string | null;
  userSelectedOptionId: string | null;
  isCorrect: boolean;
  correctOptionId: string | null;
  earnedScore: number;
  maxPossibleScore: number;
  options: ReviewOption[];
}

interface CollapsibleQuestionCardProps {
  item: ReviewQuestionItem;
  isOpen: boolean;
  onToggle: () => void;
}

export function CollapsibleQuestionCard({
  item,
  isOpen,
  onToggle,
}: CollapsibleQuestionCardProps) {
  const isUnanswered = !item.userSelectedOptionId;

  // Badge Status Ringkas
  const renderStatusBadge = () => {
    if (isUnanswered) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-2xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
          <HelpCircle className="h-3 w-3 text-slate-400" />
          Kosong (0 Poin)
        </span>
      );
    }

    if (item.category === "TKP") {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-2xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 font-tabular">
          <Award className="h-3 w-3 text-teal-600" />
          {item.earnedScore} / 5 Poin
        </span>
      );
    }

    if (item.isCorrect) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-2xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 font-tabular">
          <CheckCircle2 className="h-3 w-3 text-emerald-600" />
          Benar (+5)
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-2xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 font-tabular">
        <XCircle className="h-3 w-3 text-rose-600" />
        Salah (0)
      </span>
    );
  };

  const getCategoryClass = () => {
    switch (item.category) {
      case "TWK":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "TIU":
        return "bg-teal-50 text-teal-700 border-teal-200";
      case "TKP":
        return "bg-purple-50 text-purple-700 border-purple-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white shadow-subtle hover:shadow-card transition-shadow duration-250 overflow-hidden">
      {/* 1. Header Kartu (Selalu Terlihat - Berstatus Tertutup secara Default) */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3 select-none hover:bg-slate-50/70 transition-colors focus-ring"
        aria-expanded={isOpen}
      >
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="font-bold text-slate-900 text-sm sm:text-base font-tabular">
            Soal No. {item.orderIndex}
          </span>
          <span className={`px-2 py-0.5 rounded-md text-2xs font-bold uppercase tracking-wider border ${getCategoryClass()}`}>
            {item.category}
          </span>
          <span className="text-xs text-slate-400 hidden sm:inline">•</span>
          <span className="text-xs text-slate-600 hidden sm:inline font-medium">{item.topic}</span>
        </div>

        <div className="flex items-center gap-2.5">
          {renderStatusBadge()}
          <div
            className={`h-8 w-8 rounded-lg flex items-center justify-center border border-slate-200 bg-slate-50 text-slate-600 transition-transform duration-200 ${
              isOpen ? "rotate-180 bg-slate-100 text-slate-900" : ""
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
      </button>

      {/* 2. Isi Pembahasan Animasi Motion (Hanya Tampil Bila Peserta Membuka Kartu Tersebut) */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            variants={accordionVariants}
            className="overflow-hidden border-t border-slate-100 bg-slate-50/40"
          >
            <div className="p-4 sm:p-6 space-y-5">
              {/* Gambar Soal (Jika Ada) */}
              {item.imageUrl && (
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-white p-3.5 max-w-lg mx-auto flex flex-col items-center shadow-subtle">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt || "Ilustrasi butir soal"}
                    className="max-h-64 w-auto object-contain rounded"
                  />
                  {item.imageAlt && (
                    <p className="text-xs text-slate-500 text-center mt-2 italic">
                      {item.imageAlt}
                    </p>
                  )}
                </div>
              )}

              {/* Teks Soal */}
              <div className="text-slate-900 text-sm sm:text-base leading-relaxed whitespace-pre-line font-medium bg-white p-4 rounded-xl border border-slate-200/80 shadow-subtle">
                <MathRenderer text={item.questionText} />
              </div>

              {/* Opsi-opsi Jawaban */}
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Pilihan Jawaban & Evaluasi:
                </p>
                {item.options.map((opt) => {
                  const isUserChoice = item.userSelectedOptionId === opt.id;
                  const isCorrectKey = item.correctOptionId === opt.id;

                  let cardStyle = "bg-white border-slate-200/90 text-slate-700 shadow-subtle";
                  let labelBadge = "bg-slate-100 text-slate-700 border-slate-200";

                  if (item.category === "TWK" || item.category === "TIU") {
                    if (isCorrectKey && isUserChoice) {
                      // Jawaban user benar
                      cardStyle = "bg-emerald-50/80 border-emerald-300 text-emerald-950 font-medium shadow-subtle";
                      labelBadge = "bg-emerald-600 text-white font-bold border-transparent";
                    } else if (isCorrectKey) {
                      // Kunci benar (user memilih opsi lain atau kosong)
                      cardStyle = "bg-emerald-50/50 border-emerald-300 text-emerald-950 font-medium shadow-subtle";
                      labelBadge = "bg-emerald-600 text-white font-bold border-transparent";
                    } else if (isUserChoice) {
                      // Jawaban user salah
                      cardStyle = "bg-rose-50/80 border-rose-300 text-rose-950 shadow-subtle";
                      labelBadge = "bg-rose-600 text-white font-bold border-transparent";
                    }
                  } else if (item.category === "TKP") {
                    // TKP: Opsi berbobot 1-5 poin
                    if (isUserChoice) {
                      cardStyle = "bg-teal-50/90 border-teal-300 text-teal-950 font-medium ring-1 ring-teal-400/40 shadow-subtle";
                      labelBadge = "bg-teal-600 text-white font-bold border-transparent";
                    }
                  }

                  return (
                    <div
                      key={opt.id}
                      className={`p-3.5 sm:p-4 rounded-xl border flex items-start justify-between gap-3 text-xs sm:text-sm transition-all ${cardStyle}`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`h-7 w-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 border ${labelBadge}`}
                        >
                          {opt.label}
                        </span>
                        {opt.optionText.startsWith("/") || opt.optionText.match(/\.(svg|png|jpg|webp)$/i) ? (
                          <div className="p-2 bg-slate-100/80 rounded-lg border border-slate-200 inline-flex items-center">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={opt.optionText}
                              alt={`Pilihan ${opt.label}`}
                              className="max-h-20 w-auto object-contain rounded"
                            />
                          </div>
                        ) : (
                          <span className="leading-relaxed self-center text-slate-800">
                            <MathRenderer text={opt.optionText} inline />
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0 pt-0.5">
                        {/* Badge Opsi Pilihan Pengguna */}
                        {isUserChoice && (
                          <span className="px-2 py-0.5 rounded-md text-2xs font-semibold bg-white border border-slate-300 text-slate-700 shadow-2xs">
                            Pilihan Anda
                          </span>
                        )}

                        {/* Kunci Jawaban TWK/TIU */}
                        {(item.category === "TWK" || item.category === "TIU") && isCorrectKey && (
                          <span className="px-2 py-0.5 rounded-md text-2xs font-bold bg-emerald-600 text-white shadow-2xs">
                            Kunci Benar (+5)
                          </span>
                        )}

                        {/* Bobot Poin TKP (1 - 5) */}
                        {item.category === "TKP" && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-2xs font-bold font-tabular border ${
                              opt.scoreWeight === 5
                                ? "bg-teal-600 text-white border-teal-700 shadow-2xs"
                                : "bg-slate-100 text-slate-700 border-slate-200"
                            }`}
                          >
                            Bobot: {opt.scoreWeight} Poin
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Kotak Pembahasan Mendalam */}
              <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 sm:p-5 space-y-2.5 shadow-subtle">
                <div className="flex items-center gap-2 text-teal-900 font-bold text-xs sm:text-sm">
                  <BookOpen className="h-4 w-4 text-teal-700" />
                  <span>Pembahasan Lengkap & Kunci Jawaban:</span>
                </div>
                <div className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line font-medium">
                  <MathRenderer text={item.explanation} />
                </div>
                {item.reference && (
                  <div className="pt-2 border-t border-teal-200/60 text-xs text-slate-600">
                    <span className="font-semibold text-slate-700">Rujukan / Dasar Hukum:</span> {item.reference}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
