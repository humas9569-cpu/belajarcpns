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
  ChevronDown,
  ChevronUp,
  Filter,
  ArrowLeft,
  RotateCcw,
  BookOpen,
  Award,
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

function useCountUp(target: number, duration = 800): number {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(target);
      return;
    }

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(ease * target));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    const req = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(req);
  }, [target, duration]);

  return count;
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
  // Signature Tabular Count-Up Animation
  const animatedTotal = useCountUp(score.totalScore, 850);
  const animatedTwk = useCountUp(score.twkScore, 700);
  const animatedTiu = useCountUp(score.tiuScore, 750);
  const animatedTkp = useCountUp(score.tkpScore, 800);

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
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* 1. Baris Navigasi Atas */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 -ml-2 mb-1 rounded-xl">
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Kembali ke Dashboard
            </Button>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Hasil Evaluasi Ujian SKD
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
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
            <Button variant="outline" size="sm" className="border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50">
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
              Ujian Ulang
            </Button>
          </Link>
        </div>
      </div>

      {/* 2. Banner Status Kelulusan Passing Grade */}
      <div
        className={`rounded-2xl border p-6 sm:p-7 shadow-subtle ${
          score.isPassed
            ? "bg-emerald-50/70 border-emerald-300 text-emerald-950"
            : "bg-amber-50/70 border-amber-300 text-amber-950"
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 shadow-subtle border ${
              score.isPassed
                ? "bg-emerald-600 text-white border-emerald-500"
                : "bg-amber-500 text-white border-amber-400"
            }`}>
              {score.isPassed ? (
                <CheckCircle2 className="h-7 w-7" />
              ) : (
                <XCircle className="h-7 w-7" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-lg sm:text-xl font-bold tracking-tight">
                  {score.isPassed
                    ? "SELAMAT! ANDA MEMENUHI AMBANG BATAS SKD"
                    : "BELUM MEMENUHI AMBANG BATAS SKD"}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-2xs font-extrabold uppercase tracking-wider ${
                    score.isPassed
                      ? "bg-emerald-600 text-white"
                      : "bg-amber-600 text-white"
                  }`}
                >
                  {score.isPassed ? "LULUS PG" : "TIDAK LULUS"}
                </span>
              </div>
              <p className="text-xs sm:text-sm mt-1.5 opacity-90 leading-relaxed max-w-2xl">
                {score.isPassed
                  ? "Seluruh komponen nilai TWK, TIU, dan TKP Anda berhasil melampaui ambang batas resmi BKN. Pertahankan performa ini pada sesi simulasi berikutnya."
                  : "Salah satu atau lebih komponen nilai belum mencapai ambang batas minimal yang ditentukan oleh Keputusan MenPAN-RB. Pelajari pembahasan pada butir-butir yang belum optimal."}
              </p>
            </div>
          </div>

          <div className="md:border-l md:border-slate-300/80 md:pl-8 shrink-0 flex md:flex-col justify-between items-center md:items-end">
            <span className="text-xs uppercase tracking-wider text-slate-600 font-bold">
              Skor Kumulatif
            </span>
            <div className="text-right">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-tabular">
                {animatedTotal}
              </span>
              <span className="text-2xs text-slate-500 block">dari maksimal 550 poin</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Kartu Skor Komponen (TWK, TIU, TKP) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* TWK */}
        <Card className="border border-slate-200/90 rounded-2xl shadow-subtle hover:shadow-card transition-shadow duration-250 bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
              <span>Tes Wawasan Kebangsaan</span>
              <span
                className={`px-2 py-0.5 rounded-full text-2xs font-semibold ${
                  isTwkPassed
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                PG: {twkPassingGrade}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-slate-900 font-tabular">
                {animatedTwk}{" "}
                <span className="text-xs font-normal text-slate-400">/ 150</span>
              </span>
              <span
                className={`text-xs font-bold ${
                  isTwkPassed ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {isTwkPassed ? "Memenuhi PG" : "Di Bawah PG"}
              </span>
            </div>
            {/* Progress Bar Visual */}
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isTwkPassed ? "bg-indigo-600" : "bg-rose-500"
                }`}
                style={{ width: `${Math.min(100, (score.twkScore / 150) * 100)}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* TIU */}
        <Card className="border border-slate-200/90 rounded-2xl shadow-subtle hover:shadow-card transition-shadow duration-250 bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
              <span>Tes Inteligensia Umum</span>
              <span
                className={`px-2 py-0.5 rounded-full text-2xs font-semibold ${
                  isTiuPassed
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                PG: {tiuPassingGrade}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-slate-900 font-tabular">
                {animatedTiu}{" "}
                <span className="text-xs font-normal text-slate-400">/ 175</span>
              </span>
              <span
                className={`text-xs font-bold ${
                  isTiuPassed ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {isTiuPassed ? "Memenuhi PG" : "Di Bawah PG"}
              </span>
            </div>
            {/* Progress Bar Visual */}
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isTiuPassed ? "bg-teal-600" : "bg-rose-500"
                }`}
                style={{ width: `${Math.min(100, (score.tiuScore / 175) * 100)}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* TKP */}
        <Card className="border border-slate-200/90 rounded-2xl shadow-subtle hover:shadow-card transition-shadow duration-250 bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
              <span>Tes Karakteristik Pribadi</span>
              <span
                className={`px-2 py-0.5 rounded-full text-2xs font-semibold ${
                  isTkpPassed
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                PG: {tkpPassingGrade}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-slate-900 font-tabular">
                {animatedTkp}{" "}
                <span className="text-xs font-normal text-slate-400">/ 225</span>
              </span>
              <span
                className={`text-xs font-bold ${
                  isTkpPassed ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {isTkpPassed ? "Memenuhi PG" : "Di Bawah PG"}
              </span>
            </div>
            {/* Progress Bar Visual */}
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isTkpPassed ? "bg-purple-600" : "bg-rose-500"
                }`}
                style={{ width: `${Math.min(100, (score.tkpScore / 225) * 100)}%` }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4. Bagian Collapsible Answer Review */}
      <div className="space-y-5 pt-4 border-t border-slate-200">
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
              className="text-xs border-slate-200/90 text-slate-700 h-9 rounded-xl hover:bg-slate-50"
            >
              <ChevronDown className="mr-1.5 h-3.5 w-3.5 text-slate-500" />
              Buka Semua
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCollapseAll}
              className="text-xs border-slate-200/90 text-slate-700 h-9 rounded-xl hover:bg-slate-50"
            >
              <ChevronUp className="mr-1.5 h-3.5 w-3.5 text-slate-500" />
              Tutup Semua
            </Button>
          </div>
        </div>

        {/* Kontrol Filter Peninjauan */}
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-subtle flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Filter Status Jawaban */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-500 font-semibold mr-1 flex items-center gap-1 text-2xs uppercase tracking-wider">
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
                className={`px-3 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
                  statusFilter === f.id
                    ? "bg-slate-900 text-white shadow-2xs font-semibold"
                    : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Filter Rumpun Materi */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-semibold mr-1 text-2xs uppercase tracking-wider">Rumpun:</span>
            {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all cursor-pointer ${
                  categoryFilter === cat
                    ? "bg-teal-600 text-white shadow-2xs font-semibold"
                    : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                {cat === "ALL" ? "Semua" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Daftar Kartu Soal Pembahasan (Tertutup Default) */}
        {filteredItems.length === 0 ? (
          <div className="p-10 text-center bg-white rounded-2xl border border-slate-200/90 text-slate-500 text-xs sm:text-sm shadow-subtle">
            Tidak ada butir soal yang sesuai dengan kriteria filter yang dipilih.
          </div>
        ) : (
          <div className="space-y-3.5">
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
