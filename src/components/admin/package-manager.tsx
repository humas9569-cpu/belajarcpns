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
  previewImportPackageAction,
  CreatePackageInput,
} from "@/lib/actions/admin";
import { DEFAULT_PACKAGE_COMPOSITION, CATEGORY_ORDER } from "@/lib/exam-policy";
import type { AuditIssue, AuditReport } from "@/lib/validations/package-import";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Download,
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

interface ImportPreviewState {
  report: AuditReport;
  imageRefs: string[];
  /** Kunci isi formulir saat diperiksa; dipakai untuk mendeteksi perubahan sesudahnya. */
  checkedKey: string;
}

const MAX_THUMBNAILS = 48;

// Contoh hanya memperlihatkan format; sengaja tidak lengkap sehingga ditolak pada pemeriksaan komposisi.
const EXAMPLE_PACKAGE_FILE = {
  _aturan: [
    `Satu berkas mewakili satu paket utuh. Komposisi wajib: ${DEFAULT_PACKAGE_COMPOSITION.TWK} soal TWK, ${DEFAULT_PACKAGE_COMPOSITION.TIU} soal TIU, dan ${DEFAULT_PACKAGE_COMPOSITION.TKP} soal TKP.`,
    "Urutan soal di berkas bebas; sistem menyimpannya berurutan TWK, TIU, lalu TKP. Bidang number diabaikan.",
    "TWK dan TIU: tepat satu opsi bernilai isCorrect true. TKP: setiap opsi berbobot scoreWeight 1 sampai 5 dan tepat satu bernilai 5.",
    "Gambar soal atau opsi diisi dengan jalur /assets/soal/nama-berkas.svg (atau png, jpg, jpeg, webp) atau URL https. Isi imageAlt untuk soal bergambar.",
    "Contoh ini hanya memperlihatkan format dan belum memenuhi komposisi, sehingga akan ditolak saat diperiksa.",
  ],
  title: "Contoh Format Paket Soal",
  description: "Berkas contoh format impor.",
  questions: [
    {
      category: "TWK",
      topic: "Contoh topik TWK",
      difficulty: "SEDANG",
      questionText: "Contoh format soal TWK dengan satu kunci jawaban.",
      explanation: "Contoh pembahasan yang menjelaskan alasan kunci jawaban.",
      reference: "Contoh rujukan",
      options: [
        { label: "A", optionText: "Contoh opsi A", isCorrect: false },
        { label: "B", optionText: "Contoh opsi B", isCorrect: true },
        { label: "C", optionText: "Contoh opsi C", isCorrect: false },
        { label: "D", optionText: "Contoh opsi D", isCorrect: false },
        { label: "E", optionText: "Contoh opsi E", isCorrect: false },
      ],
    },
    {
      category: "TIU",
      topic: "Contoh topik figural",
      difficulty: "SEDANG",
      questionText: "Contoh format soal figural: pilih gambar yang melengkapi pola.",
      imageUrl: "/assets/soal/figural-analogi-01.svg",
      imageAlt: "Contoh diagram pola figural yang menjadi bahan soal.",
      explanation: "Contoh pembahasan yang menjelaskan pola pada gambar.",
      options: [
        { label: "A", optionText: "/assets/soal/figural-analogi-01-opt-a.svg", isCorrect: false },
        { label: "B", optionText: "/assets/soal/figural-analogi-01-opt-b.svg", isCorrect: false },
        { label: "C", optionText: "/assets/soal/figural-analogi-01-opt-c.svg", isCorrect: true },
        { label: "D", optionText: "/assets/soal/figural-analogi-01-opt-d.svg", isCorrect: false },
        { label: "E", optionText: "/assets/soal/figural-analogi-01-opt-e.svg", isCorrect: false },
      ],
    },
    {
      category: "TKP",
      topic: "Contoh topik TKP",
      difficulty: "SEDANG",
      questionText: "Contoh format soal TKP dengan lima bobot berbeda.",
      explanation: "Contoh pembahasan yang menjelaskan urutan bobot jawaban.",
      options: [
        { label: "A", optionText: "Contoh tindakan A", scoreWeight: 3 },
        { label: "B", optionText: "Contoh tindakan B", scoreWeight: 5 },
        { label: "C", optionText: "Contoh tindakan C", scoreWeight: 1 },
        { label: "D", optionText: "Contoh tindakan D", scoreWeight: 4 },
        { label: "E", optionText: "Contoh tindakan E", scoreWeight: 2 },
      ],
    },
  ],
};

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Larik soal dibungkus dengan judul dari formulir; berkas berbentuk objek tetap menjadi acuan,
// kecuali judul/deskripsi di formulir diisi (menimpa).
function buildImportPayload(parsed: unknown, title: string, description: string): unknown {
  const trimmedTitle = title.trim();
  const trimmedDescription = description.trim();
  if (Array.isArray(parsed)) {
    return {
      title: trimmedTitle,
      description: trimmedDescription || undefined,
      questions: parsed,
    };
  }
  if (isPlainRecord(parsed)) {
    return {
      ...parsed,
      ...(trimmedTitle ? { title: trimmedTitle } : {}),
      ...(trimmedDescription ? { description: trimmedDescription } : {}),
    };
  }
  return parsed;
}

