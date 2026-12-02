"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  QuickEditQuestionDialog,
  EditableQuestion,
} from "@/components/admin/quick-edit-question-dialog";
import {
  ArrowLeft,
  Search,
  Edit3,
  Clock,
  BookCheck,
  CheckCircle2,
  Image as ImageIcon,
  Sparkles,
  Layers,
} from "lucide-react";
import { MathRenderer } from "@/components/common/math-renderer";
import { DEFAULT_PACKAGE_COMPOSITION } from "@/lib/exam-policy";

export interface PackageDetailQuestion {
  id: string;
  orderIndex: number;
  category: "TWK" | "TIU" | "TKP";
  topic: string;
  difficulty: "MUDAH" | "SEDANG" | "SULIT";
  questionText: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  explanation: string;
  reference?: string | null;
  options: {
    id: string;
    label: string;
    optionText: string;
    isCorrect: boolean;
    scoreWeight: number;
  }[];
}

interface PackageQuestionCuratorProps {
  packageData: {
    id: string;
    title: string;
    description: string | null;
    durationMinutes: number;
    twkPassingGrade: number;
    tiuPassingGrade: number;
    tkpPassingGrade: number;
    status: string;
    questions: PackageDetailQuestion[];
  };
}

export function PackageQuestionCurator({ packageData }: PackageQuestionCuratorProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<"ALL" | "TWK" | "TIU" | "TKP">("ALL");
  const [activeEditingQuestion, setActiveEditingQuestion] = React.useState<EditableQuestion | null>(null);

  const questions = packageData.questions;

  // Counts
  const twkCount = questions.filter((q) => q.category === "TWK").length;
  const tiuCount = questions.filter((q) => q.category === "TIU").length;
  const tkpCount = questions.filter((q) => q.category === "TKP").length;
  const totalCount = questions.length;

  const filteredQuestions = questions.filter((q) => {
    if (selectedCategory !== "ALL" && q.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const s = searchQuery.toLowerCase();
      return (
        q.questionText.toLowerCase().includes(s) ||
        q.topic.toLowerCase().includes(s) ||
        q.orderIndex.toString() === s
      );
    }
    return true;
  });

  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case "TWK":
        return {
          badge: "border-indigo-500/40 text-indigo-300 bg-indigo-500/10",
          border: "border-indigo-900/40",
        };
      case "TIU":
        return {
          badge: "border-cyan-500/40 text-cyan-300 bg-cyan-500/10",
          border: "border-cyan-900/40",
        };
      case "TKP":
        return {
          badge: "border-teal-500/40 text-teal-300 bg-teal-500/10",
          border: "border-teal-900/40",
        };
      default:
        return {
          badge: "border-slate-700 text-slate-400 bg-slate-800",
          border: "border-slate-800",
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Navigasi Breadcrumb & Judul Paket */}
      <div className="space-y-3">
        <Link
          href="/admin/paket-ujian"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Daftar Paket Ujian
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {packageData.title}
              </h1>
              <Badge
                className={`text-[10px] ${
                  packageData.status === "PUBLISHED"
                    ? "bg-emerald-950 text-emerald-400 border-emerald-800"
                    : "bg-amber-950 text-amber-400 border-amber-800"
                }`}
              >
                {packageData.status}
              </Badge>
            </div>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              {packageData.description || "Lembar kerja kurasi dan pengeditan butir soal spesifik paket ujian ini."}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              <span>{packageData.durationMinutes} Menit</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
              <BookCheck className="h-3.5 w-3.5 text-slate-400" />
              <span>{totalCount}/110 Butir Soal</span>
            </div>
          </div>
        </div>
      </div>

      {/* Komposisi Kuota Rumpun Materi Standar BKN */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-950 space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Total Butir Soal</span>
            <span className="font-bold text-white font-mono">{totalCount}/110</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full transition-all"
              style={{ width: `${Math.min(100, (totalCount / 110) * 100)}%` }}
            />
          </div>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-950 space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-indigo-400 font-medium">TWK (Ambang 65)</span>
            <span className={`font-bold font-mono ${twkCount === DEFAULT_PACKAGE_COMPOSITION.TWK ? "text-emerald-400" : "text-amber-400"}`}>
              {twkCount}/{DEFAULT_PACKAGE_COMPOSITION.TWK}
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all"
              style={{ width: `${Math.min(100, (twkCount / DEFAULT_PACKAGE_COMPOSITION.TWK) * 100)}%` }}
            />
          </div>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-950 space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-cyan-400 font-medium">TIU (Ambang 80)</span>
            <span className={`font-bold font-mono ${tiuCount === DEFAULT_PACKAGE_COMPOSITION.TIU ? "text-emerald-400" : "text-amber-400"}`}>
              {tiuCount}/{DEFAULT_PACKAGE_COMPOSITION.TIU}
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-cyan-500 rounded-full transition-all"
              style={{ width: `${Math.min(100, (tiuCount / DEFAULT_PACKAGE_COMPOSITION.TIU) * 100)}%` }}
            />
          </div>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-950 space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-teal-400 font-medium">TKP (Ambang 166)</span>
            <span className={`font-bold font-mono ${tkpCount === DEFAULT_PACKAGE_COMPOSITION.TKP ? "text-emerald-400" : "text-amber-400"}`}>
              {tkpCount}/{DEFAULT_PACKAGE_COMPOSITION.TKP}
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-500 rounded-full transition-all"
              style={{ width: `${Math.min(100, (tkpCount / DEFAULT_PACKAGE_COMPOSITION.TKP) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Kontrol Filter & Pencarian Soal di Paket */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
          {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-slate-800 text-amber-400 font-semibold shadow-xs"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat === "ALL" ? `Semua (${totalCount})` : `${cat} (${cat === "TWK" ? twkCount : cat === "TIU" ? tiuCount : tkpCount})`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
          <Input
            placeholder="Cari nomor, narasi, atau topik..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-8 text-xs bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Daftar Kartu Butir Soal */}
      <div className="space-y-3">
        {filteredQuestions.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-12 text-center text-slate-500 text-xs">
            Tidak ada butir soal yang sesuai dengan kriteria penyaringan.
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const theme = getCategoryTheme(q.category);
            const isTKP = q.category === "TKP";
            const correctOpt = q.options.find((o) => o.isCorrect);

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-800 bg-slate-950 p-4 sm:p-5 transition-colors hover:border-slate-700/80 space-y-3 shadow-xs"
              >
                {/* Header Kartu: Nomor, Rumpun, Topik, Media, Kesulitan, Tombol Edit */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-850">
                  <div className="flex items-center gap-2">
                    <span className="h-6 px-2 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold font-mono text-xs flex items-center justify-center">
                      #{q.orderIndex}
                    </span>
                    <Badge variant="outline" className={`text-[10px] ${theme.badge}`}>
                      {q.category}
                    </Badge>
                    <span className="font-semibold text-white text-xs">{q.topic}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {q.imageUrl && (
                      <Badge variant="outline" className="border-amber-500/30 text-amber-400 bg-amber-500/10 text-[10px] flex items-center gap-1">
                        <ImageIcon className="h-3 w-3" />
                        Diagram Soal
                      </Badge>
                    )}
                    <span className="text-[11px] text-slate-400 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                      {q.difficulty}
                    </span>
                    <Button
                      size="sm"
                      onClick={() => setActiveEditingQuestion(q)}
                      className="h-7 px-3 bg-slate-800 hover:bg-amber-600 hover:text-slate-950 text-slate-200 text-xs font-semibold cursor-pointer transition-colors"
                    >
                      <Edit3 className="mr-1 h-3 w-3" />
                      Edit Soal
                    </Button>
                  </div>
                </div>

                {/* Pratinjau Diagram Soal jika ada */}
                {q.imageUrl && (
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-850 w-fit max-w-full">
                    <img
                      src={q.imageUrl}
                      alt={q.imageAlt || "Diagram Soal"}
                      className="h-20 max-w-full object-contain rounded"
                    />
                  </div>
                )}

                {/* Narasi Teks Soal */}
                <div className="text-xs text-slate-200 leading-relaxed font-normal">
                  <MathRenderer text={q.questionText} />
                </div>

                {/* Pratinjau Opsi A-E */}
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-1">
                  {["A", "B", "C", "D", "E"].map((lbl) => {
                    const opt = q.options.find((o) => o.label === lbl);
                    if (!opt) return null;
                    const isImg = opt.optionText.startsWith("/") || opt.optionText.match(/\.(svg|png|jpg|webp)$/i);

                    return (
                      <div
                        key={lbl}
                        className={`p-2 rounded-lg border text-[11px] transition-colors flex flex-col justify-between gap-1.5 ${
                          !isTKP && opt.isCorrect
                            ? "bg-emerald-950/25 border-emerald-600/50 text-emerald-200"
                            : "bg-slate-900/60 border-slate-850 text-slate-300"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-amber-400">{lbl}.</span>
                          {isTKP ? (
                            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-950 text-teal-400 border border-slate-800">
                              {opt.scoreWeight} pt
                            </span>
                          ) : opt.isCorrect ? (
                            <span className="text-[9px] font-semibold px-1 py-0.2 rounded bg-emerald-600 text-white flex items-center gap-0.5">
                              <CheckCircle2 className="h-2.5 w-2.5" /> Kunci
                            </span>
                          ) : null}
                        </div>

                        {isImg ? (
                          <div className="h-10 bg-slate-950 rounded border border-slate-800 p-0.5 flex items-center justify-center">
                            <img src={opt.optionText} alt={`Opsi ${lbl}`} className="h-full object-contain" />
                          </div>
                        ) : (
                          <div className="line-clamp-2 text-[10px] text-slate-400 leading-normal">
                            <MathRenderer text={opt.optionText} inline />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Pembahasan Ringkas */}
                <div className="pt-2 border-t border-slate-850/80 text-[11px] text-slate-400 flex items-start gap-1.5">
                  <span className="font-semibold text-slate-300 shrink-0">Pembahasan:</span>
                  <div className="line-clamp-1 italic text-slate-400">
                    <MathRenderer text={q.explanation} inline />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal Dialog Edit Cepat Butir Soal */}
      <QuickEditQuestionDialog
        question={activeEditingQuestion}
        isOpen={!!activeEditingQuestion}
        onClose={() => setActiveEditingQuestion(null)}
        onSuccess={() => {
          setActiveEditingQuestion(null);
          router.refresh();
        }}
      />
    </div>
  );
}
