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
import { updateQuestionAction, UpdateQuestionInput } from "@/lib/actions/admin";
import { Loader2, Save, Image as ImageIcon, CheckCircle, Info } from "lucide-react";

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

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !loading && !open && onClose()}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-950 border-slate-800 text-slate-100 p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <DialogHeader className="border-b border-slate-850 pb-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Badge className="bg-amber-500/10 text-amber-400 border-amber-500/30 text-xs">
                  No. {question.orderIndex}
                </Badge>
                <Badge variant="outline" className="border-slate-700 text-slate-300 text-xs">
                  {question.category}
                </Badge>
                <DialogTitle className="text-base font-bold text-white">
                  Edit Butir Soal #{question.orderIndex}
                </DialogTitle>
              </div>
            </div>
            <DialogDescription className="text-xs text-slate-400 mt-1">
              Perbarui narasi soal, aset visual gambar, opsi jawaban, dan kunci pembahasan langsung di paket ini.
            </DialogDescription>
          </DialogHeader>

          {/* Form Header: Topik & Kesulitan */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="sm:col-span-2 space-y-1">
              <label className="font-semibold text-slate-300">Topik / Sub-Kompetensi</label>
              <Input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Misal: Nasionalisme Ekonomi, Silogisme, Pelayanan Publik"
                required
                className="h-8 bg-slate-900 border-slate-800 text-slate-100 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Tingkat Kesulitan</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as "MUDAH" | "SEDANG" | "SULIT")}
                className="w-full h-8 px-2.5 rounded-md bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:ring-1 focus:ring-amber-500"
              >
                <option value="MUDAH">MUDAH</option>
                <option value="SEDANG">SEDANG</option>
                <option value="SULIT">SULIT</option>
              </select>
            </div>
          </div>

          {/* Narasi Soal */}
          <div className="space-y-1 text-xs">
            <label className="font-semibold text-slate-300">Pernyataan Soal / Kasus</label>
            <textarea
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              rows={4}
              required
              placeholder="Tuliskan stimulus teks narasi atau pertanyaan soal..."
              className="w-full p-3 rounded-md bg-slate-900 border border-slate-800 text-slate-100 text-xs leading-relaxed focus:outline-hidden focus:ring-1 focus:ring-amber-500"
            />
          </div>

          {/* Aset Gambar Diagram Soal (Opsional) */}
          <div className="space-y-1 text-xs bg-slate-900/60 p-3 rounded-lg border border-slate-850">
            <div className="flex items-center justify-between">
              <label className="font-semibold text-slate-300 flex items-center gap-1.5">
                <ImageIcon className="h-3.5 w-3.5 text-amber-400" />
                URL Diagram Soal (Opsional untuk Figural TIU / Diagram TKP)
              </label>
              <span className="text-[10px] text-slate-500">Contoh: /assets/soal/figural-analogi-01.svg</span>
            </div>
            <Input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Kosongkan bila soal berbasis teks murni"
              className="h-8 bg-slate-950 border-slate-800 text-slate-100 text-xs font-mono"
            />
            {imageUrl && (
              <div className="mt-2 p-2 bg-slate-950 rounded border border-slate-800 flex items-center gap-3">
                <img src={imageUrl} alt="Pratinjau Diagram" className="h-14 max-w-[200px] object-contain rounded" />
                <span className="text-[11px] text-slate-400">Pratinjau Diagram Soal</span>
              </div>
            )}
          </div>

          {/* 5 Opsi Jawaban (A s.d. E) */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <label className="font-semibold text-slate-200">
                Pilihan Jawaban (A – E) &amp; {isTKP ? "Pembobotan Skala 1–5 Poin" : "Kunci Jawaban Benar"}
              </label>
              <span className="text-[10px] text-slate-400">
                {isTKP ? "Setiap opsi wajib memiliki bobot 1 sampai 5" : "Klik tombol 'Kunci Benar' pada opsi yang valid"}
              </span>
            </div>

            <div className="space-y-2">
              {options.map((opt) => {
                const isImageOpt = opt.optionText.startsWith("/") || opt.optionText.match(/\.(svg|png|jpg|webp)$/i);

                return (
                  <div
                    key={opt.label}
                    className={`p-2.5 rounded-lg border transition-colors flex flex-col sm:flex-row items-start sm:items-center gap-3 ${
                      !isTKP && opt.isCorrect
                        ? "bg-emerald-950/20 border-emerald-600/50"
                        : "bg-slate-900 border-slate-800"
                    }`}
                  >
                    {/* Badge Label */}
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="h-6 w-6 rounded-md bg-slate-800 border border-slate-700 font-bold text-amber-400 flex items-center justify-center text-xs">
                        {opt.label}
                      </span>
                    </div>

                    {/* Input Teks / URL Gambar Opsi */}
                    <div className="flex-1 w-full flex items-center gap-2">
                      <Input
                        value={opt.optionText}
                        onChange={(e) => handleOptionTextChange(opt.label, e.target.value)}
                        placeholder={`Teks opsi ${opt.label} atau path gambar /assets/soal/...`}
                        required
                        className="h-8 bg-slate-950 border-slate-800 text-slate-100 text-xs"
                      />
                      {isImageOpt && (
                        <div className="h-8 w-10 shrink-0 bg-slate-950 rounded border border-slate-800 p-0.5 flex items-center justify-center">
                          <img src={opt.optionText} alt={`Opsi ${opt.label}`} className="h-full object-contain" />
                        </div>
                      )}
                    </div>

                    {/* Kontrol Kunci / Bobot */}
                    <div className="shrink-0 flex items-center gap-2">
                      {isTKP ? (
                        <div className="flex items-center gap-1.5 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                          <span className="text-[10px] text-slate-400 font-medium">Bobot:</span>
                          <select
                            value={opt.scoreWeight}
                            onChange={(e) => handleScoreWeightChange(opt.label, Number(e.target.value))}
                            className="bg-transparent text-amber-400 font-bold text-xs focus:outline-hidden"
                          >
                            {[1, 2, 3, 4, 5].map((w) => (
                              <option key={w} value={w} className="bg-slate-900 text-slate-100">
                                {w} Poin
                              </option>
                            ))}
                          </select>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSetCorrect(opt.label)}
                          className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1 ${
                            opt.isCorrect
                              ? "bg-emerald-600 text-white"
                              : "bg-slate-800 text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          <CheckCircle className="h-3 w-3" />
                          {opt.isCorrect ? "Kunci Benar (+5)" : "Jadikan Kunci"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pembahasan & Referensi */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Pembahasan Bernalar</label>
              <textarea
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                rows={3}
                required
                placeholder="Uraikan penalaran kunci jawaban / rasionalisasi bobot nilai..."
                className="w-full p-2.5 rounded-md bg-slate-900 border border-slate-800 text-slate-100 text-xs leading-relaxed focus:outline-hidden focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Sumber Referensi / Dasar Hukum</label>
              <textarea
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                rows={3}
                placeholder="Rujukan undang-undang, buku pedoman, atau PermenPAN-RB..."
                className="w-full p-2.5 rounded-md bg-slate-900 border border-slate-800 text-slate-100 text-xs leading-relaxed focus:outline-hidden focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <DialogFooter className="border-t border-slate-850 pt-3">
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              onClick={onClose}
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
                <>
                  <Save className="mr-1.5 h-3.5 w-3.5" />
                  Simpan Perubahan
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
