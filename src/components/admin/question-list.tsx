"use client";

import * as React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { deleteQuestionAction } from "@/lib/actions/admin";
import { Search, Plus, Trash2, Image as ImageIcon, Loader2 } from "lucide-react";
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

  const getCategoryClass = (cat: string) => {
    switch (cat) {
      case "TWK":
        return "border-indigo-500/40 text-indigo-400 bg-indigo-500/10";
      case "TIU":
        return "border-cyan-500/40 text-cyan-400 bg-cyan-500/10";
      case "TKP":
        return "border-teal-500/40 text-teal-400 bg-teal-500/10";
      default:
        return "border-slate-700 text-slate-400";
    }
  };

  return (
    <div className="space-y-4">
      {/* Baris Kontrol Atas */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input
              placeholder="Cari soal atau topik..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500"
            />
          </div>

          {/* Filter Rumpun */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
            {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-slate-800 text-amber-400 font-semibold shadow-xs"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {cat === "ALL" ? "Semua" : cat}
              </button>
            ))}
          </div>
        </div>

        <Link href="/admin/soal/baru">
          <Button className="w-full sm:w-auto bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs h-9">
            <Plus className="mr-1.5 h-4 w-4" />
            Tambah Butir Soal
          </Button>
        </Link>
      </div>

      {/* Tabel Butir Soal */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 border-b border-slate-800 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Rumpun & Topik</th>
                <th className="py-3 px-4">Pratinjau Pernyataan Soal</th>
                <th className="py-3 px-4">Media</th>
                <th className="py-3 px-4">Kesulitan</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredQuestions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">
                    Tidak ada butir soal yang sesuai.
                  </td>
                </tr>
              ) : (
                filteredQuestions.map((q) => {
                  const isDeleting = deletingId === q.id;
                  return (
                    <tr key={q.id} className="hover:bg-slate-900/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="space-y-1">
                          <Badge variant="outline" className={`text-[10px] ${getCategoryClass(q.category)}`}>
                            {q.category}
                          </Badge>
                          <p className="font-semibold text-white truncate max-w-[150px]">{q.topic}</p>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 max-w-md">
                        <div className="text-slate-300 line-clamp-2 leading-relaxed">
                          <MathRenderer text={q.questionText} inline />
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        {q.hasImage ? (
                          <Badge variant="outline" className="border-amber-500/30 text-amber-400 bg-amber-500/10 text-[10px] flex items-center gap-1 w-fit">
                            <ImageIcon className="h-3 w-3" />
                            Bergambar
                          </Badge>
                        ) : (
                          <span className="text-[11px] text-slate-500">Teks murni</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-[11px] text-slate-400 font-medium">
                          {q.difficulty}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <Button
                          size="sm"
                          variant="ghost"
                          disabled={isDeleting}
                          onClick={() => handleDelete(q.id)}
                          className="h-8 px-2.5 text-rose-400 hover:text-rose-300 hover:bg-rose-950/40"
                          title="Hapus butir soal"
                        >
                          {isDeleting ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                        </Button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
