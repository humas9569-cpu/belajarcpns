"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { createQuestionAction, CreateQuestionInput } from "@/lib/actions/admin";
import { Loader2, Image as ImageIcon, CheckCircle2, AlertCircle } from "lucide-react";

export function QuestionForm() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  // Form State
  const [category, setCategory] = React.useState<"TWK" | "TIU" | "TKP">("TWK");
  const [topic, setTopic] = React.useState("");
  const [difficulty, setDifficulty] = React.useState<"MUDAH" | "SEDANG" | "SULIT">("SEDANG");
  const [questionText, setQuestionText] = React.useState("");
  const [imageUrl, setImageUrl] = React.useState("");
  const [imageAlt, setImageAlt] = React.useState("");
  const [explanation, setExplanation] = React.useState("");
  const [reference, setReference] = React.useState("");

  // Opsi Jawaban A - E
  const [options, setOptions] = React.useState([
    { label: "A", optionText: "", isCorrect: true, scoreWeight: 1 },
    { label: "B", optionText: "", isCorrect: false, scoreWeight: 2 },
    { label: "C", optionText: "", isCorrect: false, scoreWeight: 3 },
    { label: "D", optionText: "", isCorrect: false, scoreWeight: 4 },
    { label: "E", optionText: "", isCorrect: false, scoreWeight: 5 },
  ]);

  const handleOptionTextChange = (index: number, text: string) => {
    setOptions((prev) => {
      const next = [...prev];
      next[index].optionText = text;
      return next;
    });
  };

  const handleSetCorrect = (index: number) => {
    setOptions((prev) =>
      prev.map((opt, i) => ({
        ...opt,
        isCorrect: i === index,
      }))
    );
  };

  const handleScoreWeightChange = (index: number, weight: number) => {
    setOptions((prev) => {
      const next = [...prev];
      next[index].scoreWeight = Math.max(1, Math.min(5, weight));
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    // Validasi opsi kosong
    const emptyOption = options.find((opt) => !opt.optionText.trim());
    if (emptyOption) {
      setErrorMsg(`Pilihan jawaban opsi ${emptyOption.label} tidak boleh kosong.`);
      setLoading(false);
      return;
    }

    const payload: CreateQuestionInput = {
      category,
      topic,
      difficulty,
      questionText,
      imageUrl: imageUrl.trim() || undefined,
      imageAlt: imageAlt.trim() || undefined,
      explanation,
      reference: reference.trim() || undefined,
      options,
    };

    const res = await createQuestionAction(payload);
    if (res.success) {
      router.push("/admin/soal");
    } else {
      setErrorMsg(res.error || "Gagal menyimpan butir soal.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl text-slate-100">
      {errorMsg && (
        <div className="p-3.5 rounded-lg bg-rose-950/80 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* 1. Kategori, Topik & Kesulitan */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Rumpun Soal</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as "TWK" | "TIU" | "TKP")}
            className="w-full h-9 rounded-md bg-slate-900 border border-slate-800 px-3 text-xs text-slate-200"
          >
            <option value="TWK">TWK (Wawasan Kebangsaan)</option>
            <option value="TIU">TIU (Inteligensia Umum)</option>
            <option value="TKP">TKP (Karakteristik Pribadi)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Topik / Sub-Materi</label>
          <Input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Contoh: Silogisme / Nasionalisme"
            required
            className="h-9 text-xs bg-slate-900 border-slate-800 text-slate-100 placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Tingkat Kesulitan</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as "MUDAH" | "SEDANG" | "SULIT")}
            className="w-full h-9 rounded-md bg-slate-900 border border-slate-800 px-3 text-xs text-slate-200"
          >
            <option value="MUDAH">Mudah</option>
            <option value="SEDANG">Sedang</option>
            <option value="SULIT">Sulit</option>
          </select>
        </div>
      </div>

      {/* 2. Teks Pertanyaan */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
        <label className="text-xs font-semibold text-slate-300">
          Teks Pernyataan / Kasus Soal
        </label>
        <textarea
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          required
          rows={5}
          placeholder="Tuliskan butir soal lengkap di sini..."
          className="w-full rounded-md bg-slate-900 border border-slate-800 p-3 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
        />
      </div>

      {/* 3. Dukungan Gambar Soal (Figural / Diagram) & Live Preview */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
        <div className="flex items-center gap-2">
          <ImageIcon className="h-4 w-4 text-amber-400" />
          <span className="text-xs font-semibold text-slate-300">
            Aset Gambar Soal (Opsional — untuk Soal Figural TIU / Diagram TKP)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] text-slate-400">URL Gambar (Lokal / CDN eksternal)</label>
            <Input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://... atau /assets/soal/figural-01.png"
              className="h-9 text-xs bg-slate-900 border-slate-800 text-slate-100 placeholder:text-slate-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-slate-400">Keterangan Gambar (Alt Text)</label>
            <Input
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
              placeholder="Contoh: Diagram pola 3 kubus berputar"
              className="h-9 text-xs bg-slate-900 border-slate-800 text-slate-100 placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Live Preview Gambar */}
        {imageUrl.trim() && (
          <div className="mt-2 p-3 rounded-lg border border-slate-800 bg-slate-900 flex flex-col items-center">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">
              Pratinjau Langsung Gambar
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={imageAlt || "Pratinjau soal"}
              className="max-h-48 w-auto rounded border border-slate-700 object-contain"
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
          </div>
        )}
      </div>

      {/* 4. Opsi Pilihan Jawaban (A, B, C, D, E) */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            Opsi Pilihan Jawaban (A - E)
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {category === "TKP"
              ? "Untuk soal TKP, tentukan bobot nilai integer antara 1 sampai 5 poin untuk setiap opsi."
              : "Untuk TWK/TIU, pilih radio button pada opsi yang menjadi kunci jawaban benar (+5 poin)."}
          </p>
        </div>

        <div className="space-y-3">
          {options.map((opt, idx) => (
            <div
              key={opt.label}
              className="flex items-center gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800"
            >
              {/* Label A-E */}
              <span className="h-7 w-7 rounded-md bg-slate-800 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                {opt.label}
              </span>

              {/* Teks Opsi */}
              <Input
                value={opt.optionText}
                onChange={(e) => handleOptionTextChange(idx, e.target.value)}
                placeholder={`Teks pilihan jawaban opsi ${opt.label}...`}
                required
                className="h-9 text-xs bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500 flex-1"
              />

              {/* Penentu Kunci Jawaban / Bobot Nilai */}
              {category === "TKP" ? (
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[11px] text-slate-400">Bobot:</span>
                  <select
                    value={opt.scoreWeight}
                    onChange={(e) => handleScoreWeightChange(idx, Number(e.target.value))}
                    className="h-8 rounded bg-slate-950 border border-slate-800 text-xs px-2 text-amber-400 font-semibold"
                  >
                    {[1, 2, 3, 4, 5].map((w) => (
                      <option key={w} value={w}>
                        {w} Poin
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSetCorrect(idx)}
                  className={`h-8 px-3 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                    opt.isCorrect
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {opt.isCorrect ? "Kunci Benar (+5)" : "Pilih Kunci"}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 5. Teks Pembahasan & Rujukan */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Teks Pembahasan Mendalam (Explanation)
          </label>
          <textarea
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            required
            rows={4}
            placeholder="Jelaskan rasionalisasi kunci benar atau alasan bobot tiap opsi..."
            className="w-full rounded-md bg-slate-900 border border-slate-800 p-3 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Dasar Hukum / Sumber Rujukan (Opsional)
          </label>
          <Input
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Contoh: UU No. 20 Tahun 2023 tentang ASN"
            className="h-9 text-xs bg-slate-900 border-slate-800 text-slate-100 placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Tombol Simpan */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          className="border-slate-800 bg-slate-900 text-slate-300 text-xs h-9"
        >
          Batal
        </Button>
        <Button
          type="submit"
          disabled={loading}
          className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs h-9 px-6"
        >
          {loading ? (
            <>
              <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
              Menyimpan Butir Soal...
            </>
          ) : (
            "Simpan Butir Soal"
          )}
        </Button>
      </div>
    </form>
  );
}
