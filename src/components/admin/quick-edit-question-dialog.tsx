"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  adminButtonPrimary,
  adminButtonSecondary,
  adminDialog,
  adminInput,
  adminLabel,
  adminMeta,
  familySwatch,
} from "@/components/admin/admin-styles";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { updateQuestionAction, UpdateQuestionInput } from "@/lib/actions/admin";
import { Loader2, CheckCircle } from "lucide-react";

export interface EditableQuestion {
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
    id?: string;
    label: string; // A, B, C, D, E
    optionText: string;
    isCorrect?: boolean;
    scoreWeight?: number;
  }[];
}

interface QuickEditQuestionDialogProps {
  question: EditableQuestion | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function QuickEditQuestionDialog({
  question,
  isOpen,
  onClose,
  onSuccess,
}: QuickEditQuestionDialogProps) {
  const [loading, setLoading] = React.useState(false);
  const [topic, setTopic] = React.useState("");
  const [difficulty, setDifficulty] = React.useState<"MUDAH" | "SEDANG" | "SULIT">("SEDANG");
  const [questionText, setQuestionText] = React.useState("");
  const [imageUrl, setImageUrl] = React.useState("");
  const [explanation, setExplanation] = React.useState("");
  const [reference, setReference] = React.useState("");
  const [options, setOptions] = React.useState<
    { label: string; optionText: string; isCorrect: boolean; scoreWeight: number }[]
  >([]);

  React.useEffect(() => {
    if (question) {
      setTopic(question.topic);
      setDifficulty(question.difficulty);
      setQuestionText(question.questionText);
      setImageUrl(question.imageUrl || "");
      setExplanation(question.explanation);
      setReference(question.reference || "");

      const sortedOpts = ["A", "B", "C", "D", "E"].map((lbl) => {
        const found = question.options.find((o) => o.label === lbl);
        return {
          label: lbl,
          optionText: found ? found.optionText : "",
          isCorrect: found ? Boolean(found.isCorrect) : lbl === "A",
          scoreWeight: found ? found.scoreWeight ?? 1 : 1,
        };
      });
      setOptions(sortedOpts);
    }
  }, [question]);

  if (!question) return null;

  const isTKP = question.category === "TKP";

  const handleOptionTextChange = (label: string, text: string) => {
    setOptions((prev) =>
      prev.map((o) => (o.label === label ? { ...o, optionText: text } : o))
    );
  };

  const handleSetCorrect = (label: string) => {
    setOptions((prev) =>
      prev.map((o) => ({
        ...o,
        isCorrect: o.label === label,
      }))
    );
  };

  const handleScoreWeightChange = (label: string, weight: number) => {
    setOptions((prev) =>
      prev.map((o) => (o.label === label ? { ...o, scoreWeight: weight } : o))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload: UpdateQuestionInput = {
      id: question.id,
      category: question.category,
      topic: topic.trim(),
      difficulty,
      questionText: questionText.trim(),
      imageUrl: imageUrl.trim() || null,
      explanation: explanation.trim(),
      reference: reference.trim() || null,
      options: options.map((opt) => ({
        label: opt.label,
        optionText: opt.optionText.trim(),
        isCorrect: !isTKP ? opt.isCorrect : false,
        scoreWeight: isTKP ? opt.scoreWeight : 0,
      })),
    };

    const res = await updateQuestionAction(payload);
    if (res.success) {
      onClose();
      if (onSuccess) onSuccess();
    } else {
      alert(res.error || "Gagal menyimpan perubahan butir soal.");
    }
    setLoading(false);
  };

  const textareaClass = cn(adminInput, "w-full p-3 leading-relaxed");

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !loading && !open && onClose()}>
      <DialogContent className={cn(adminDialog, "max-h-[90vh] overflow-y-auto p-6 sm:max-w-3xl")}>
        <form onSubmit={handleSubmit} className="space-y-5">
          <DialogHeader className="border-b border-white/[0.06] pb-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2">
                <span
                  className={cn("size-2 rounded-[2px]", familySwatch[question.category])}
                  aria-hidden="true"
                />
                <span className={adminMeta}>{question.category}</span>
              </span>
              <DialogTitle className="text-base font-medium text-kertas-gelap-teks">
                Edit butir soal <span className="font-mono tabular-nums">#{question.orderIndex}</span>
              </DialogTitle>
            </div>
            <DialogDescription className="mt-1 text-sm text-kertas-gelap-teks-2">
              Perbarui teks soal, gambar, opsi jawaban, dan pembahasan langsung di paket ini.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="edit-topik" className={adminLabel}>Topik atau subkompetensi</label>
              <Input
                id="edit-topik"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Misalnya: Nasionalisme ekonomi, silogisme, pelayanan publik"
                required
                className={cn(adminInput, "h-10")}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="edit-kesulitan" className={adminLabel}>Tingkat kesulitan</label>
              <select
                id="edit-kesulitan"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as "MUDAH" | "SEDANG" | "SULIT")}
                className={cn(adminInput, "h-10 w-full px-3")}
              >
                <option value="MUDAH">Mudah</option>
                <option value="SEDANG">Sedang</option>
                <option value="SULIT">Sulit</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="edit-teks" className={adminLabel}>Pernyataan atau kasus soal</label>
            <textarea
              id="edit-teks"
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              rows={4}
              required
              placeholder="Tuliskan teks stimulus atau pertanyaan soal"
              className={textareaClass}
            />
          </div>

          <div className="space-y-1.5 rounded-[10px] border border-white/[0.06] bg-white/[0.02] p-3">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <label htmlFor="edit-gambar" className={adminLabel}>
                URL diagram soal (opsional, untuk figural TIU atau diagram TKP)
              </label>
              <span className={adminMeta}>/assets/soal/figural-analogi-01.svg</span>
            </div>
            <Input
              id="edit-gambar"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Kosongkan bila soal berupa teks murni"
              className={cn(adminInput, "h-10 font-mono")}
            />
            {imageUrl && (
              <div className="mt-2 flex items-center gap-3 rounded-lg border border-white/10 bg-kertas-gelap-naik p-2">
                <img src={imageUrl} alt="Pratinjau diagram" className="h-14 max-w-[200px] rounded object-contain" />
                <span className="text-xs text-kertas-gelap-redup">Pratinjau diagram soal</span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className={adminLabel}>
                Pilihan jawaban (A sampai E) dan {isTKP ? "bobot skala 1 sampai 5 poin" : "kunci jawaban benar"}
              </span>
              <span className="text-xs text-kertas-gelap-redup">
                {isTKP ? "Setiap opsi wajib memiliki bobot 1 sampai 5" : "Pilih opsi yang menjadi kunci benar"}
              </span>
            </div>

            <div className="space-y-2">
              {options.map((opt) => {
                const isImageOpt = opt.optionText.startsWith("/") || opt.optionText.match(/\.(svg|png|jpg|webp)$/i);

                return (
                  <div
                    key={opt.label}
                    className={cn(
                      "flex flex-col items-start gap-3 rounded-[10px] border p-2.5 sm:flex-row sm:items-center",
                      !isTKP && opt.isCorrect
                        ? "border-kertas-gelap-lulus/40 bg-white/[0.03]"
                        : "border-white/[0.06] bg-kertas-gelap-naik"
                    )}
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-white/10 font-mono text-sm text-kertas-gelap-teks">
                      {opt.label}
                    </span>

                    <div className="flex w-full flex-1 items-center gap-2">
                      <Input
                        value={opt.optionText}
                        onChange={(e) => handleOptionTextChange(opt.label, e.target.value)}
                        placeholder={`Teks opsi ${opt.label} atau path gambar /assets/soal/...`}
                        aria-label={`Teks opsi ${opt.label}`}
                        required
                        className={cn(adminInput, "h-10 bg-kertas-gelap-latar")}
                      />
                      {isImageOpt && (
                        <div className="flex h-10 w-12 shrink-0 items-center justify-center rounded border border-white/10 bg-kertas-gelap-latar p-0.5">
                          <img src={opt.optionText} alt={`Opsi ${opt.label}`} className="h-full object-contain" />
                        </div>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {isTKP ? (
                        <div className="flex items-center gap-2">
                          <label htmlFor={`edit-bobot-${opt.label}`} className="text-sm text-kertas-gelap-teks-2">
                            Bobot
                          </label>
                          <select
                            id={`edit-bobot-${opt.label}`}
                            value={opt.scoreWeight}
                            onChange={(e) => handleScoreWeightChange(opt.label, Number(e.target.value))}
                            className={cn(adminInput, "h-10 bg-kertas-gelap-latar px-2 font-mono tabular-nums")}
                          >
                            {[1, 2, 3, 4, 5].map((w) => (
                              <option key={w} value={w}>
                                {w} poin
                              </option>
                            ))}
                          </select>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSetCorrect(opt.label)}
                          aria-pressed={opt.isCorrect}
                          className={cn(
                            adminButtonSecondary,
                            "h-9",
                            opt.isCorrect && "border-kertas-gelap-lulus/40 text-kertas-gelap-lulus"
                          )}
                        >
                          <CheckCircle className="h-4 w-4" strokeWidth={1.5} />
                          {opt.isCorrect ? "Kunci benar (+5)" : "Jadikan kunci"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="edit-pembahasan" className={adminLabel}>Pembahasan</label>
              <textarea
                id="edit-pembahasan"
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                rows={3}
                required
                placeholder="Uraikan penalaran kunci jawaban atau alasan bobot nilai"
                className={textareaClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="edit-rujukan" className={adminLabel}>Sumber rujukan atau dasar hukum</label>
              <textarea
                id="edit-rujukan"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                rows={3}
                placeholder="Undang-undang, buku pedoman, atau PermenPAN-RB"
                className={textareaClass}
              />
            </div>
          </div>

          <DialogFooter className="border-t border-white/[0.06] pt-3">
            <button type="button" disabled={loading} onClick={onClose} className={adminButtonSecondary}>
              Batal
            </button>
            <button type="submit" disabled={loading} className={adminButtonPrimary}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                  Menyimpan
                </>
              ) : (
                "Simpan perubahan"
              )}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