function IssueList({
  heading,
  issues,
  tone,
}: {
  heading: string;
  issues: AuditIssue[];
  tone: "error" | "warning";
}) {
  const headingId = React.useId();
  if (issues.length === 0) return null;
  const isError = tone === "error";
  const Icon = isError ? AlertCircle : AlertTriangle;
  return (
    <section
      aria-labelledby={headingId}
      className={`rounded-md border p-2.5 ${
        isError
          ? "border-rose-800/60 bg-rose-950/40 text-rose-200"
          : "border-amber-800/60 bg-amber-950/30 text-amber-200"
      }`}
    >
      <h4 id={headingId} className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        {heading} ({issues.length})
      </h4>
      <ul className="max-h-40 space-y-1 overflow-y-auto pr-1 text-[11px] leading-relaxed">
        {issues.map((issue, position) => (
          <li key={`${issue.code}-${issue.questionIndex ?? "paket"}-${position}`}>{issue.message}</li>
        ))}
      </ul>
    </section>
  );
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
  const [previewLoading, setPreviewLoading] = React.useState(false);
  const [preview, setPreview] = React.useState<ImportPreviewState | null>(null);
  const [failedImages, setFailedImages] = React.useState<ReadonlySet<string>>(new Set());

  // Preview hanya sah selama isi formulir sama persis dengan saat diperiksa.
  const currentImportKey = JSON.stringify([importTitle, importDescription, importJsonText]);
  const isPreviewCurrent = preview !== null && preview.checkedKey === currentImportKey;
  const canSaveImport =
    isPreviewCurrent && preview.report.errors.length === 0 && !importLoading && !previewLoading;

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

  const parseImportText = (): { value: unknown } | null => {
    try {
      const value: unknown = JSON.parse(importJsonText);
      return { value };
    } catch (err) {
      setImportError(
        `Format JSON tidak valid: ${err instanceof Error ? err.message : "berkas tidak dapat dibaca."}`
      );
      return null;
    }
  };

  const handlePreviewImport = async () => {
    setImportError(null);
    const parsed = parseImportText();
    if (parsed === null) return;

    const checkedKey = currentImportKey;
    setPreviewLoading(true);
    try {
      const res = await previewImportPackageAction(
        buildImportPayload(parsed.value, importTitle, importDescription)
      );
      if (res.success && res.report) {
        setPreview({ report: res.report, imageRefs: res.imageRefs ?? [], checkedKey });
        setFailedImages(new Set());
      } else {
        setPreview(null);
        setImportError(res.error || "Gagal memeriksa berkas paket.");
      }
    } catch {
      setPreview(null);
      setImportError("Pemeriksaan gagal dijalankan. Periksa koneksi lalu coba lagi.");
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleImportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSaveImport || !preview) return;
    setImportError(null);

    const parsed = parseImportText();
    if (parsed === null) return;

    setImportLoading(true);
    try {
      const res = await importExamPackageAction(
        buildImportPayload(parsed.value, importTitle, importDescription)
      );
      if (res.success) {
        setIsImportModalOpen(false);
        setImportTitle("");
        setImportDescription("");
        setImportJsonText("");
        setPreview(null);
        router.refresh();
        if (res.packageId) {
          router.push(`/admin/paket-ujian/${res.packageId}`);
        }
      } else {
        // Server memeriksa ulang; bila menolak, tampilkan laporannya sebagai pengganti pratinjau lama.
        if (res.report) {
          setPreview({ report: res.report, imageRefs: preview.imageRefs, checkedKey: preview.checkedKey });
        }
        setImportError(res.error || "Gagal mengimpor paket ujian.");
      }
    } catch {
      setImportError("Penyimpanan gagal dijalankan. Periksa koneksi lalu coba lagi.");
    } finally {
      setImportLoading(false);
    }
  };

  const handleDownloadExample = () => {
    const blob = new Blob([JSON.stringify(EXAMPLE_PACKAGE_FILE, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "contoh-paket-soal.json";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const markImageFailed = (ref: string) => {
    setFailedImages((prev) => new Set(prev).add(ref));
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

      {/* Modal Dialog Impor Massal JSON: periksa dahulu, baru simpan */}
      <Dialog open={isImportModalOpen} onOpenChange={(open) => !importLoading && setIsImportModalOpen(open)}>
        <DialogContent className="max-h-svh overflow-y-auto sm:max-w-2xl bg-slate-950 border-slate-800 text-slate-100">
          <form onSubmit={handleImportSubmit}>
            <DialogHeader>
              <DialogTitle className="text-base font-bold text-white flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-amber-400" aria-hidden="true" />
                Impor Naskah Paket Soal
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400">
                Satu berkas JSON membentuk satu paket utuh berisi {DEFAULT_PACKAGE_COMPOSITION.TWK} soal TWK,{" "}
                {DEFAULT_PACKAGE_COMPOSITION.TIU} soal TIU, dan {DEFAULT_PACKAGE_COMPOSITION.TKP} soal TKP.
                Periksa berkas lebih dahulu; paket baru dapat disimpan setelah tidak ada kesalahan.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="import-title" className="font-semibold text-slate-300">
                    Judul paket
                  </label>
                  <Input
                    id="import-title"
                    value={importTitle}
                    onChange={(e) => setImportTitle(e.target.value)}
                    placeholder="Kosongkan bila judul sudah ada di berkas"
                    className="h-8 bg-slate-900 border-slate-800 text-slate-100"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="import-description" className="font-semibold text-slate-300">
                    Deskripsi singkat
                  </label>
                  <Input
                    id="import-description"
                    value={importDescription}
                    onChange={(e) => setImportDescription(e.target.value)}
                    placeholder="Keterangan paket atau sumber naskah"
                    className="h-8 bg-slate-900 border-slate-800 text-slate-100"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="import-json" className="font-semibold text-slate-300">
                    Isi berkas paket (JSON)
                  </label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleDownloadExample}
                    className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-slate-100 text-[11px]"
                  >
                    <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                    Unduh contoh JSON
                  </Button>
                </div>
                <textarea
                  id="import-json"
                  value={importJsonText}
                  onChange={(e) => setImportJsonText(e.target.value)}
                  aria-describedby="import-json-hint"
                  placeholder={'Tempelkan isi berkas, misalnya { "title": "...", "questions": [ ... ] }'}
                  rows={8}
                  className="w-full rounded-md border border-slate-800 bg-slate-900 p-2.5 font-mono text-[11px] text-slate-200 placeholder:text-slate-500 focus:outline-hidden focus:ring-1 focus:ring-amber-500 focus-visible:ring-2 focus-visible:ring-amber-500"
                />
                <p id="import-json-hint" className="text-[11px] text-slate-400">
                  Berkas contoh hanya memperlihatkan format dan sengaja belum lengkap. Berkas yang sebenarnya harus
                  memuat seluruh komposisi soal; jika tidak, pemeriksaan akan menolaknya.
                </p>
              </div>

              {importError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-2.5 rounded bg-rose-950/40 border border-rose-800/60 text-rose-300 text-xs"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{importError}</span>
                </div>
              )}

              <div aria-live="polite" className="space-y-3">
                {preview && (
                  <>
                    {!isPreviewCurrent && (
                      <p className="flex items-center gap-1.5 rounded border border-slate-700 bg-slate-900 p-2.5 text-slate-300">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                        Isi formulir berubah sejak pemeriksaan terakhir. Periksa ulang sebelum menyimpan.
                      </p>
                    )}

                    <div className={`space-y-3 ${isPreviewCurrent ? "" : "opacity-60"}`}>
                      <div className="rounded-md border border-slate-800 bg-slate-900 p-2.5">
                        <h4 className="mb-2 font-semibold text-slate-200">Ringkasan pemeriksaan</h4>
                        <dl className="grid grid-cols-3 gap-2">
                          {CATEGORY_ORDER.map((category) => {
                            const actual = preview.report.counts[category];
                            const expected = DEFAULT_PACKAGE_COMPOSITION[category];
                            const matches = actual === expected;
                            return (
                              <div key={category} className="rounded border border-slate-800 p-2">
                                <dt className="text-[11px] text-slate-400">{category}</dt>
                                <dd className="font-mono text-sm text-slate-100">
                                  {actual} dari {expected}
                                </dd>
                                <dd
                                  className={`flex items-center gap-1 text-[11px] ${
                                    matches ? "text-emerald-400" : "text-rose-300"
                                  }`}
                                >
                                  {matches ? (
                                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                  ) : (
                                    <AlertCircle className="h-3 w-3" aria-hidden="true" />
                                  )}
                                  {matches ? "Sesuai" : "Tidak sesuai"}
                                </dd>
                              </div>
                            );
                          })}
                        </dl>
                        <p className="mt-2 text-slate-300">
                          Total {preview.report.total} soal, {preview.report.errors.length} kesalahan,{" "}
                          {preview.report.warnings.length} peringatan.
                          {preview.report.errors.length === 0
                            ? " Berkas siap disimpan sebagai paket draf."
                            : " Perbaiki kesalahan lalu periksa ulang."}
                        </p>
                      </div>

                      <IssueList heading="Kesalahan" issues={preview.report.errors} tone="error" />
                      <IssueList heading="Peringatan" issues={preview.report.warnings} tone="warning" />

                      {preview.imageRefs.length > 0 && (
                        <section
                          aria-labelledby="import-images-heading"
                          className="rounded-md border border-slate-800 bg-slate-900 p-2.5"
                        >
                          <h4 id="import-images-heading" className="mb-2 font-semibold text-slate-200">
                            Gambar yang dirujuk ({preview.imageRefs.length})
                            {failedImages.size > 0 && (
                              <span className="ml-2 font-normal text-rose-300">
                                {failedImages.size} gagal dimuat
                              </span>
                            )}
                          </h4>
                          <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                            {preview.imageRefs.slice(0, MAX_THUMBNAILS).map((ref) => {
                              const failed = failedImages.has(ref);
                              return (
                                <li
                                  key={ref}
                                  className={`flex h-16 flex-col items-center justify-center overflow-hidden rounded border bg-white p-1 ${
                                    failed ? "border-rose-600" : "border-slate-700"
                                  }`}
                                >
                                  {failed ? (
                                    <span className="flex flex-col items-center gap-0.5 text-center text-[10px] text-rose-700">
                                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                                      Gagal dimuat
                                    </span>
                                  ) : (
                                    // eslint-disable-next-line @next/next/no-img-element -- pratinjau aset impor dari jalur lokal atau HTTPS yang sudah divalidasi
                                    <img
                                      src={ref}
                                      alt={`Pratinjau ${ref}`}
                                      width={56}
                                      height={56}
                                      loading="lazy"
                                      onError={() => markImageFailed(ref)}
                                      className="h-14 w-14 object-contain"
                                    />
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                          {preview.imageRefs.length > MAX_THUMBNAILS && (
                            <p className="mt-2 text-[11px] text-slate-400">
                              dan {preview.imageRefs.length - MAX_THUMBNAILS} gambar lainnya tidak ditampilkan.
                            </p>
                          )}
                        </section>
                      )}
                    </div>
                  </>
                )}
              </div>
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
                type="button"
                variant="outline"
                disabled={importLoading || previewLoading || importJsonText.trim() === ""}
                onClick={handlePreviewImport}
                className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-slate-100 text-xs h-9"
              >
                {previewLoading ? (
                  <>
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Memeriksa...
                  </>
                ) : (
                  "Periksa berkas"
                )}
              </Button>
              <Button
                type="submit"
                disabled={!canSaveImport}
                className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs h-9"
              >
                {importLoading ? (
                  <>
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <UploadCloud className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                    Simpan paket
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
