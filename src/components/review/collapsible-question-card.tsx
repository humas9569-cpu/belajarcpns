"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  AlertCircle,
  BookOpen,
  Award,
} from "lucide-react";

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
        <Badge variant="outline" className="border-slate-300 text-slate-500 bg-slate-50 text-xs">
          Tidak Dijawab (0 Poin)
        </Badge>
      );
    }

    if (item.category === "TKP") {
      return (
        <Badge className="bg-teal-50 text-teal-700 border border-teal-200 text-xs font-semibold">
          <Award className="mr-1 h-3 w-3" />
          {item.earnedScore} / 5 Poin
        </Badge>
      );
    }

    if (item.isCorrect) {
      return (
        <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
          <CheckCircle2 className="mr-1 h-3 w-3 text-emerald-600" />
          Benar (+5)
        </Badge>
      );
    }

    return (
      <Badge className="bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold">
        <XCircle className="mr-1 h-3 w-3 text-rose-600" />
        Salah (0)
      </Badge>
    );
  };

  const getCategoryClass = () => {
    switch (item.category) {
      case "TWK":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "TIU":
        return "bg-cyan-50 text-cyan-700 border-cyan-200";
      case "TKP":
        return "bg-teal-50 text-teal-700 border-teal-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden transition-all">
      {/* 1. Header Kartu (Selalu Terlihat - Berstatus Tertutup secara Default) */}
      <div
        onClick={onToggle}
        className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer select-none hover:bg-slate-50/80 transition-colors"
      >
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="font-bold text-slate-900 text-sm sm:text-base">
            No. {item.orderIndex}
          </span>
          <Badge variant="outline" className={`text-xs font-medium ${getCategoryClass()}`}>
            {item.category}
          </Badge>
          <span className="text-xs text-slate-500 hidden sm:inline">•</span>
          <span className="text-xs text-slate-500 hidden sm:inline">{item.topic}</span>
        </div>

        <div className="flex items-center gap-3">
          {renderStatusBadge()}
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-2 text-slate-500 hover:text-slate-900"
            aria-label={isOpen ? "Tutup pembahasan" : "Buka pembahasan"}
          >
            {isOpen ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* 2. Isi Pembahasan (Hanya Tampil Bila Peserta Membuka Kartu Tersebut) */}
      {isOpen && (
        <div className="border-t border-slate-100 p-4 sm:p-6 bg-slate-50/50 space-y-5 animate-in fade-in-50 duration-200">
          {/* Gambar Soal (Jika Ada) */}
          {item.imageUrl && (
            <div className="rounded-lg overflow-hidden border border-slate-200 bg-white p-3 max-w-lg mx-auto flex flex-col items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imageUrl}
                alt={item.imageAlt || "Ilustrasi soal"}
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
          <div className="text-slate-900 text-sm sm:text-base leading-relaxed whitespace-pre-line font-medium">
            {item.questionText}
          </div>

          {/* Opsi-opsi Jawaban */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Pilihan Jawaban & Evaluasi:
            </p>
            {item.options.map((opt) => {
              const isUserChoice = item.userSelectedOptionId === opt.id;
              const isCorrectKey = item.correctOptionId === opt.id;

              let cardStyle = "bg-white border-slate-200 text-slate-700";
              let labelBadge = "bg-slate-100 text-slate-700";

              if (item.category === "TWK" || item.category === "TIU") {
                if (isCorrectKey && isUserChoice) {
                  // Jawaban user benar
                  cardStyle = "bg-emerald-50/70 border-emerald-300 text-emerald-950 font-medium";
                  labelBadge = "bg-emerald-600 text-white font-bold";
                } else if (isCorrectKey) {
                  // Kunci benar (user memilih opsi lain atau kosong)
                  cardStyle = "bg-emerald-50/50 border-emerald-300 text-emerald-950 font-medium";
                  labelBadge = "bg-emerald-600 text-white font-bold";
                } else if (isUserChoice) {
                  // Jawaban user salah
                  cardStyle = "bg-rose-50/70 border-rose-300 text-rose-950";
                  labelBadge = "bg-rose-600 text-white font-bold";
                }
              } else if (item.category === "TKP") {
                // TKP: Opsi berbobot 1-5 poin
                if (isUserChoice) {
                  cardStyle = "bg-teal-50/80 border-teal-300 text-teal-950 font-medium ring-1 ring-teal-400/40";
                  labelBadge = "bg-teal-600 text-white font-bold";
                }
              }

              return (
                <div
                  key={opt.id}
                  className={`p-3 sm:p-3.5 rounded-lg border flex items-start justify-between gap-3 text-xs sm:text-sm ${cardStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`h-6 w-6 rounded-md flex items-center justify-center font-bold text-xs shrink-0 ${labelBadge}`}
                    >
                      {opt.label}
                    </span>
                    <span className="leading-relaxed self-center">{opt.optionText}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {/* Badge Opsi Pilihan Pengguna */}
                    {isUserChoice && (
                      <Badge
                        variant="outline"
                        className="text-[10px] sm:text-xs font-semibold bg-white border-slate-300 text-slate-800"
                      >
                        Pilihan Anda
                      </Badge>
                    )}

                    {/* Kunci Jawaban TWK/TIU */}
                    {(item.category === "TWK" || item.category === "TIU") && isCorrectKey && (
                      <Badge className="bg-emerald-600 text-white text-[10px] sm:text-xs font-semibold">
                        Kunci Jawaban (+5)
                      </Badge>
                    )}

                    {/* Bobot Poin TKP (1 - 5) */}
                    {item.category === "TKP" && (
                      <Badge
                        className={`text-[10px] sm:text-xs font-semibold ${
                          opt.scoreWeight === 5
                            ? "bg-teal-600 text-white"
                            : "bg-slate-100 text-slate-700 border-slate-200"
                        }`}
                      >
                        Bobot: {opt.scoreWeight} Poin
                      </Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Kotak Pembahasan Mendalam */}
          <div className="rounded-lg border border-teal-200/80 bg-teal-50/40 p-4 space-y-2">
            <div className="flex items-center gap-2 text-teal-900 font-semibold text-xs sm:text-sm">
              <BookOpen className="h-4 w-4 text-teal-700" />
              <span>Pembahasan Lengkap:</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
              {item.explanation}
            </p>
            {item.reference && (
              <p className="text-xs text-slate-500 pt-1 border-t border-teal-200/50">
                <strong>Rujukan / Dasar Hukum:</strong> {item.reference}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
