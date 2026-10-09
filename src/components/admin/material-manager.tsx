"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  createMaterialAction,
  deleteMaterialAction,
  CreateMaterialInput,
} from "@/lib/actions/admin";
import { Plus, Trash2, Clock, BookOpen, Loader2 } from "lucide-react";

export interface AdminMaterialRowItem {
  id: string;
  category: "TWK" | "TIU" | "TKP";
  title: string;
  slug: string;
  readingTimeMinutes: number;
  status: "DRAFT" | "PUBLISHED";
  createdAt: string;
}

interface MaterialManagerProps {
  materials: AdminMaterialRowItem[];
}

export function MaterialManager({ materials }: MaterialManagerProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [deletingId, setDeletingId] = React.useState<string | null>(null);

  // Form State
  const [title, setTitle] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [category, setCategory] = React.useState<"TWK" | "TIU" | "TKP">("TWK");
  const [readingTimeMinutes, setReadingTimeMinutes] = React.useState(5);
  const [content, setContent] = React.useState("");
  const [status, setStatus] = React.useState<"DRAFT" | "PUBLISHED">("PUBLISHED");

  const handleTitleChange = (val: string) => {
    setTitle(val);
    const autoSlug = val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    setSlug(autoSlug);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload: CreateMaterialInput = {
      title,
      slug,
      category,
      readingTimeMinutes,
      content,
      status,
    };

    const res = await createMaterialAction(payload);
    if (res.success) {
      setIsModalOpen(false);
      setTitle("");
      setSlug("");
      setContent("");
    } else {
      alert(res.error || "Gagal membuat modul materi.");
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus modul belajar ini?")) return;
    setDeletingId(id);
    const res = await deleteMaterialAction(id);
    if (!res.success) {
      alert(res.error || "Gagal menghapus modul.");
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
    <div className="space-y-6">
      {/* Tombol Aksi */}
      <div className="flex justify-end">
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs h-9"
        >
          <Plus className="mr-1.5 h-4 w-4" />
          Tambah Modul Materi
        </Button>
      </div>

      {/* Tabel Modul Materi */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 border-b border-slate-800 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Rumpun</th>
                <th className="py-3 px-4">Judul Modul</th>
                <th className="py-3 px-4">Slug URL</th>
                <th className="py-3 px-4">Estimasi Baca</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {materials.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    Belum ada modul materi belajar yang dibuat.
                  </td>
                </tr>
              ) : (
                materials.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <Badge variant="outline" className={`text-[10px] ${getCategoryClass(m.category)}`}>
                        {m.category}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-white max-w-xs truncate">
                      {m.title}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-400 text-[11px]">
                      /{m.slug}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {m.readingTimeMinutes} mnt
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge
                        className={`text-[10px] ${
                          m.status === "PUBLISHED"
                            ? "bg-emerald-950 text-emerald-400 border-emerald-800"
                            : "bg-amber-950 text-amber-400 border-amber-800"
                        }`}
                      >
                        {m.status}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={deletingId === m.id}
                        onClick={() => handleDelete(m.id)}
                        className="h-8 px-2 text-rose-400 hover:text-rose-300 hover:bg-rose-950/40"
                      >
                        {deletingId === m.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Dialog Tambah Materi */}
      <Dialog open={isModalOpen} onOpenChange={(open) => !loading && setIsModalOpen(open)}>
        <DialogContent className="sm:max-w-lg bg-slate-950 border-slate-800 text-slate-100">
          <form onSubmit={handleCreate}>
            <DialogHeader>
              <DialogTitle className="text-base font-bold text-white">
                Tambah Modul Belajar Baru
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400">
                Tulis artikel materi konsep, rumus ringkas, atau strategi menjawab untuk peserta
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Judul Modul</label>
                <Input
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Contoh: Logika Posisi & Silogisme Praktis"
                  required
                  className="h-9 bg-slate-900 border-slate-800 text-slate-100 placeholder:text-slate-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Rumpun</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as "TWK" | "TIU" | "TKP")}
                    className="w-full h-9 rounded-md bg-slate-900 border border-slate-800 px-3 text-xs text-slate-200"
                  >
                    <option value="TWK">TWK</option>
                    <option value="TIU">TIU</option>
                    <option value="TKP">TKP</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Estimasi Baca (Menit)</label>
                  <Input
                    type="number"
                    value={readingTimeMinutes}
                    onChange={(e) => setReadingTimeMinutes(Number(e.target.value))}
                    min={1}
                    className="h-9 bg-slate-900 border-slate-800 text-slate-100"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Slug URL</label>
                <Input
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  required
                  className="h-9 bg-slate-900 border-slate-800 text-slate-100 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as "DRAFT" | "PUBLISHED")}
                  className="w-full h-9 rounded-md bg-slate-900 border border-slate-800 px-3 text-xs text-slate-200"
                >
                  <option value="PUBLISHED">Dipublikasikan</option>
                  <option value="DRAFT">Draf</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Konten Pembelajaran</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={6}
                  required
                  placeholder="Tulis materi penjelasan, ringkasan, atau tips trik di sini..."
                  className="w-full rounded-md bg-slate-900 border border-slate-800 p-3 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={loading}
                onClick={() => setIsModalOpen(false)}
                className="border-slate-800 bg-slate-900 text-slate-300 text-xs"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs"
              >
                {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Simpan Modul"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
