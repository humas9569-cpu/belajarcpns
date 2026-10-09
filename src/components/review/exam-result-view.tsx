"use client";

import * as React from "react";
import Link from "next/link";
import {
  CollapsibleQuestionCard,
  ReviewQuestionItem,
} from "@/components/review/collapsible-question-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CheckCircle2,
  XCircle,
  Award,
  ChevronDown,
  ChevronUp,
  Filter,
  ArrowLeft,
  RotateCcw,
  BookOpen,
} from "lucide-react";

interface ExamScoreData {
  twkScore: number;
  tiuScore: number;
  tkpScore: number;
  totalScore: number;
  isPassed: boolean;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
}

interface ExamResultViewProps {
  packageTitle: string;
  packageId: string;
  startedAt: string;
  completedAt: string;
  durationMinutes: number;
  twkPassingGrade: number;
  tiuPassingGrade: number;
  tkpPassingGrade: number;
  score: ExamScoreData;
  reviewItems: ReviewQuestionItem[];
}

export function ExamResultView({
  packageTitle,
  packageId,
  startedAt,
  completedAt,
  durationMinutes,
  twkPassingGrade,
  tiuPassingGrade,
  tkpPassingGrade,
  score,
  reviewItems,
}: ExamResultViewProps) {
  // HARD CONSTRAINT AGENT: Status awal wajib TERTUTUP (KOSONG / Set())
  const [openIds, setOpenIds] = React.useState<Set<string>>(() => new Set());

  // Filter Status dan Kategori
  const [statusFilter, setStatusFilter] = React.useState<"ALL" | "CORRECT" | "INCORRECT" | "UNANSWERED">("ALL");
  const [categoryFilter, setCategoryFilter] = React.useState<"ALL" | "TWK" | "TIU" | "TKP">("ALL");

  // Toggle satu kartu
  const toggleCard = (questionId: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  };

  // Aksi Masal: Buka Semua / Tutup Semua
  const handleExpandAll = () => {
    const all = new Set(filteredItems.map((item) => item.questionId));
    setOpenIds(all);
  };

  const handleCollapseAll = () => {
    setOpenIds(new Set());
  };

  // Filter butir soal
  const filteredItems = reviewItems.filter((item) => {
    // 1. Filter Kategori
    if (categoryFilter !== "ALL" && item.category !== categoryFilter) {
      return false;
    }

    // 2. Filter Status Jawaban
    const isUnanswered = !item.userSelectedOptionId;
    if (statusFilter === "UNANSWERED" && !isUnanswered) return false;
    if (statusFilter === "CORRECT") {
      if (isUnanswered || !item.isCorrect) return false;
    }
    if (statusFilter === "INCORRECT") {
      if (isUnanswered || item.isCorrect) return false;
    }

    return true;
  });

  const isTwkPassed = score.twkScore >= twkPassingGrade;
  const isTiuPassed = score.tiuScore >= tiuPassingGrade;
  const isTkpPassed = score.tkpScore >= tkpPassingGrade;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* 1. Baris Navigasi Atas */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 -ml-2 mb-1">
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Kembali ke Dashboard
            </Button>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Hasil Evaluasi Ujian SKD
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {packageTitle} • Diselesaikan pada{" "}
            {new Date(completedAt).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}{" "}
            WIB
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href={`/dashboard/ujian/${packageId}`}>
            <Button variant="outline" size="sm" className="border-slate-300 text-slate-700">
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
              Ujian Ulang
            </Button>
          </Link>
        </div>
      </div>

      {/* 2. Banner Status Kelulusan Passing Grade */}
      <div
        className={`rounded-xl border p-5 sm:p-6 shadow-xs ${
          score.isPassed
            ? "bg-emerald-50/70 border-emerald-300 text-emerald-950"
            : "bg-amber-50/70 border-amber-300 text-amber-950"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            {score.isPassed ? (
              <CheckCircle2 className="h-7 w-7 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="h-7 w-7 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-bold tracking-tight">
                  {score.isPassed
                    ? "SELAMAT! ANDA MEMENUHI AMBANG BATAS SKD"
                    : "BELUM MEMENUHI AMBANG BATAS SKD"}
                </span>
                <Badge
                  className={`text-xs ${
                    score.isPassed
                      ? "bg-emerald-600 text-white"
                      : "bg-amber-600 text-white"
                  }`}
                >
                  {score.isPassed ? "LULUS" : "TIDAK LULUS"}
                </Badge>
              </div>
              <p className="text-xs sm:text-sm mt-1 opacity-90">
                {score.isPassed
                  ? "Seluruh komponen nilai TWK, TIU, dan TKP Anda berhasil melampaui ambang batas resmi BKN."
                  : "Salah satu atau lebih komponen nilai belum mencapai ambang batas minimal yang ditentukan."}
              </p>
            </div>
          </div>

          <div className="text-right sm:border-l sm:border-slate-300 sm:pl-6 shrink-0">
            <span className="block text-xs uppercase tracking-wider text-slate-600 font-semibold">
              Skor Kumulatif
            </span>
            <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              {score.totalScore}
            </span>
            <span className="text-xs text-slate-500 block">Maksimal 550 Poin</span>
          </div>
        </div>
      </div>

      {/* 3. Kartu Skor Komponen (TWK, TIU, TKP) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* TWK */}
        <Card className="border-slate-200 shadow-xs bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-600 flex items-center justify-between">
              <span>Tes Wawasan Kebangsaan</span>
              <Badge
                variant="outline"
                className={`text-[11px] ${
                  isTwkPassed
                    ? "border-emerald-300 text-emerald-700 bg-emerald-50"
                    : "border-rose-300 text-rose-700 bg-rose-50"
                }`}
              >
                PG: {twkPassingGrade}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-slate-900">{score.twkScore}</span>
              <span
                className={`text-xs font-semibold ${
                  isTwkPassed ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {isTwkPassed ? "Memenuhi PG" : "Di Bawah PG"}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* TIU */}
        <Card className="border-slate-200 shadow-xs bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-600 flex items-center justify-between">
              <span>Tes Inteligensia Umum</span>
              <Badge
                variant="outline"
                className={`text-[11px] ${
                  isTiuPassed
                    ? "border-emerald-300 text-emerald-700 bg-emerald-50"
                    : "border-rose-300 text-rose-700 bg-rose-50"
                }`}
              >
                PG: {tiuPassingGrade}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-slate-900">{score.tiuScore}</span>
              <span
                className={`text-xs font-semibold ${
                  isTiuPassed ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {isTiuPassed ? "Memenuhi PG" : "Di Bawah PG"}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* TKP */}
        <Card className="border-slate-200 shadow-xs bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-600 flex items-center justify-between">
              <span>Tes Karakteristik Pribadi</span>
              <Badge
                variant="outline"
                className={`text-[11px] ${
                  isTkpPassed
                    ? "border-emerald-300 text-emerald-700 bg-emerald-50"
                    : "border-rose-300 text-rose-700 bg-rose-50"
                }`}
              >
                PG: {tkpPassingGrade}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-slate-900">{score.tkpScore}</span>
              <span
                className={`text-xs font-semibold ${
                  isTkpPassed ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {isTkpPassed ? "Memenuhi PG" : "Di Bawah PG"}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4. Bagian Collapsible Answer Review */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-teal-600" />
              Peninjauan & Pembahasan Butir Soal
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Seluruh kartu berstatus tertutup secara default. Klik kartu untuk melihat pembahasan mendalam.
            </p>
          </div>

          {/* Tombol Aksi Masal: Buka Semua / Tutup Semua */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExpandAll}
              className="text-xs border-slate-300 text-slate-700 h-8"
            >
              <ChevronDown className="mr-1 h-3.5 w-3.5" />
              Buka Semua
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCollapseAll}
              className="text-xs border-slate-300 text-slate-700 h-8"
            >
              <ChevronUp className="mr-1 h-3.5 w-3.5" />
              Tutup Semua
            </Button>
          </div>
        </div>

        {/* Kontrol Filter Peninjauan */}
        <div className="bg-white p-3 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Filter Status Jawaban */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-500 font-medium mr-1 flex items-center gap-1">
              <Filter className="h-3 w-3" />
              Status:
            </span>
            {(
              [
                { id: "ALL", label: "Semua" },
                { id: "CORRECT", label: `Benar (${score.correctCount})` },
                { id: "INCORRECT", label: `Salah (${score.incorrectCount})` },
                { id: "UNANSWERED", label: `Kosong (${score.unansweredCount})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  statusFilter === f.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Filter Rumpun Materi */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-medium mr-1">Rumpun:</span>
            {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat === "ALL" ? "Semua" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Daftar Kartu Soal Pembahasan (Tertutup Default) */}
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-xl border border-slate-200 text-slate-500 text-xs sm:text-sm">
            Tidak ada butir soal yang sesuai dengan kriteria filter yang dipilih.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredItems.map((item) => (
              <CollapsibleQuestionCard
                key={item.questionId}
                item={item}
                isOpen={openIds.has(item.questionId)}
                onToggle={() => toggleCard(item.questionId)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
