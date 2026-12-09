"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  adminButtonPrimary,
  adminButtonSecondary,
  adminCard,
  adminInput,
  adminLabel,
  adminSectionTitle,
} from "@/components/admin/admin-styles";
import { createQuestionAction, CreateQuestionInput } from "@/lib/actions/admin";
import { Loader2, CheckCircle2 } from "lucide-react";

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

  const selectClass = cn(adminInput, "h-10 w-full px-3");
  const textareaClass = cn(adminInput, "w-full p-3 leading-relaxed");
  const panel = cn(adminCard, "p-4");

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl space-y-6 text-kertas-gelap-teks">
      {errorMsg && (
        <div
          role="alert"
          className="rounded-[10px] border border-white/10 bg-white/[0.03] p-3 text-sm text-kertas-gelap-gagal"
        >
          {errorMsg}
        </div>
      )}

      {/* 1. Rumpun, topik, dan kesulitan */}
      <div className={cn(panel, "grid grid-cols-1 gap-4 sm:grid-cols-3")}>
        <div className="space-y-1.5">
          <label htmlFor="soal-rumpun" className={adminLabel}>Rumpun soal</label>
          <select
            id="soal-rumpun"
            value={category}
            onChange={(e) => setCategory(e.target.value as "TWK" | "TIU" | "TKP")}
            className={selectClass}
          >
            <option value="TWK">TWK (Wawasan Kebangsaan)</option>
            <option value="TIU">TIU (Inteligensia Umum)</option>
            <option value="TKP">TKP (Karakteristik Pribadi)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="soal-topik" className={adminLabel}>Topik atau submateri</label>
          <Input
            id="soal-topik"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Contoh: Silogisme atau Nasionalisme"
            required
            className={cn(adminInput, "h-10")}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="soal-kesulitan" className={adminLabel}>Tingkat kesulitan</label>
          <select
            id="soal-kesulitan"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as "MUDAH" | "SEDANG" | "SULIT")}
            className={selectClass}
          >
            <option value="MUDAH">Mudah</option>
            <option value="SEDANG">Sedang</option>
            <option value="SULIT">Sulit</option>
          </select>
        </div>
      </div>

      {/* 2. Teks pertanyaan */}
      <div className={cn(panel, "space-y-1.5")}>
        <label htmlFor="soal-teks" className={adminLabel}>Teks pernyataan atau kasus soal</label>
        <textarea
          id="soal-teks"
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          required
          rows={5}
          placeholder="Tuliskan butir soal lengkap di sini"
          className={textareaClass}
        />
      </div>

      {/* 3. Gambar soal (figural atau diagram) dan pratinjau */}
      <div className={cn(panel, "space-y-3")}>
        <div>
          <h2 className={adminSectionTitle}>Gambar soal</h2>
          <p className="mt-0.5 text-sm text-kertas-gelap-teks-2">
            Opsional, untuk soal figural TIU atau diagram TKP
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="soal-gambar-url" className={adminLabel}>URL gambar (lokal atau CDN eksternal)</label>
            <Input
              id="soal-gambar-url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://... atau /assets/soal/figural-01.png"
              className={cn(adminInput, "h-10")}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="soal-gambar-alt" className={adminLabel}>Keterangan gambar (teks alternatif)</label>
            <Input
              id="soal-gambar-alt"
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
              placeholder="Contoh: Diagram pola 3 kubus berputar"
              className={cn(adminInput, "h-10")}
            />
          </div>
        </div>

        {imageUrl.trim() && (
          <div className="mt-2 flex flex-col items-center rounded-[10px] border border-white/10 bg-kertas-gelap-naik p-3">
            <span className="mb-2 text-xs text-kertas-gelap-redup">Pratinjau gambar</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={imageAlt || "Pratinjau soal"}
              className="max-h-48 w-auto rounded border border-white/10 object-contain"
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
          </div>
        )}
      </div>

      {/* 4. Opsi jawaban A sampai E */}
      <div className={cn(panel, "space-y-4")}>
        <div>
          <h2 className={adminSectionTitle}>Opsi jawaban (A sampai E)</h2>
          <p className="mt-0.5 text-sm text-kertas-gelap-teks-2">
            {category === "TKP"
              ? "Untuk soal TKP, tentukan bobot nilai bulat 1 sampai 5 poin pada setiap opsi."
              : "Untuk TWK dan TIU, pilih opsi yang menjadi kunci jawaban benar (+5 poin)."}
          </p>
        </div>

        <div className="space-y-3">
          {options.map((opt, idx) => (
            <div
              key={opt.label}
              className="flex flex-col gap-3 rounded-[10px] border border-white/[0.06] bg-kertas-gelap-naik p-3 sm:flex-row sm:items-center"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-white/10 font-mono text-sm text-kertas-gelap-teks">
                {opt.label}
              </span>

              <Input
                value={opt.optionText}
                onChange={(e) => handleOptionTextChange(idx, e.target.value)}
                placeholder={`Teks pilihan jawaban opsi ${opt.label}`}
                aria-label={`Teks opsi ${opt.label}`}
                required
                className={cn(adminInput, "h-10 flex-1 bg-kertas-gelap-latar")}
              />

              {category === "TKP" ? (
                <div className="flex shrink-0 items-center gap-2">
                  <label htmlFor={`soal-bobot-${opt.label}`} className="text-sm text-kertas-gelap-teks-2">
                    Bobot
                  </label>
                  <select
                    id={`soal-bobot-${opt.label}`}
                    value={opt.scoreWeight}
                    onChange={(e) => handleScoreWeightChange(idx, Number(e.target.value))}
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
                  onClick={() => handleSetCorrect(idx)}
                  aria-pressed={opt.isCorrect}
                  className={cn(
                    adminButtonSecondary,
                    "shrink-0",
                    opt.isCorrect && "border-kertas-gelap-lulus/40 text-kertas-gelap-lulus"
                  )}
                >
                  <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                  {opt.isCorrect ? "Kunci benar (+5)" : "Pilih kunci"}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 5. Pembahasan dan rujukan */}
      <div className={cn(panel, "space-y-4")}>
        <div className="space-y-1.5">
          <label htmlFor="soal-pembahasan" className={adminLabel}>Pembahasan</label>
          <textarea
            id="soal-pembahasan"
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            required
            rows={4}
            placeholder="Jelaskan alasan kunci jawaban atau bobot tiap opsi"
            className={textareaClass}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="soal-rujukan" className={adminLabel}>Dasar hukum atau sumber rujukan (opsional)</label>
          <Input
            id="soal-rujukan"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Contoh: UU No. 20 Tahun 2023 tentang ASN"
            className={cn(adminInput, "h-10")}
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <button type="button" onClick={() => router.back()} className={adminButtonSecondary}>
          Batal
        </button>
        <button type="submit" disabled={loading} className={cn(adminButtonPrimary, "px-6")}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
              Menyimpan
            </>
          ) : (
            "Simpan butir soal"
          )}
        </button>
      </div>
    </form>
  );
}
