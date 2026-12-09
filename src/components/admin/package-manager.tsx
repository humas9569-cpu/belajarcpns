"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
import { cn } from "@/lib/utils";
import {
  adminButtonGhost,
  adminButtonPrimary,
  adminButtonSecondary,
  adminCard,
  adminDialog,
  adminFocus,
  adminInput,
  adminLabel,
  adminMeta,
  adminSectionTitle,
  adminTable,
  adminTd,
  adminTh,
  adminTr,
  familySwatch,
} from "@/components/admin/admin-styles";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Download,
  Plus,
  Loader2,
  Copy,
  UploadCloud,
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

// Total butir soal satu paket utuh (standar SKD).
const TOTAL_QUESTIONS = 110;

const STATUS_LABEL: Record<ExamPackageRowItem["status"], string> = {
  PUBLISHED: "Diterbitkan",
  DRAFT: "Draf",
  ARCHIVED: "Diarsipkan",
};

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
      className="rounded-[10px] border border-white/10 bg-white/[0.03] p-3"
    >
      <h4
        id={headingId}
        className={cn(
          "mb-1.5 flex items-center gap-1.5 text-sm font-medium",
          isError ? "text-kertas-gelap-gagal" : "text-kertas-gelap-teks"
        )}
      >
        <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
        {heading} ({issues.length})
      </h4>
      <ul className="max-h-40 space-y-1 overflow-y-auto pr-1 text-xs leading-relaxed text-kertas-gelap-teks-2">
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

  const renderRowActions = (pkg: ExamPackageRowItem) => {
    const isToggling = toggleLoadingId === pkg.id;
    const isCloning = cloningId === pkg.id;

    return (
      <div className="flex flex-wrap items-center gap-1">
        <Link href={`/admin/paket-ujian/${pkg.id}`} className={adminButtonSecondary}>
          Kelola soal
          <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>

        <button
          type="button"
          disabled={isCloning}
          onClick={() => handleClonePackage(pkg)}
          className={adminButtonGhost}
          title="Duplikasi seluruh butir soal paket ini menjadi paket draf baru"
        >
          {isCloning ? (
            <Loader2 className="size-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Copy className="size-4" strokeWidth={1.5} aria-hidden="true" />
          )}
          Kloning
        </button>

        {pkg.status === "PUBLISHED" ? (
          <button
            type="button"
            disabled={isToggling}
            onClick={() => handleToggleStatus(pkg.id, "DRAFT")}
            className={adminButtonGhost}
          >
            {isToggling ? (
              <Loader2 className="size-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              "Jadikan draf"
            )}
          </button>
        ) : (
          <button
            type="button"
            disabled={isToggling}
            onClick={() => handleToggleStatus(pkg.id, "PUBLISHED")}
            className={adminButtonGhost}
          >
            {isToggling ? (
              <Loader2 className="size-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              "Terbitkan"
            )}
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header aksi: buat baru dan impor */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className={adminSectionTitle}>Daftar paket</h2>
          <p className="mt-1 text-sm text-kertas-gelap-teks-2">
            Kelola paket tryout dan kurasi {TOTAL_QUESTIONS} butir soal, atau gandakan paket untuk peserta
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setIsImportModalOpen(true)} className={adminButtonSecondary}>
            <UploadCloud className="size-4" strokeWidth={1.5} aria-hidden="true" />
            Impor paket
          </button>

          <button type="button" onClick={() => setIsModalOpen(true)} className={adminButtonPrimary}>
            <Plus className="size-4" strokeWidth={1.5} aria-hidden="true" />
            Buat paket baru
          </button>
        </div>
      </div>

      {/* Daftar paket */}
      {packages.length === 0 ? (
        <div className={cn(adminCard, "p-10 text-center text-sm text-kertas-gelap-teks-2")}>
          Belum ada paket ujian. Pilih Buat paket baru atau Impor paket untuk menambahkan yang pertama.
        </div>
      ) : (
        <>
          {/* Tabel untuk layar md ke atas */}
          <div className={cn(adminCard, "hidden overflow-hidden md:block")}>
            <table className={adminTable}>
              <thead>
                <tr>
                  <th scope="col" className={adminTh}>Paket</th>
                  <th scope="col" className={adminTh}>Durasi</th>
                  <th scope="col" className={adminTh}>Soal</th>
                  <th scope="col" className={adminTh}>Ambang TWK / TIU / TKP</th>
                  <th scope="col" className={adminTh}>Sesi</th>
                  <th scope="col" className={adminTh}>Status</th>
                  <th scope="col" className={adminTh}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((pkg) => (
                  <tr key={pkg.id} className={adminTr}>
                    <td className={adminTd}>
                      <p className="font-medium text-kertas-gelap-teks">{pkg.title}</p>
                      <p className="mt-0.5 line-clamp-2 max-w-xs text-xs text-kertas-gelap-redup">
                        {pkg.description || "Belum ada deskripsi"}
                      </p>
                    </td>
                    <td className={cn(adminTd, "font-mono tabular-nums")}>{pkg.durationMinutes} menit</td>
                    <td className={cn(adminTd, "font-mono tabular-nums")}>
                      {pkg.questionCount}/{TOTAL_QUESTIONS}
                    </td>
                    <td className={cn(adminTd, "font-mono tabular-nums")}>
                      {pkg.twkPassingGrade} / {pkg.tiuPassingGrade} / {pkg.tkpPassingGrade}
                    </td>
                    <td className={cn(adminTd, "font-mono tabular-nums")}>{pkg.attemptCount}</td>
                    <td className={adminTd}>
                      <span className={pkg.status === "PUBLISHED" ? "text-kertas-gelap-teks" : "text-kertas-gelap-redup"}>
                        {STATUS_LABEL[pkg.status]}
                      </span>
                    </td>
                    <td className={adminTd}>{renderRowActions(pkg)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Daftar ringkas untuk layar kecil */}
          <ul className="space-y-3 md:hidden">
            {packages.map((pkg) => (
              <li key={pkg.id} className={cn(adminCard, "space-y-3 p-4")}>
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium leading-snug text-kertas-gelap-teks">{pkg.title}</h3>
                    <span
                      className={cn(
                        "shrink-0 text-xs",
                        pkg.status === "PUBLISHED" ? "text-kertas-gelap-teks" : "text-kertas-gelap-redup"
                      )}
                    >
                      {STATUS_LABEL[pkg.status]}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-kertas-gelap-redup">
                    {pkg.description || "Belum ada deskripsi"}
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                  <div>
                    <dt className="text-kertas-gelap-redup">Durasi</dt>
                    <dd className="font-mono tabular-nums text-kertas-gelap-teks-2">{pkg.durationMinutes} menit</dd>
                  </div>
                  <div>
                    <dt className="text-kertas-gelap-redup">Soal</dt>
                    <dd className="font-mono tabular-nums text-kertas-gelap-teks-2">
                      {pkg.questionCount}/{TOTAL_QUESTIONS}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-kertas-gelap-redup">Ambang TWK / TIU / TKP</dt>
                    <dd className="font-mono tabular-nums text-kertas-gelap-teks-2">
                      {pkg.twkPassingGrade} / {pkg.tiuPassingGrade} / {pkg.tkpPassingGrade}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-kertas-gelap-redup">Sesi</dt>
                    <dd className="font-mono tabular-nums text-kertas-gelap-teks-2">{pkg.attemptCount}</dd>
                  </div>
                </dl>

                <div className="border-t border-white/[0.06] pt-3">{renderRowActions(pkg)}</div>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Dialog buat paket baru */}
      <Dialog open={isModalOpen} onOpenChange={(open) => !loading && setIsModalOpen(open)}>
        <DialogContent className={cn(adminDialog, "sm:max-w-md")}>
          <form onSubmit={handleCreatePackage}>
            <DialogHeader>
              <DialogTitle className="text-base font-medium text-kertas-gelap-teks">Buat paket baru</DialogTitle>
              <DialogDescription className="text-sm text-kertas-gelap-teks-2">
                Atur judul, durasi, ambang kelulusan, dan hubungkan butir soal yang aktif
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4 text-sm">
              <div className="space-y-1.5">
                <label htmlFor="package-title" className={adminLabel}>Judul paket</label>
                <Input
                  id="package-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Paket simulasi SKD CPNS 2026, batch 02"
                  required
                  className={cn(adminInput, "h-10")}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="package-description" className={adminLabel}>Deskripsi singkat</label>
                <textarea
                  id="package-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Informasi tambahan tentang peruntukan paket"
                  rows={2}
                  className={cn(adminInput, "w-full p-2.5")}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="package-duration" className={adminLabel}>Durasi (menit)</label>
                  <Input
                    id="package-duration"
                    type="number"
                    min={30}
                    max={180}
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    required
                    className={cn(adminInput, "h-10 font-mono tabular-nums")}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="package-status" className={adminLabel}>Status awal</label>
                  <select
                    id="package-status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as "DRAFT" | "PUBLISHED")}
                    className={cn(adminInput, "h-10 w-full px-3")}
                  >
                    <option value="PUBLISHED">Diterbitkan (langsung aktif)</option>
                    <option value="DRAFT">Draf (disembunyikan)</option>
                  </select>
                </div>
              </div>

              <fieldset className="space-y-2 border-t border-white/[0.06] pt-4">
                <legend className={cn(adminLabel, "float-left mb-2 w-full")}>Ambang kelulusan</legend>
                <div className="clear-both grid grid-cols-3 gap-2">
                  <div className="space-y-1.5">
                    <label htmlFor="package-twk" className={adminMeta}>TWK</label>
                    <Input
                      id="package-twk"
                      type="number"
                      value={twkPassingGrade}
                      onChange={(e) => setTwkPassingGrade(Number(e.target.value))}
                      className={cn(adminInput, "h-10 font-mono tabular-nums")}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="package-tiu" className={adminMeta}>TIU</label>
                    <Input
                      id="package-tiu"
                      type="number"
                      value={tiuPassingGrade}
                      onChange={(e) => setTiuPassingGrade(Number(e.target.value))}
                      className={cn(adminInput, "h-10 font-mono tabular-nums")}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="package-tkp" className={adminMeta}>TKP</label>
                    <Input
                      id="package-tkp"
                      type="number"
                      value={tkpPassingGrade}
                      onChange={(e) => setTkpPassingGrade(Number(e.target.value))}
                      className={cn(adminInput, "h-10 font-mono tabular-nums")}
                    />
                  </div>
                </div>
              </fieldset>

              <div className="pt-1">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={autoIncludeAllQuestions}
                    onChange={(e) => setAutoIncludeAllQuestions(e.target.checked)}
                    className={cn("size-4 rounded border-white/20 bg-kertas-gelap-naik accent-kertas-gelap-teks", adminFocus)}
                  />
                  <span className="text-kertas-gelap-teks-2">
                    Hubungkan otomatis {availableQuestions.length} butir bank soal ke paket ini
                  </span>
                </label>
              </div>
            </div>

            <DialogFooter className="border-t border-white/[0.06] pt-3">
              <button type="button" disabled={loading} onClick={() => setIsModalOpen(false)} className={adminButtonSecondary}>
                Batal
              </button>
              <button type="submit" disabled={loading} className={adminButtonPrimary}>
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
                    Menyimpan
                  </>
                ) : (
                  "Simpan paket"
                )}
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog impor paket: periksa dahulu, baru simpan */}
      <Dialog open={isImportModalOpen} onOpenChange={(open) => !importLoading && setIsImportModalOpen(open)}>
        <DialogContent className={cn(adminDialog, "max-h-svh overflow-y-auto sm:max-w-2xl")}>
          <form onSubmit={handleImportSubmit}>
            <DialogHeader>
              <DialogTitle className="text-base font-medium text-kertas-gelap-teks">Impor naskah paket soal</DialogTitle>
              <DialogDescription className="text-sm text-kertas-gelap-teks-2">
                Satu berkas JSON membentuk satu paket utuh berisi {DEFAULT_PACKAGE_COMPOSITION.TWK} soal TWK,{" "}
                {DEFAULT_PACKAGE_COMPOSITION.TIU} soal TIU, dan {DEFAULT_PACKAGE_COMPOSITION.TKP} soal TKP.
                Periksa berkas lebih dahulu; paket baru dapat disimpan setelah tidak ada kesalahan.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4 text-sm">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="import-title" className={adminLabel}>
                    Judul paket
                  </label>
                  <Input
                    id="import-title"
                    value={importTitle}
                    onChange={(e) => setImportTitle(e.target.value)}
                    placeholder="Kosongkan bila judul sudah ada di berkas"
                    className={cn(adminInput, "h-10")}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="import-description" className={adminLabel}>
                    Deskripsi singkat
                  </label>
                  <Input
                    id="import-description"
                    value={importDescription}
                    onChange={(e) => setImportDescription(e.target.value)}
                    placeholder="Keterangan paket atau sumber naskah"
                    className={cn(adminInput, "h-10")}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="import-json" className={adminLabel}>
                    Isi berkas paket (JSON)
                  </label>
                  <button type="button" onClick={handleDownloadExample} className={adminButtonGhost}>
                    <Download className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    Unduh contoh JSON
                  </button>
                </div>
                <textarea
                  id="import-json"
                  value={importJsonText}
                  onChange={(e) => setImportJsonText(e.target.value)}
                  aria-describedby="import-json-hint"
                  placeholder={'Tempelkan isi berkas, misalnya { "title": "...", "questions": [ ... ] }'}
                  rows={8}
                  className={cn(adminInput, "w-full p-2.5 font-mono text-xs")}
                />
                <p id="import-json-hint" className="text-xs text-kertas-gelap-redup">
                  Berkas contoh hanya memperlihatkan format dan sengaja belum lengkap. Berkas yang sebenarnya harus
                  memuat seluruh komposisi soal; jika tidak, pemeriksaan akan menolaknya.
                </p>
              </div>

              {importError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-[10px] border border-white/10 bg-white/[0.03] p-3 text-kertas-gelap-gagal"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{importError}</span>
                </div>
              )}

              <div aria-live="polite" className="space-y-3">
                {preview && (
                  <>
                    {!isPreviewCurrent && (
                      <p className="flex items-center gap-2 rounded-[10px] border border-white/10 bg-white/[0.03] p-3 text-kertas-gelap-teks-2">
                        <AlertTriangle className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        Isi formulir berubah sejak pemeriksaan terakhir. Periksa ulang sebelum menyimpan.
                      </p>
                    )}

                    <div className={cn("space-y-3", !isPreviewCurrent && "opacity-60")}>
                      <div className="rounded-[10px] border border-white/10 bg-white/[0.03] p-3">
                        <h4 className="mb-2 font-medium text-kertas-gelap-teks">Ringkasan pemeriksaan</h4>
                        <dl className="grid grid-cols-3 gap-2">
                          {CATEGORY_ORDER.map((category) => {
                            const actual = preview.report.counts[category];
                            const expected = DEFAULT_PACKAGE_COMPOSITION[category];
                            const matches = actual === expected;
                            return (
                              <div key={category} className="rounded-lg border border-white/[0.06] p-2">
                                <dt className="flex items-center gap-1.5 font-mono text-xs text-kertas-gelap-redup">
                                  <span className={cn("size-2 rounded-[2px]", familySwatch[category])} aria-hidden="true" />
                                  {category}
                                </dt>
                                <dd className="font-mono text-sm tabular-nums text-kertas-gelap-teks">
                                  {actual} dari {expected}
                                </dd>
                                <dd
                                  className={cn(
                                    "flex items-center gap-1 text-xs",
                                    matches ? "text-kertas-gelap-lulus" : "text-kertas-gelap-gagal"
                                  )}
                                >
                                  {matches ? (
                                    <CheckCircle2 className="size-4" strokeWidth={1.5} aria-hidden="true" />
                                  ) : (
                                    <AlertCircle className="size-4" strokeWidth={1.5} aria-hidden="true" />
                                  )}
                                  {matches ? "Sesuai" : "Tidak sesuai"}
                                </dd>
                              </div>
                            );
                          })}
                        </dl>
                        <p className="mt-2 text-kertas-gelap-teks-2">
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
                          className="rounded-[10px] border border-white/10 bg-white/[0.03] p-3"
                        >
                          <h4 id="import-images-heading" className="mb-2 font-medium text-kertas-gelap-teks">
                            Gambar yang dirujuk ({preview.imageRefs.length})
                            {failedImages.size > 0 && (
                              <span className="ml-2 font-normal text-kertas-gelap-gagal">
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
                                  className={cn(
                                    "flex h-16 flex-col items-center justify-center overflow-hidden rounded-lg border bg-kertas-gelap-naik p-1",
                                    failed ? "border-kertas-gelap-gagal" : "border-white/10"
                                  )}
                                >
                                  {failed ? (
                                    <span className="flex flex-col items-center gap-0.5 text-center text-xs text-kertas-gelap-gagal">
                                      <AlertTriangle className="size-4" strokeWidth={1.5} aria-hidden="true" />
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
                                      className="h-14 w-14 rounded-sm bg-white object-contain"
                                    />
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                          {preview.imageRefs.length > MAX_THUMBNAILS && (
                            <p className="mt-2 text-xs text-kertas-gelap-redup">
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

            <DialogFooter className="border-t border-white/[0.06] pt-3">
              <button type="button" disabled={importLoading} onClick={() => setIsImportModalOpen(false)} className={adminButtonGhost}>
                Batal
              </button>
              <button
                type="button"
                disabled={importLoading || previewLoading || importJsonText.trim() === ""}
                onClick={handlePreviewImport}
                className={adminButtonSecondary}
              >
                {previewLoading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
                    Memeriksa
                  </>
                ) : (
                  "Periksa berkas"
                )}
              </button>
              <button type="submit" disabled={!canSaveImport} className={adminButtonPrimary}>
                {importLoading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
                    Menyimpan
                  </>
                ) : (
                  "Simpan paket"
                )}
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
