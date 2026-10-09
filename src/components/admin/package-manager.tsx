"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  cloneExamPackageAction,
  importExamPackageAction,
  CreatePackageInput,
  ImportExamPackageInput,
} from "@/lib/actions/admin";
import {
  Plus,
  Clock,
  BookCheck,
  Loader2,
  Copy,
  UploadCloud,
  FileSpreadsheet,
  Edit,
  ArrowRight,
} from "lucide-react";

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
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [importLoading, setImportLoading] = React.useState(false);
  const [toggleLoadingId, setToggleLoadingId] = React.useState<string | null>(null);
  const [cloningId, setCloningId] = React.useState<string | null>(null);

  // Form State Buat Manual
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [durationMinutes, setDurationMinutes] = React.useState(100);
  const [twkPassingGrade, setTwkPassingGrade] = React.useState(65);
  const [tiuPassingGrade, setTiuPassingGrade] = React.useState(80);
  const [tkpPassingGrade, setTkpPassingGrade] = React.useState(166);
  const [status, setStatus] = React.useState<"DRAFT" | "PUBLISHED">("PUBLISHED");
  const [autoIncludeAllQuestions, setAutoIncludeAllQuestions] = React.useState(true);

  // Form State Impor Massal
  const [importTitle, setImportTitle] = React.useState("");
  const [importDescription, setImportDescription] = React.useState("");
  const [importJsonText, setImportJsonText] = React.useState("");
  const [importError, setImportError] = React.useState<string | null>(null);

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
      router.refresh();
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
    router.refresh();
  };

  const handleClonePackage = async (pkg: ExamPackageRowItem) => {
    setCloningId(pkg.id);
    const res = await cloneExamPackageAction(pkg.id);
    if (res.success) {
      router.refresh();
    } else {
      alert(res.error || "Gagal mengkloning paket ujian.");
    }
    setCloningId(null);
  };

  const handleImportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setImportError(null);

    let parsedQuestions: any[] = [];
    try {
      parsedQuestions = JSON.parse(importJsonText);
      if (!Array.isArray(parsedQuestions)) {
        throw new Error("Data impor harus berupa array JSON daftar butir soal.");
      }
    } catch (err) {
      setImportError(err instanceof Error ? err.message : "Format JSON tidak valid.");
      return;
    }

    setImportLoading(true);
    const payload: ImportExamPackageInput = {
      title: importTitle,
      description: importDescription.trim() || undefined,
      questions: parsedQuestions,
    };

    const res = await importExamPackageAction(payload);
    if (res.success) {
      setIsImportModalOpen(false);
      setImportTitle("");
      setImportDescription("");
      setImportJsonText("");
      router.refresh();
      if (res.packageId) {
        router.push(`/admin/paket-ujian/${res.packageId}`);
      }
    } else {
      setImportError(res.error || "Gagal mengimpor paket ujian.");
    }
    setImportLoading(false);
  };

  const loadSampleTemplate = () => {
    setImportTitle("Simulasi CAT SKD CPNS 2026 — Paket Latihan 02");
    setImportDescription("Paket latihan hasil impor terstandar 110 butir soal SKD.");
    const sample = [
      {
        number: 1,
        category: "TWK",
        topic: "Pancasila: Sila Keempat",
        difficulty: "SEDANG",
        questionText: "Contoh naskah butir soal impor...",
        explanation: "Penjelasan kunci...",
        reference: "Ketetapan MPR",
        options: [
          { label: "A", optionText: "Opsi A", isCorrect: true, scoreWeight: 0 },
          { label: "B", optionText: "Opsi B", isCorrect: false, scoreWeight: 0 },
          { label: "C", optionText: "Opsi C", isCorrect: false, scoreWeight: 0 },
          { label: "D", optionText: "Opsi D", isCorrect: false, scoreWeight: 0 },
          { label: "E", optionText: "Opsi E", isCorrect: false, scoreWeight: 0 },
        ],
      },
      {
        number: 66,
        category: "TKP",
        topic: "Pelayanan Publik",
        difficulty: "SEDANG",
        questionText: "Contoh kasus dilema pelayanan...",
        explanation: "Rasionalisasi nilai...",
        reference: "PermenPAN-RB",
        options: [
          { label: "A", optionText: "Tindakan A", isCorrect: false, scoreWeight: 5 },
          { label: "B", optionText: "Tindakan B", isCorrect: false, scoreWeight: 4 },
          { label: "C", optionText: "Tindakan C", isCorrect: false, scoreWeight: 3 },
          { label: "D", optionText: "Tindakan D", isCorrect: false, scoreWeight: 2 },
          { label: "E", optionText: "Tindakan E", isCorrect: false, scoreWeight: 1 },
        ],
      },
    ];
    setImportJsonText(JSON.stringify(sample, null, 2));
  };

  return (
    <div className="space-y-6">
      {/* Header Aksi: Buat Baru & Impor Massal */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white">Daftar Paket Simulasi Ujian</h2>
          <p className="text-xs text-slate-400">
            Kelola paket tryout, kurasi komposisi 110 butir soal, dan gandakan paket untuk peserta
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => setIsImportModalOpen(true)}
            variant="outline"
            className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 text-xs h-9 cursor-pointer"
          >
            <UploadCloud className="mr-1.5 h-4 w-4 text-amber-400" />
            Impor Paket (JSON / Spreadsheet)
          </Button>

          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs h-9 cursor-pointer"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            Buat Paket Ujian Baru
          </Button>
        </div>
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
            const isCloning = cloningId === pkg.id;

            return (
              <div
                key={pkg.id}
                className="rounded-xl border border-slate-800 bg-slate-950 p-5 flex flex-col justify-between gap-4 shadow-xs hover:border-slate-700/80 transition-all"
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
                      <span className="font-semibold text-amber-400">{pkg.questionCount}/110 Soal</span>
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

                {/* Footer Kartu: Navigasi Kurasi Soal, Kloning, & Status */}
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <Link href={`/admin/paket-ujian/${pkg.id}`} className="block w-full">
                    <Button
                      size="sm"
                      className="w-full bg-slate-900 hover:bg-slate-800 text-amber-400 border border-slate-700/80 text-xs font-semibold h-8.5 justify-between"
                    >
                      <span className="flex items-center gap-1.5">
                        <Edit className="h-3.5 w-3.5" />
                        Kelola &amp; Kurasi Soal
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>

                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={isCloning}
                      onClick={() => handleClonePackage(pkg)}
                      className="text-[11px] h-8 border-slate-800 text-slate-300 hover:bg-slate-900"
                      title="Duplikasi seluruh butir soal paket ini menjadi paket draf baru"
                    >
                      {isCloning ? (
                        <Loader2 className="h-3 w-3 animate-spin mr-1" />
                      ) : (
                        <Copy className="h-3 w-3 mr-1 text-slate-400" />
                      )}
                      Kloning
                    </Button>

                    {pkg.status === "PUBLISHED" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={isToggling}
                        onClick={() => handleToggleStatus(pkg.id, "DRAFT")}
                        className="text-[11px] h-8 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900"
                      >
                        {isToggling ? <Loader2 className="h-3 w-3 animate-spin" /> : "Tarik Draf"}
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        disabled={isToggling}
                        onClick={() => handleToggleStatus(pkg.id, "PUBLISHED")}
                        className="text-[11px] h-8 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold"
                      >
                        {isToggling ? <Loader2 className="h-3 w-3 animate-spin" /> : "Publikasikan"}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Dialog Buat Paket Baru Manual */}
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
                <label className="font-semibold text-slate-300">Deskripsi Ringkas</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Informasi tambahan peruntukan paket simulasi..."
                  rows={2}
                  className="w-full rounded-md border border-slate-800 bg-slate-900 p-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Durasi (Menit)</label>
                  <Input
                    type="number"
                    min={30}
                    max={180}
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    required
                    className="h-9 bg-slate-900 border-slate-800 text-slate-100"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Status Awal</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as "DRAFT" | "PUBLISHED")}
                    className="w-full h-9 rounded-md border border-slate-800 bg-slate-900 px-3 text-xs text-slate-100"
                  >
                    <option value="PUBLISHED">PUBLISHED (Aktif Langsung)</option>
                    <option value="DRAFT">DRAFT (Disembunyikan)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-800">
                <span className="block font-semibold text-slate-300">Ambang Batas Nilai (Passing Grade):</span>
                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400">TWK</label>
                    <Input
                      type="number"
                      value={twkPassingGrade}
                      onChange={(e) => setTwkPassingGrade(Number(e.target.value))}
                      className="h-8 bg-slate-900 border-slate-800 text-slate-100 font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400">TIU</label>
                    <Input
                      type="number"
                      value={tiuPassingGrade}
                      onChange={(e) => setTiuPassingGrade(Number(e.target.value))}
                      className="h-8 bg-slate-900 border-slate-800 text-slate-100 font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400">TKP</label>
                    <Input
                      type="number"
                      value={tkpPassingGrade}
                      onChange={(e) => setTkpPassingGrade(Number(e.target.value))}
                      className="h-8 bg-slate-900 border-slate-800 text-slate-100 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoIncludeAllQuestions}
                    onChange={(e) => setAutoIncludeAllQuestions(e.target.checked)}
                    className="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-slate-300">
                    Otomatis hubungkan {availableQuestions.length} butir bank soal aktif ke paket ini
                  </span>
                </label>
              </div>
            </div>

            <DialogFooter className="border-t border-slate-800 pt-3">
              <Button
                type="button"
                variant="outline"
                disabled={loading}
                onClick={() => setIsModalOpen(false)}
                className="border-slate-800 text-slate-300 hover:bg-slate-900 text-xs h-9"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs h-9"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  "Simpan Paket"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal Dialog Impor Massal JSON / Spreadsheet */}
      <Dialog open={isImportModalOpen} onOpenChange={(open) => !importLoading && setIsImportModalOpen(open)}>
        <DialogContent className="sm:max-w-2xl bg-slate-950 border-slate-800 text-slate-100">
          <form onSubmit={handleImportSubmit}>
            <DialogHeader>
              <DialogTitle className="text-base font-bold text-white flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-amber-400" />
                Impor Naskah Paket Soal Massal
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400">
                Unggah naskah soal lengkap (format JSON terstandar) untuk langsung membentuk paket ujian baru tanpa input satu per satu.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Judul Paket Ujian Baru</label>
                  <Input
                    value={importTitle}
                    onChange={(e) => setImportTitle(e.target.value)}
                    placeholder="Contoh: Paket Tryout SKD Akbar Batch 03"
                    required
                    className="h-8 bg-slate-900 border-slate-800 text-slate-100"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Deskripsi Singkat</label>
                  <Input
                    value={importDescription}
                    onChange={(e) => setImportDescription(e.target.value)}
                    placeholder="Keterangan tryout / sumber naskah..."
                    className="h-8 bg-slate-900 border-slate-800 text-slate-100"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="font-semibold text-slate-300">
                    Data Naskah Soal (Array JSON Terstruktur)
                  </label>
                  <button
                    type="button"
                    onClick={loadSampleTemplate}
                    className="text-amber-400 hover:text-amber-300 text-[11px] underline cursor-pointer"
                  >
                    Muat Contoh Format Template JSON
                  </button>
                </div>
                <textarea
                  value={importJsonText}
                  onChange={(e) => setImportJsonText(e.target.value)}
                  placeholder="Tempelkan array JSON butir soal di sini [ { number, category, topic, questionText, options: [...] }, ... ]"
                  rows={8}
                  required
                  className="w-full rounded-md border border-slate-800 bg-slate-900 p-2.5 font-mono text-[11px] text-slate-200 placeholder:text-slate-500 focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                />
              </div>

              {importError && (
                <div className="p-2.5 rounded bg-rose-950/40 border border-rose-800/60 text-rose-300 text-xs">
                  {importError}
                </div>
              )}
            </div>

            <DialogFooter className="border-t border-slate-800 pt-3">
              <Button
                type="button"
                variant="outline"
                disabled={importLoading}
                onClick={() => setIsImportModalOpen(false)}
                className="border-slate-800 text-slate-300 hover:bg-slate-900 text-xs h-9"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={importLoading}
                className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs h-9"
              >
                {importLoading ? (
                  <>
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                    Memproses Impor...
                  </>
                ) : (
                  <>
                    <UploadCloud className="mr-1.5 h-3.5 w-3.5" />
                    Mulai Impor Paket
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
