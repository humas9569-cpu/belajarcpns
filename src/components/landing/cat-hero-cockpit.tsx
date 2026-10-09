"use client";

import * as React from "react";
import { Clock, CheckCircle2, ShieldCheck, RefreshCw, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SampleQuestion {
  category: "TWK" | "TIU" | "TKP";
  categoryLabel: string;
  badgeClass: string;
  orderNumber: number;
  questionText: string;
  options: {
    label: string;
    text: string;
    weightTKP?: number;
  }[];
}

const sampleQuestions: Record<"TWK" | "TIU" | "TKP", SampleQuestion> = {
  TWK: {
    category: "TWK",
    categoryLabel: "Tes Wawasan Kebangsaan",
    badgeClass: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    orderNumber: 14,
    questionText:
      "Penerapan asas keterbukaan dan kepastian hukum dalam penyelenggaraan pelayanan publik di instansi pemerintah merupakan manifestasi nyata dari nilai Pancasila sila ke...",
    options: [
      { label: "A", text: "Ketuhanan Yang Maha Esa" },
      { label: "B", text: "Kemanusiaan yang Adil dan Beradab" },
      { label: "C", text: "Persatuan Indonesia" },
      { label: "D", text: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan" },
      { label: "E", text: "Keadilan Sosial bagi Seluruh Rakyat Indonesia" },
    ],
  },
  TIU: {
    category: "TIU",
    categoryLabel: "Tes Inteligensia Umum",
    badgeClass: "bg-teal-500/20 text-teal-300 border-teal-500/30",
    orderNumber: 42,
    questionText:
      "Semua aparatur yang berintegritas menolak gratifikasi. Sebagian petugas pelayanan perizinan menerima parcel hari raya dari pemohon izin. Kesimpulan yang tepat adalah...",
    options: [
      { label: "A", text: "Semua petugas pelayanan perizinan bukan aparatur berintegritas." },
      { label: "B", text: "Sebagian petugas pelayanan perizinan bukan aparatur yang berintegritas." },
      { label: "C", text: "Sebagian aparatur yang berintegritas bekerja di pelayanan perizinan." },
      { label: "D", text: "Tidak ada petugas pelayanan perizinan yang menolak gratifikasi." },
      { label: "E", text: "Parcel hari raya bukan termasuk bentuk gratifikasi kedinasan." },
    ],
  },
  TKP: {
    category: "TKP",
    categoryLabel: "Tes Karakteristik Pribadi",
    badgeClass: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    orderNumber: 88,
    questionText:
      "Sistem layanan daring kantor Anda mengalami lonjakan antrean drastis menjelang tenggat pelaporan, sementara beberapa warga lansia datang langsung dan kebingungan. Sikap Anda...",
    options: [
      { label: "A", text: "Membimbing warga lansia di meja bantuan khusus sembari memantau stabilitas server layanan daring.", weightTKP: 5 },
      { label: "B", text: "Meminta rekan kerja lain menangani warga lansia karena fokus utama Anda adalah server daring.", weightTKP: 4 },
      { label: "C", text: "Menyarankan warga lansia kembali esok hari saat sistem daring sudah kembali stabil.", weightTKP: 2 },
      { label: "D", text: "Menjelaskan aturan antrean daring dan meminta mereka mencari bantuan anggota keluarga.", weightTKP: 3 },
      { label: "E", text: "Menutup sementara layanan daring agar seluruh antrean tatap muka dapat diselesaikan.", weightTKP: 1 },
    ],
  },
};

export function CatHeroCockpit() {
  const [activeCategory, setActiveCategory] = React.useState<"TWK" | "TIU" | "TKP">("TKP");
  const [selectedOption, setSelectedOption] = React.useState<string>("A");
  const [syncStatus, setSyncStatus] = React.useState<"idle" | "saving" | "synced">("synced");
  const [seconds, setSeconds] = React.useState(5978); // ~01:39:38

  // Timer countdown halus
  React.useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 6000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (totalSec: number) => {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleSelectOption = (label: string) => {
    setSelectedOption(label);
    setSyncStatus("saving");
    setTimeout(() => {
      setSyncStatus("synced");
    }, 280);
  };

  const currentQ = sampleQuestions[activeCategory];
  const chosenOpt = currentQ.options.find((o) => o.label === selectedOption);

  return (
    <div className="relative rounded-2xl border border-slate-800 bg-[#0B1120] p-4 sm:p-6 text-slate-100 shadow-2xl overflow-hidden text-left">
      {/* Glow Ambient Aksen */}
      <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

      {/* Cockpit Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-900/60 text-teal-400 border border-teal-700/50 shadow-2xs">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-tight text-white">
                Live Cockpit Simulasi BKN
              </span>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-3xs font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Demo
              </span>
            </div>
            <p className="text-2xs text-slate-400">110 Butir Soal • Durasi 100 Menit</p>
          </div>
        </div>

        {/* Live Tabular Timer */}
        <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-700/80 px-3 py-1.5 rounded-xl shadow-inner">
          <Clock className="h-3.5 w-3.5 text-amber-400" />
          <span className="font-mono text-xs sm:text-sm font-bold text-amber-300 font-tabular">
            {formatTimer(seconds)}
          </span>
        </div>
      </div>

      {/* Segmented Category Switcher */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-900/80 rounded-xl border border-slate-800 mb-4">
        {(["TWK", "TIU", "TKP"] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setActiveCategory(cat);
              setSelectedOption("A");
            }}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeCategory === cat
                ? "bg-slate-800 text-white shadow-sm border border-slate-700"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Question Card Cockpit */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">
              Soal No. {currentQ.orderNumber}
            </span>
            <span className={`px-2 py-0.5 rounded text-2xs font-bold uppercase tracking-wider border ${currentQ.badgeClass}`}>
              {currentQ.category}
            </span>
          </div>

          {/* Sync indicator */}
          <div className="flex items-center gap-1.5 text-2xs font-medium text-slate-400">
            {syncStatus === "saving" ? (
              <>
                <RefreshCw className="h-3 w-3 text-teal-400 animate-spin" />
                <span className="text-teal-300">Autosave...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                <span className="text-slate-400">Tersimpan (180ms)</span>
              </>
            )}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
          {currentQ.questionText}
        </p>

        {/* Options List */}
        <div className="space-y-2">
          {currentQ.options.map((opt) => {
            const isSelected = selectedOption === opt.label;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => handleSelectOption(opt.label)}
                className={`w-full text-left p-2.5 sm:p-3 rounded-xl border flex items-center justify-between gap-3 text-xs transition-all cursor-pointer ${
                  isSelected
                    ? "border-teal-500 bg-teal-950/40 text-teal-100 ring-1 ring-teal-500/50 shadow-sm"
                    : "border-slate-800 bg-slate-900/40 text-slate-300 hover:bg-slate-800/50 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-6 w-6 rounded-lg flex items-center justify-center font-bold text-2xs shrink-0 ${
                      isSelected
                        ? "bg-teal-500 text-slate-950 font-extrabold"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span className="leading-snug">{opt.text}</span>
                </div>

                {/* TKP Live Bobot Tag */}
                {currentQ.category === "TKP" && opt.weightTKP && (
                  <span
                    className={`shrink-0 px-2 py-0.5 rounded text-3xs font-bold font-tabular border ${
                      isSelected
                        ? "bg-teal-500/30 text-teal-200 border-teal-500/40"
                        : "bg-slate-800/70 text-slate-400 border-slate-700"
                    }`}
                  >
                    Bobot: {opt.weightTKP} Poin
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cockpit Status Bar Footer */}
      <div className="mt-4 pt-3.5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-2xs text-slate-400">
        <div className="flex items-center gap-1.5 text-slate-400">
          <Zap className="h-3.5 w-3.5 text-teal-400" />
          <span>Klik salah satu opsi untuk menguji respons autosave real-time</span>
        </div>
        {currentQ.category === "TKP" && chosenOpt?.weightTKP && (
          <span className="font-semibold text-teal-300">
            Nilai Opsi Terpilih: +{chosenOpt.weightTKP} Poin
          </span>
        )}
      </div>
    </div>
  );
}
