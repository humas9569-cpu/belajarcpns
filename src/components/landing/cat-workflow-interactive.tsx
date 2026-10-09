"use client";

import * as React from "react";
import { ShieldCheck, CloudLightning, FileCheck2, ArrowRight } from "lucide-react";

interface WorkflowStep {
  id: number;
  label: string;
  subhead: string;
  title: string;
  description: string;
  techDetail: string;
  icon: React.ElementType;
}

const steps: WorkflowStep[] = [
  {
    id: 1,
    label: "Fase 01",
    subhead: "Keamanan Sesi",
    title: "Zero-Leak Architecture & Server-Controlled Timer",
    description:
      "Countdown 100 menit dikendalikan oleh server secara mutlak. Selama sesi aktif, API tidak pernah mengirimkan kunci jawaban maupun bobot nilai TKP ke browser, menjamin integritas simulasi murni.",
    techDetail: "Payload pertanyaan di-strip dari field 'isCorrect' & 'explanation'. Durasi dihitung berdasarkan selisih waktu startedAt server.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    label: "Fase 02",
    subhead: "Ketahanan Data",
    title: "Autosave Idempoten Progresif (< 300ms)",
    description:
      "Tiap opsi yang Anda pilih disinkronkan langsung ke basis data PostgreSQL melalui connection pooler PgBouncer. Jika koneksi terputus sesaat, jawaban tersimpan di memory peramban.",
    techDetail: "Operasi Upsert idempoten via Server Action dengan proteksi race-condition dan validasi session token aktif.",
    icon: CloudLightning,
  },
  {
    id: 3,
    label: "Fase 03",
    subhead: "Analisis Mandiri",
    title: "Scoring Engine Bertingkat & Collapsible Review",
    description:
      "Sistem menghitung capaian TWK, TIU, serta bobot bertingkat 1–5 TKP seketika saat ujian diserahkan. Seluruh pembahasan disajikan dalam kartu tertutup untuk melatih evaluasi tanpa spoiler.",
    techDetail: "Kalkulasi passing grade otomatis terhadap regulasi KepmenPAN-RB 2024. Kartu pembahasan tertutup default by design.",
    icon: FileCheck2,
  },
];

