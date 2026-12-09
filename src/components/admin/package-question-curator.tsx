"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  adminButtonSecondary,
  adminCard,
  adminFocus,
  adminInput,
  adminMeta,
  adminPageSubtitle,
  adminPageTitle,
  familySwatch,
} from "@/components/admin/admin-styles";
import {
  QuickEditQuestionDialog,
  EditableQuestion,
} from "@/components/admin/quick-edit-question-dialog";
import { ArrowLeft, Search, CheckCircle2 } from "lucide-react";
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

const STATUS_LABEL: Record<string, string> = {
  PUBLISHED: "Diterbitkan",
  DRAFT: "Draf",
  ARCHIVED: "Diarsipkan",
};

const DIFFICULTY_LABEL: Record<PackageDetailQuestion["difficulty"], string> = {
  MUDAH: "Mudah",
  SEDANG: "Sedang",
  SULIT: "Sulit",
};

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

  const quotas = [
    { key: "TWK" as const, count: twkCount, target: DEFAULT_PACKAGE_COMPOSITION.TWK, passing: 65 },
    { key: "TIU" as const, count: tiuCount, target: DEFAULT_PACKAGE_COMPOSITION.TIU, passing: 80 },
    { key: "TKP" as const, count: tkpCount, target: DEFAULT_PACKAGE_COMPOSITION.TKP, passing: 166 },
  ];

  return (
    <div className="space-y-6">
      {/* Header: tautan kembali dan judul paket */}
      <div className="space-y-3">
        <Link
          href="/admin/paket-ujian"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg text-sm text-kertas-gelap-teks-2 transition-colors duration-150 hover:text-kertas-gelap-teks",
            adminFocus
          )}
        >
          <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
          Kembali ke daftar paket
        </Link>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <h1 className={adminPageTitle}>{packageData.title}</h1>
            <p className={cn(adminPageSubtitle, "max-w-2xl")}>
              {packageData.description || "Lembar kerja kurasi dan pengeditan butir soal paket ini"}
            </p>
          </div>

          <dl className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-1 text-sm">
            <div className="flex items-baseline gap-1.5">
              <dt className="text-kertas-gelap-redup">Status</dt>
              <dd className="text-kertas-gelap-teks-2">{STATUS_LABEL[packageData.status] ?? packageData.status}</dd>
            </div>
            <div className="flex items-baseline gap-1.5">
              <dt className="text-kertas-gelap-redup">Durasi</dt>
              <dd className="font-mono tabular-nums text-kertas-gelap-teks-2">{packageData.durationMinutes} menit</dd>
            </div>
            <div className="flex items-baseline gap-1.5">
              <dt className="text-kertas-gelap-redup">Butir soal</dt>
              <dd className="font-mono tabular-nums text-kertas-gelap-teks-2">{totalCount}/110</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Komposisi kuota rumpun materi */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        <div className={cn(adminCard, "space-y-2 p-4")}>
          <div className="flex items-center justify-between text-sm">
            <span className="text-kertas-gelap-teks-2">Total butir soal</span>
            <span className="font-mono tabular-nums text-kertas-gelap-teks">{totalCount}/110</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-kertas-gelap-teks-2"
              style={{ width: `${Math.min(100, (totalCount / 110) * 100)}%` }}
            />
          </div>
        </div>

        {quotas.map((quota) => (
          <div key={quota.key} className={cn(adminCard, "space-y-2 p-4")}>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-kertas-gelap-teks-2">
                <span className={cn("size-2 rounded-[2px]", familySwatch[quota.key])} aria-hidden="true" />
                <span className="font-mono">{quota.key}</span>
                <span className="text-kertas-gelap-redup">ambang {quota.passing}</span>
              </span>
              <span
                className={cn(
                  "font-mono tabular-nums",
                  quota.count === quota.target ? "text-kertas-gelap-lulus" : "text-kertas-gelap-teks"
                )}
              >
                {quota.count}/{quota.target}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className={cn("h-full rounded-full", familySwatch[quota.key])}
                style={{ width: `${Math.min(100, (quota.count / quota.target) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Filter rumpun dan pencarian */}
      <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <div role="group" aria-label="Saring menurut rumpun" className="flex flex-wrap items-center gap-1">
          {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "inline-flex h-9 items-center rounded-lg px-3 text-sm transition-colors duration-150",
                adminFocus,
                selectedCategory === cat
                  ? "bg-white/[0.08] text-kertas-gelap-teks"
                  : "text-kertas-gelap-teks-2 hover:bg-white/[0.04] hover:text-kertas-gelap-teks"
              )}
            >
              {cat === "ALL" ? `Semua (${totalCount})` : `${cat} (${cat === "TWK" ? twkCount : cat === "TIU" ? tiuCount : tkpCount})`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-kertas-gelap-redup"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <Input
            aria-label="Cari butir soal"
            placeholder="Cari nomor, narasi, atau topik"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={cn(adminInput, "h-10 pl-9")}
          />
        </div>
      </div>

      {/* Daftar butir soal */}
      <div className="space-y-3">
        {filteredQuestions.length === 0 ? (
          <div className={cn(adminCard, "p-10 text-center text-sm text-kertas-gelap-teks-2")}>
            Tidak ada butir soal yang sesuai dengan penyaringan. Ubah kata kunci atau pilih rumpun lain.
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isTKP = q.category === "TKP";

            return (
              <div key={q.id} className={cn(adminCard, "space-y-3 p-4 sm:p-5")}>
                {/* Header kartu: nomor, rumpun, topik, kesulitan, tombol ubah */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-sm tabular-nums text-kertas-gelap-teks">#{q.orderIndex}</span>
                    <span className="flex items-center gap-1.5 font-mono text-xs text-kertas-gelap-teks-2">
                      <span className={cn("size-2 rounded-[2px]", familySwatch[q.category])} aria-hidden="true" />
                      {q.category}
                    </span>
                    <span className="text-sm font-medium text-kertas-gelap-teks">{q.topic}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {q.imageUrl && <span className="text-xs text-kertas-gelap-redup">Bergambar</span>}
                    <span className="text-xs text-kertas-gelap-redup">{DIFFICULTY_LABEL[q.difficulty]}</span>
                    <button
                      type="button"
                      onClick={() => setActiveEditingQuestion(q)}
                      className={cn(adminButtonSecondary, "h-9")}
                    >
                      Ubah soal
                    </button>
                  </div>
                </div>

                {/* Pratinjau diagram soal */}
                {q.imageUrl && (
                  <div className="w-fit max-w-full rounded-[10px] border border-white/10 bg-kertas-gelap-naik p-2.5">
                    <img
                      src={q.imageUrl}
                      alt={q.imageAlt || "Diagram soal"}
                      className="h-20 max-w-full rounded-sm bg-white object-contain"
                    />
                  </div>
                )}

                {/* Narasi soal */}
                <div className="text-sm leading-relaxed text-kertas-gelap-teks">
                  <MathRenderer text={q.questionText} />
                </div>

                {/* Pratinjau opsi A-E */}
                <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-5">
                  {["A", "B", "C", "D", "E"].map((lbl) => {
                    const opt = q.options.find((o) => o.label === lbl);
                    if (!opt) return null;
                    const isImg = opt.optionText.startsWith("/") || opt.optionText.match(/\.(svg|png|jpg|webp)$/i);
                    const isKey = !isTKP && opt.isCorrect;

                    return (
                      <div
                        key={lbl}
                        className={cn(
                          "flex flex-col justify-between gap-1.5 rounded-lg border p-2 text-xs",
                          isKey ? "border-kertas-gelap-lulus/50 bg-white/[0.03]" : "border-white/[0.06] bg-white/[0.02]"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-kertas-gelap-teks">{lbl}.</span>
                          {isTKP ? (
                            <span className={adminMeta}>{opt.scoreWeight} poin</span>
                          ) : opt.isCorrect ? (
                            <span className="flex items-center gap-1 text-xs text-kertas-gelap-lulus">
                              <CheckCircle2 className="size-4" strokeWidth={1.5} aria-hidden="true" /> Kunci
                            </span>
                          ) : null}
                        </div>

                        {isImg ? (
                          <div className="flex h-10 items-center justify-center rounded-sm border border-white/10 bg-white p-0.5">
                            <img src={opt.optionText} alt={`Opsi ${lbl}`} className="h-full object-contain" />
                          </div>
                        ) : (
                          <div className="line-clamp-2 leading-normal text-kertas-gelap-teks-2">
                            <MathRenderer text={opt.optionText} inline />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Pembahasan ringkas */}
                <div className="flex items-start gap-1.5 border-t border-white/[0.06] pt-3 text-xs text-kertas-gelap-teks-2">
                  <span className="shrink-0 text-kertas-gelap-redup">Pembahasan</span>
                  <div className="line-clamp-1">
                    <MathRenderer text={q.explanation} inline />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Dialog ubah cepat butir soal */}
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
