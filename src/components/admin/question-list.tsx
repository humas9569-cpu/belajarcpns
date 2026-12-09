"use client";

import * as React from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  adminButtonDanger,
  adminButtonPrimary,
  adminCard,
  adminFocus,
  adminInput,
  adminMeta,
  adminTable,
  adminTd,
  adminTh,
  adminTr,
  familySwatch,
} from "@/components/admin/admin-styles";
import { deleteQuestionAction } from "@/lib/actions/admin";
import { Search, Plus, Trash2, Loader2 } from "lucide-react";
import { MathRenderer } from "@/components/common/math-renderer";

export interface QuestionRowItem {
  id: string;
  category: "TWK" | "TIU" | "TKP";
  topic: string;
  difficulty: string;
  questionText: string;
  hasImage: boolean;
  createdAt: string;
}

interface QuestionListProps {
  questions: QuestionRowItem[];
}

// Nilai kesulitan dari basis data berupa kapital (MUDAH); tampilkan sentence case.
function formatDifficulty(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

export function QuestionList({ questions }: QuestionListProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<"ALL" | "TWK" | "TIU" | "TKP">("ALL");
  const [deletingId, setDeletingId] = React.useState<string | null>(null);

  const filteredQuestions = questions.filter((q) => {
    if (selectedCategory !== "ALL" && q.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const s = searchQuery.toLowerCase();
      return q.questionText.toLowerCase().includes(s) || q.topic.toLowerCase().includes(s);
    }
    return true;
  });

  const handleDelete = async (questionId: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus butir soal ini? Tindakan ini tidak dapat dibatalkan.")) {
      return;
    }

    setDeletingId(questionId);
    const res = await deleteQuestionAction(questionId);
    if (!res.success) {
      alert(res.error || "Gagal menghapus butir soal.");
    }
    setDeletingId(null);
  };

  const deleteButton = (q: QuestionRowItem) => {
    const isDeleting = deletingId === q.id;
    return (
      <button
        type="button"
        disabled={isDeleting}
        onClick={() => handleDelete(q.id)}
        className={adminButtonDanger}
        title="Hapus butir soal"
        aria-label="Hapus butir soal"
      >
        {isDeleting ? (
          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
        ) : (
          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
        )}
      </button>
    );
  };

  const familyMark = (cat: QuestionRowItem["category"]) => (
    <span className="inline-flex items-center gap-2">
      <span className={cn("size-2 rounded-[2px]", familySwatch[cat])} aria-hidden="true" />
      <span className={adminMeta}>{cat}</span>
    </span>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-kertas-gelap-redup"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <Input
              placeholder="Cari soal atau topik"
              aria-label="Cari soal atau topik"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(adminInput, "h-10 pl-9")}
            />
          </div>

          <div
            role="group"
            aria-label="Filter rumpun soal"
            className="flex items-center gap-1 rounded-[10px] border border-white/10 p-1 text-sm"
          >
            {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={cn(
                  "min-h-8 cursor-pointer rounded-md px-3 transition-colors duration-150",
                  adminFocus,
                  selectedCategory === cat
                    ? "bg-white/[0.08] text-kertas-gelap-teks"
                    : "text-kertas-gelap-teks-2 hover:text-kertas-gelap-teks",
                  cat !== "ALL" && "font-mono"
                )}
              >
                {cat === "ALL" ? "Semua" : cat}
              </button>
            ))}
          </div>
        </div>

        <Link href="/admin/soal/baru" className={cn(adminButtonPrimary, "w-full sm:w-auto")}>
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          Tambah butir soal
        </Link>
      </div>

      <div className={cn(adminCard, "overflow-hidden")}>
        {filteredQuestions.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-kertas-gelap-teks-2">
            Tidak ada butir soal yang sesuai. Ubah kata kunci atau filter rumpun, atau tambahkan butir soal baru.
          </p>
        ) : (
          <>
            {/* Daftar ringkas untuk layar sempit */}
            <ul className="divide-y divide-white/[0.06] md:hidden">
              {filteredQuestions.map((q) => (
                <li key={q.id} className="space-y-2 px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      {familyMark(q.category)}
                      <span className="truncate text-sm text-kertas-gelap-teks">{q.topic}</span>
                    </div>
                    {deleteButton(q)}
                  </div>
                  <div className="line-clamp-2 text-sm leading-relaxed text-kertas-gelap-teks-2">
                    <MathRenderer text={q.questionText} inline />
                  </div>
                  <p className="text-xs text-kertas-gelap-redup">
                    {q.hasImage ? "Bergambar" : "Teks murni"} · {formatDifficulty(q.difficulty)}
                  </p>
                </li>
              ))}
            </ul>

            <table className={cn(adminTable, "hidden md:table")}>
              <thead>
                <tr>
                  <th className={adminTh}>Rumpun dan topik</th>
                  <th className={adminTh}>Pratinjau soal</th>
                  <th className={adminTh}>Media</th>
                  <th className={adminTh}>Kesulitan</th>
                  <th className={cn(adminTh, "text-right")}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredQuestions.map((q) => (
                  <tr key={q.id} className={adminTr}>
                    <td className={adminTd}>
                      <div className="space-y-1">
                        {familyMark(q.category)}
                        <p className="max-w-[150px] truncate text-kertas-gelap-teks">{q.topic}</p>
                      </div>
                    </td>
                    <td className={cn(adminTd, "max-w-md")}>
                      <div className="line-clamp-2 leading-relaxed text-kertas-gelap-teks-2">
                        <MathRenderer text={q.questionText} inline />
                      </div>
                    </td>
                    <td className={cn(adminTd, "text-kertas-gelap-redup")}>
                      {q.hasImage ? "Bergambar" : "Teks murni"}
                    </td>
                    <td className={cn(adminTd, "text-kertas-gelap-redup")}>{formatDifficulty(q.difficulty)}</td>
                    <td className={cn(adminTd, "text-right")}>{deleteButton(q)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
