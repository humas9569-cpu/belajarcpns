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
  createExamPackageAction,
  togglePackageStatusAction,
  CreatePackageInput,
} from "@/lib/actions/admin";
import { Plus, Clock, BookCheck, ShieldCheck, Loader2 } from "lucide-react";

export interface ExamPackageRowItem {
  id: string;
  title: string;
  description: string | null;
  durationMinutes: number;
  twkPassingGrade: number;
  tiuPassingGrade: number;
  tkpPassingGrade: number;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  questionCount: number;
  attemptCount: number;
}

export interface AvailableQuestionOption {
  id: string;
  category: string;
  topic: string;
}

interface PackageManagerProps {
  packages: ExamPackageRowItem[];
  availableQuestions: AvailableQuestionOption[];
}

export function PackageManager({ packages, availableQuestions }: PackageManagerProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [toggleLoadingId, setToggleLoadingId] = React.useState<string | null>(null);

  // Form State
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [durationMinutes, setDurationMinutes] = React.useState(100);
  const [twkPassingGrade, setTwkPassingGrade] = React.useState(65);
  const [tiuPassingGrade, setTiuPassingGrade] = React.useState(80);
  const [tkpPassingGrade, setTkpPassingGrade] = React.useState(166);
  const [status, setStatus] = React.useState<"DRAFT" | "PUBLISHED">("PUBLISHED");
  const [autoIncludeAllQuestions, setAutoIncludeAllQuestions] = React.useState(true);

  const handleCreatePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const questionIds = autoIncludeAllQuestions
      ? availableQuestions.map((q) => q.id)
      : [];

    const payload: CreatePackageInput = {
      title,
      description: description.trim() || undefined,
      durationMinutes,
      twkPassingGrade,
      tiuPassingGrade,
      tkpPassingGrade,
      status,
      questionIds,
    };

    const res = await createExamPackageAction(payload);
    if (res.success) {
      setIsModalOpen(false);
      setTitle("");
      setDescription("");
    } else {
      alert(res.error || "Gagal membuat paket ujian.");
    }
    setLoading(false);
  };

  const handleToggleStatus = async (
    packageId: string,
    nextStatus: "DRAFT" | "PUBLISHED" | "ARCHIVED"
  ) => {
    setToggleLoadingId(packageId);
    const res = await togglePackageStatusAction(packageId, nextStatus);
    if (!res.success) {
      alert(res.error || "Gagal memperbarui status paket.");
    }
    setToggleLoadingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Aksi */}
      <div className="flex justify-end">
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs h-9"
        >
          <Plus className="mr-1.5 h-4 w-4" />
          Buat Paket Ujian Baru
        </Button>
      </div>

      {/* Grid Paket Ujian */}
      {packages.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-12 text-center text-slate-400 text-xs">
          Belum ada paket ujian yang dibuat. Klik tombol di atas untuk membuat paket perdana.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {packages.map((pkg) => {
            const isToggling = toggleLoadingId === pkg.id;

            return (
              <div
                key={pkg.id}
                className="rounded-xl border border-slate-800 bg-slate-950 p-5 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      className={`text-[10px] ${
                        pkg.status === "PUBLISHED"
                          ? "bg-emerald-950 text-emerald-400 border-emerald-800"
                          : pkg.status === "DRAFT"
                          ? "bg-amber-950 text-amber-400 border-amber-800"
                          : "bg-slate-900 text-slate-400 border-slate-700"
                      }`}
                    >
                      {pkg.status}
                    </Badge>

                    <span className="text-[11px] text-slate-400 font-mono">
                      {pkg.attemptCount} Sesi Dikerjakan
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-base text-white leading-snug">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                      {pkg.description || "Simulasi resmi standar CAT BKN."}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-850">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-500" />
                      <span>{pkg.durationMinutes} Menit</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BookCheck className="h-3.5 w-3.5 text-slate-500" />
                      <span>{pkg.questionCount} Butir Soal</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 space-y-1 bg-slate-900/50 p-2.5 rounded border border-slate-850">
                    <span className="block font-semibold text-slate-300">Passing Grade:</span>
                    <div className="flex justify-between font-mono">
                      <span>TWK: {pkg.twkPassingGrade}</span>
                      <span>TIU: {pkg.tiuPassingGrade}</span>
                      <span>TKP: {pkg.tkpPassingGrade}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  {pkg.status === "PUBLISHED" ? (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={isToggling}
                      onClick={() => handleToggleStatus(pkg.id, "DRAFT")}
                      className="w-full text-[11px] border-slate-800 text-slate-300 hover:bg-slate-900"
                    >
                      {isToggling ? <Loader2 className="h-3 w-3 animate-spin" /> : "Tarik ke Draf"}
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      disabled={isToggling}
                      onClick={() => handleToggleStatus(pkg.id, "PUBLISHED")}
                      className="w-full text-[11px] bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
                    >
                      {isToggling ? <Loader2 className="h-3 w-3 animate-spin" /> : "Publikasikan"}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Dialog Buat Paket Baru */}
      <Dialog open={isModalOpen} onOpenChange={(open) => !loading && setIsModalOpen(open)}>
        <DialogContent className="sm:max-w-md bg-slate-950 border-slate-800 text-slate-100">
          <form onSubmit={handleCreatePackage}>
            <DialogHeader>
              <DialogTitle className="text-base font-bold text-white">
                Buat Paket Ujian Baru
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400">
                Atur judul, durasi waktu, passing grade, dan sambungkan butir soal yang aktif
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Judul Paket Ujian</label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Paket Simulasi SKD CPNS 2026 — Batch 02"
                  required
                  className="h-9 bg-slate-900 border-slate-800 text-slate-100 placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Deskripsi Singkat</label>
                <Input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Keterangan singkat paket..."
                  className="h-9 bg-slate-900 border-slate-800 text-slate-100 placeholder:text-slate-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Durasi (Menit)</label>
                  <Input
                    type="number"
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    required
                    min={10}
                    max={200}
                    className="h-9 bg-slate-900 border-slate-800 text-slate-100"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Status Awal</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as "DRAFT" | "PUBLISHED")}
                    className="w-full h-9 rounded-md bg-slate-900 border border-slate-800 px-3 text-xs text-slate-200"
                  >
                    <option value="PUBLISHED">Dipublikasikan</option>
                    <option value="DRAFT">Draf</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-400">PG TWK</label>
                  <Input
                    type="number"
                    value={twkPassingGrade}
                    onChange={(e) => setTwkPassingGrade(Number(e.target.value))}
                    required
                    className="h-8 bg-slate-900 border-slate-800 text-slate-100"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-400">PG TIU</label>
                  <Input
                    type="number"
                    value={tiuPassingGrade}
                    onChange={(e) => setTiuPassingGrade(Number(e.target.value))}
                    required
                    className="h-8 bg-slate-900 border-slate-800 text-slate-100"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-400">PG TKP</label>
                  <Input
                    type="number"
                    value={tkpPassingGrade}
                    onChange={(e) => setTkpPassingGrade(Number(e.target.value))}
                    required
                    className="h-8 bg-slate-900 border-slate-800 text-slate-100"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="includeQuestions"
                  checked={autoIncludeAllQuestions}
                  onChange={(e) => setAutoIncludeAllQuestions(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-950 text-amber-500"
                />
                <label htmlFor="includeQuestions" className="text-xs text-slate-300 cursor-pointer">
                  Hubungkan seluruh {availableQuestions.length} butir soal aktif saat ini ke paket ini secara otomatis
                </label>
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
                {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Buat Paket"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