export function CatWorkflowInteractive() {
  const [activeStepId, setActiveStepId] = React.useState<number>(1);
  const currentStep = steps.find((s) => s.id === activeStepId) || steps[0];

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white shadow-card overflow-hidden">
      {/* 1. Header Tab Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-slate-200/80 bg-slate-50/70">
        {steps.map((step) => {
          const isActive = step.id === activeStepId;
          const Icon = step.icon;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveStepId(step.id)}
              className={`p-4 sm:p-5 text-left flex items-start gap-3.5 transition-all cursor-pointer border-b-2 md:border-b-0 md:border-r border-slate-200/80 last:border-r-0 ${
                isActive
                  ? "bg-white border-b-2 md:border-b-2 border-b-teal-600 md:border-b-teal-600 shadow-xs"
                  : "hover:bg-slate-100/60 opacity-80 hover:opacity-100"
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 transition-colors ${
                  isActive
                    ? "bg-teal-600 text-white shadow-subtle"
                    : "bg-slate-200 text-slate-700"
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="truncate">
                <span className="text-3xs font-extrabold uppercase tracking-wider text-teal-700 block">
                  {step.label} • {step.subhead}
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 truncate block mt-0.5">
                  {step.title.split("&")[0]}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* 2. Interactive Narative Area + SVG Motion Diagram */}
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 items-center">
        {/* Kolom Narasi Teknis */}
        <div className="lg:col-span-6 space-y-4 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-2xs font-bold text-teal-800">
            <span>{currentStep.label}</span>
            <span>•</span>
            <span>{currentStep.subhead}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 leading-snug">
            {currentStep.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            {currentStep.description}
          </p>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs text-slate-700 space-y-1">
            <span className="font-semibold text-slate-900 block text-2xs uppercase tracking-wider">
              Spesifikasi Arsitektur Sistem:
            </span>
            <p className="text-slate-600 leading-relaxed font-mono text-2xs">
              {currentStep.techDetail}
            </p>
          </div>

          <div className="pt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveStepId((prev) => (prev % 3) + 1)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 transition-colors"
            >
              <span>Pelajari Fase Berikutnya</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Kolom Motion Graphic SVG Interaktif */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0B1120] p-6 shadow-xl relative overflow-hidden text-white">
            {/* Ambient Background Effect */}
            <div className="absolute -top-16 -right-16 h-36 w-36 rounded-full bg-teal-500/10 blur-2xl pointer-events-none" />

            {activeStepId === 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-2xs text-slate-400 border-b border-slate-800 pb-2 font-mono">
                  <span>SECURE PROTOCOL</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ZERO-LEAK VERIFIED
                  </span>
                </div>

                {/* SVG Architecture Diagram Step 1 */}
                <svg className="w-full h-44" viewBox="0 0 360 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Server Node */}
                  <rect x="20" y="30" width="100" height="100" rx="12" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
                  <text x="70" y="65" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="bold">SERVER BKN</text>
                  <text x="70" y="82" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">100m Timer</text>
                  <circle cx="70" cy="104" r="6" fill="#0D9488" />

                  {/* Flow Arrow */}
                  <path d="M125 80 L235 80" stroke="#0D9488" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
                  <rect x="155" y="66" width="50" height="16" rx="4" fill="#0B1120" stroke="#0D9488" strokeWidth="1" />
                  <text x="180" y="78" textAnchor="middle" fill="#2DD4BF" fontSize="7" fontWeight="bold">NO-KEY</text>

                  {/* Client Browser Node */}
                  <rect x="240" y="30" width="100" height="100" rx="12" fill="#1E293B" stroke="#0D9488" strokeWidth="1.5" />
                  <text x="290" y="65" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="bold">BROWSER</text>
                  <text x="290" y="82" textAnchor="middle" fill="#2DD4BF" fontSize="8" fontFamily="monospace">CAT Engine</text>
                  <rect x="255" y="96" width="70" height="18" rx="4" fill="#0F172A" />
                  <text x="290" y="109" textAnchor="middle" fill="#94A3B8" fontSize="7">110 Soal Murni</text>
                </svg>

                <p className="text-2xs text-slate-400 font-mono text-center">
                  Integritas jawaban 100% terjaga hingga peserta menekan tombol selesaikan ujian.
                </p>
              </div>
            )}

            {activeStepId === 2 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-2xs text-slate-400 border-b border-slate-800 pb-2 font-mono">
                  <span>AUTOSAVE PIPELINE</span>
                  <span className="text-teal-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
                    LATENCY: ~180MS
                  </span>
                </div>

                {/* SVG Architecture Diagram Step 2 */}
                <svg className="w-full h-44" viewBox="0 0 360 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* User Selection */}
                  <rect x="20" y="30" width="90" height="100" rx="12" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
                  <text x="65" y="60" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="bold">OPSI DIPILIH</text>
                  <rect x="40" y="74" width="50" height="20" rx="6" fill="#0D9488" />
                  <text x="65" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">B [✓]</text>
                  <text x="65" y="112" textAnchor="middle" fill="#94A3B8" fontSize="7">Click Event</text>

                  {/* Sync Stream */}
                  <path d="M115 80 L225 80" stroke="#14B8A6" strokeWidth="2.5" />
                  <circle cx="170" cy="80" r="5" fill="#2DD4BF" className="animate-ping" />

                  {/* Database Node */}
                  <rect x="230" y="30" width="110" height="100" rx="12" fill="#1E293B" stroke="#14B8A6" strokeWidth="1.5" />
                  <text x="285" y="60" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="bold">POSTGRESQL</text>
                  <text x="285" y="78" textAnchor="middle" fill="#2DD4BF" fontSize="8" fontFamily="monospace">PgBouncer Pool</text>
                  <rect x="245" y="92" width="80" height="22" rx="4" fill="#0F172A" stroke="#334155" strokeWidth="1" />
                  <text x="285" y="106" textAnchor="middle" fill="#A7F3D0" fontSize="7" fontWeight="bold">UPSERT IDEMPOTENT</text>
                </svg>

                <p className="text-2xs text-slate-400 font-mono text-center">
                  Jawaban seketika tersimpan tanpa takut hilangnya progres bila jaringan tersendat.
                </p>
              </div>
            )}

            {activeStepId === 3 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-2xs text-slate-400 border-b border-slate-800 pb-2 font-mono">
                  <span>EVALUATION ENGINE</span>
                  <span className="text-purple-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
                    SCORING: 0-550 POIN
                  </span>
                </div>

                {/* SVG Architecture Diagram Step 3 */}
                <svg className="w-full h-44" viewBox="0 0 360 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Category Breakdown */}
                  <rect x="15" y="25" width="95" height="32" rx="8" fill="#1E293B" stroke="#6366F1" strokeWidth="1.5" />
                  <text x="62" y="45" textAnchor="middle" fill="#C7D2FE" fontSize="9" fontWeight="bold">TWK: 105 (PG 65)</text>

                  <rect x="15" y="65" width="95" height="32" rx="8" fill="#1E293B" stroke="#0D9488" strokeWidth="1.5" />
                  <text x="62" y="85" textAnchor="middle" fill="#99F6E4" fontSize="9" fontWeight="bold">TIU: 130 (PG 80)</text>

                  <rect x="15" y="105" width="95" height="32" rx="8" fill="#1E293B" stroke="#A855F7" strokeWidth="1.5" />
                  <text x="62" y="125" textAnchor="middle" fill="#E9D5FF" fontSize="9" fontWeight="bold">TKP: 185 (PG 166)</text>

                  {/* Flow Arrow */}
                  <path d="M115 80 L185 80" stroke="#E2E8F0" strokeWidth="2" />

                  {/* Collapsible Card Node */}
                  <rect x="190" y="30" width="155" height="100" rx="12" fill="#1E293B" stroke="#A855F7" strokeWidth="1.5" />
                  <text x="267" y="55" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="bold">COLLAPSIBLE CARDS</text>
                  <rect x="205" y="68" width="125" height="18" rx="4" fill="#0F172A" stroke="#334155" />
                  <text x="267" y="80" textAnchor="middle" fill="#94A3B8" fontSize="7">Status: Tertutup Default</text>
                  <rect x="205" y="94" width="125" height="22" rx="4" fill="#581C87" />
                  <text x="267" y="108" textAnchor="middle" fill="#F3E8FF" fontSize="8" fontWeight="bold">Klik untuk Membuka [▾]</text>
                </svg>

                <p className="text-2xs text-slate-400 font-mono text-center">
                  Peserta belajar secara aktif tanpa godaan melihat jawaban sebelum waktunya.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
