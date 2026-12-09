"use client";

import * as React from "react";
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
import { Plus, Trash2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  adminButtonDanger,
  adminButtonPrimary,
  adminButtonSecondary,
  adminCard,
  adminDialog,
  adminInput,
  adminLabel,
  adminSectionTitle,
  adminTable,
  adminTd,
  adminTh,
  adminTr,
  familySwatch,
} from "@/components/admin/admin-styles";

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

const statusLabel = (status: AdminMaterialRowItem["status"]) =>
  status === "PUBLISHED" ? "Diterbitkan" : "Draf";

export function MaterialManager({ materials }: MaterialManagerProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [deletingId, setDeletingId] = React.useState<string | null>(null);
  const fieldId = React.useId();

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

  const renderDelete = (m: AdminMaterialRowItem) => (
    <button
      type="button"
      disabled={deletingId === m.id}
      onClick={() => handleDelete(m.id)}
      aria-label={`Hapus modul ${m.title}`}
      className={adminButtonDanger}
    >
      {deletingId === m.id ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Trash2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  );

  const renderFamily = (category: AdminMaterialRowItem["category"]) => (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-kertas-gelap-teks-2">
      <span aria-hidden="true" className={cn("size-2 rounded-[2px]", familySwatch[category])} />
      {category}
    </span>
  );

  return (
    <div className="space-y-6">
      {/* Tombol Aksi */}
      <div className="flex justify-end">
        <button type="button" onClick={() => setIsModalOpen(true)} className={adminButtonPrimary}>
          <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          Tambah modul materi
        </button>
      </div>

      {/* Daftar Modul Materi */}
      <div className={cn(adminCard, "overflow-hidden")}>
        {materials.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-kertas-gelap-teks-2">
            Belum ada modul materi belajar. Tambahkan modul pertama agar peserta dapat membacanya.
          </p>
        ) : (
          <>
            <table className={cn(adminTable, "hidden md:table")}>
              <thead>
                <tr className="border-b border-white/10">
                  <th scope="col" className={adminTh}>Rumpun</th>
                  <th scope="col" className={adminTh}>Judul modul</th>
                  <th scope="col" className={adminTh}>Slug URL</th>
                  <th scope="col" className={adminTh}>Estimasi baca</th>
                  <th scope="col" className={adminTh}>Status</th>
                  <th scope="col" className={cn(adminTh, "text-right")}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {materials.map((m) => (
                  <tr key={m.id} className={adminTr}>
                    <td className={adminTd}>{renderFamily(m.category)}</td>
                    <td className={cn(adminTd, "max-w-xs truncate font-medium text-kertas-gelap-teks")}>
                      {m.title}
                    </td>
                    <td className={cn(adminTd, "font-mono text-xs text-kertas-gelap-teks-2")}>/{m.slug}</td>
                    <td className={cn(adminTd, "whitespace-nowrap font-mono tabular-nums text-kertas-gelap-teks-2")}>
                      {m.readingTimeMinutes} menit
                    </td>
                    <td className={cn(adminTd, "text-kertas-gelap-teks-2")}>{statusLabel(m.status)}</td>
                    <td className={cn(adminTd, "text-right")}>{renderDelete(m)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <ul className="divide-y divide-white/[0.06] md:hidden">
              {materials.map((m) => (
                <li key={m.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="break-words font-medium text-kertas-gelap-teks">{m.title}</p>
                      <p className="mt-0.5 break-all font-mono text-xs text-kertas-gelap-teks-2">/{m.slug}</p>
                    </div>
                    {renderDelete(m)}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-kertas-gelap-teks-2">
                    {renderFamily(m.category)}
                    <span className="font-mono tabular-nums">{m.readingTimeMinutes} menit</span>
                    <span>{statusLabel(m.status)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {/* Modal Dialog Tambah Materi */}
      <Dialog open={isModalOpen} onOpenChange={(open) => !loading && setIsModalOpen(open)}>
        <DialogContent className={cn(adminDialog, "sm:max-w-lg")}>
          <form onSubmit={handleCreate}>
            <DialogHeader>
              <DialogTitle className={adminSectionTitle}>Tambah modul belajar baru</DialogTitle>
              <DialogDescription className="text-sm text-kertas-gelap-teks-2">
                Tulis artikel materi konsep, rumus ringkas, atau strategi menjawab untuk peserta
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-1.5">
                <label htmlFor={`${fieldId}-judul`} className={adminLabel}>Judul modul</label>
                <Input
                  id={`${fieldId}-judul`}
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Contoh: Logika Posisi & Silogisme Praktis"
                  required
                  className={cn(adminInput, "h-9")}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor={`${fieldId}-rumpun`} className={adminLabel}>Rumpun</label>
                  <select
                    id={`${fieldId}-rumpun`}
                    value={category}
                    onChange={(e) => setCategory(e.target.value as "TWK" | "TIU" | "TKP")}
                    className={cn(adminInput, "h-9 w-full px-3")}
                  >
                    <option value="TWK">TWK</option>
                    <option value="TIU">TIU</option>
                    <option value="TKP">TKP</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor={`${fieldId}-menit`} className={adminLabel}>Estimasi baca (menit)</label>
                  <Input
                    id={`${fieldId}-menit`}
                    type="number"
                    value={readingTimeMinutes}
                    onChange={(e) => setReadingTimeMinutes(Number(e.target.value))}
                    min={1}
                    className={cn(adminInput, "h-9")}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={`${fieldId}-slug`} className={adminLabel}>Slug URL</label>
                <Input
                  id={`${fieldId}-slug`}
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  required
                  className={cn(adminInput, "h-9 font-mono")}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor={`${fieldId}-status`} className={adminLabel}>Status</label>
                <select
                  id={`${fieldId}-status`}
                  value={status}
                  onChange={(e) => setStatus(e.target.value as "DRAFT" | "PUBLISHED")}
                  className={cn(adminInput, "h-9 w-full px-3")}
                >
                  <option value="PUBLISHED">Diterbitkan (langsung aktif)</option>
                  <option value="DRAFT">Draf (disembunyikan)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={`${fieldId}-konten`} className={adminLabel}>Konten pembelajaran</label>
                <textarea
                  id={`${fieldId}-konten`}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={6}
                  required
                  placeholder="Tulis penjelasan, ringkasan, atau tips di sini"
                  className={cn(adminInput, "w-full p-3 leading-relaxed")}
                />
              </div>
            </div>

            <DialogFooter>
              <button
                type="button"
                disabled={loading}
                onClick={() => setIsModalOpen(false)}
                className={adminButtonSecondary}
              >
                Batal
              </button>
              <button type="submit" disabled={loading} className={adminButtonPrimary}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Simpan modul"}
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
