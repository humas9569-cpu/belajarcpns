"use client";

import * as React from "react";
import { ArrowRight, FileCheck2, Save, ShieldCheck, type LucideIcon } from "lucide-react";

interface WorkflowStep {
  id: number;
  label: string;
  title: string;
  description: string;
  detail: string;
  icon: LucideIcon;
}

const steps: WorkflowStep[] = [
  {
    id: 1,
    label: "Saat ujian dimulai",
    title: "Kunci dan timer tetap di server",
    description:
      "Waktu 100 menit dihitung dari jam server sejak ujian dimulai. Selama sesi aktif, kunci jawaban, bobot TKP, dan pembahasan tidak pernah dikirim ke browser.",
    detail: "Data soal untuk peserta hanya memuat teks soal dan opsi. Sisa waktu dihitung dari waktu mulai yang dicatat server.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    label: "Saat menjawab",
    title: "Jawaban tersimpan setiap kali dipilih",
    description:
      "Setiap opsi yang Anda pilih langsung dikirim ke server. Bila koneksi terputus sesaat, jawaban dicatat di peramban dan dikirim ulang saat koneksi pulih.",
    detail: "Jawaban disimpan per soal, jadi mengirim ulang jawaban yang sama tidak menggandakan data.",
    icon: Save,
  },
  {
    id: 3,
    label: "Setelah diserahkan",
    title: "Skor dihitung, pembahasan menunggu",
    description:
      "Skor TWK, TIU, dan bobot TKP dihitung saat ujian diserahkan. Pembahasan disajikan dalam kartu tertutup agar Anda menilai diri sendiri dulu sebelum melihat kunci.",
    detail: "Skor dibandingkan dengan ambang batas paket: TWK 65, TIU 80, TKP 166.",
    icon: FileCheck2,
  },
];

function Box({ title, items, strong }: { title: string; items: string[]; strong?: boolean }) {
  return (
    <div
      className={`flex-1 rounded-xl border p-4 ${
        strong ? "border-kertas-tinta/40 bg-white" : "border-kertas-garis bg-kertas-kartu"
      }`}
    >
      <p className="text-sm font-medium text-kertas-tinta">{title}</p>
      <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-kertas-redup">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <div className="flex shrink-0 items-center justify-center gap-2 text-kertas-redup sm:flex-col sm:gap-1 sm:px-2">
      <ArrowRight className="size-4 rotate-90 sm:rotate-0" strokeWidth={1.5} />
      <span className="text-center text-[11px] leading-tight sm:max-w-24">{label}</span>
    </div>
  );
}

function Diagram({ id }: { id: number }) {
  if (id === 1) {
    return (
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:gap-0">
        <Box title="Server" items={["kunci jawaban", "bobot TKP", "pembahasan", "jam 100 menit"]} />
        <Arrow label="hanya soal dan opsi" />
        <Box title="Browser" items={["teks soal", "opsi A sampai E", "sisa waktu"]} strong />
      </div>
    );
  }
  if (id === 2) {
    return (
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:gap-0">
        <Box title="Opsi dipilih" items={["soal 14", "opsi B", "ditandai ragu: tidak"]} strong />
        <Arrow label="disimpan per soal" />
        <Box title="Basis data" items={["jawaban soal 14", "diperbarui, bukan ditambah"]} />
      </div>
    );
  }
  const skor = [
    { n: "TWK", v: 105, t: 65, c: "bg-kertas-twk" },
    { n: "TIU", v: 130, t: 80, c: "bg-kertas-tiu" },
    { n: "TKP", v: 185, t: 166, c: "bg-kertas-tkp" },
  ];
  return (
    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:gap-0">
      <div className="flex-1 space-y-2 rounded-xl border border-kertas-garis bg-kertas-kartu p-4">
        {skor.map((s) => (
          <div key={s.n} className="flex items-center justify-between font-mono text-xs tabular-nums">
            <span className="flex items-center gap-2 text-kertas-tinta">
              <span aria-hidden="true" className={`size-2 rounded-[2px] ${s.c}`} />
              {s.n} {s.v}
            </span>
            <span className="text-kertas-redup">ambang {s.t}</span>
          </div>
        ))}
      </div>
      <Arrow label="hasil ujian" />
      <Box title="Kartu pembahasan" items={["status: tertutup", "dibuka per soal"]} strong />
    </div>
  );
}

export function CatWorkflowInteractive() {
  const [activeStepId, setActiveStepId] = React.useState<number>(1);
  const currentStep = steps.find((s) => s.id === activeStepId) ?? steps[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-kertas-garis bg-white">
      <div role="tablist" aria-label="Tahap simulasi" className="grid grid-cols-1 border-b border-kertas-garis md:grid-cols-3">
        {steps.map((step) => {
          const isActive = step.id === activeStepId;
          const Icon = step.icon;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveStepId(step.id)}
              className={`flex items-start gap-3 border-b border-kertas-garis p-5 text-left transition-colors last:border-b-0 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-kertas-tiu md:border-b-0 md:border-r md:last:border-r-0 ${
                isActive ? "bg-kertas-naik" : "hover:bg-kertas-kartu"
              }`}
            >
              <Icon
                className={`mt-0.5 size-[18px] shrink-0 ${isActive ? "text-kertas-tinta" : "text-kertas-redup"}`}
                strokeWidth={1.5}
              />
              <span className="min-w-0">
                <span className="block text-xs text-kertas-redup">{step.label}</span>
                <span className="mt-0.5 block text-sm font-medium text-kertas-tinta">{step.title}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h3 className="font-serif text-2xl font-medium leading-snug text-kertas-tinta">{currentStep.title}</h3>
          <p className="text-sm leading-relaxed text-kertas-tinta-2 sm:text-base">{currentStep.description}</p>
          <p className="border-l-2 border-kertas-garis pl-3 text-sm leading-relaxed text-kertas-redup">
            {currentStep.detail}
          </p>
          <button
            type="button"
            onClick={() => setActiveStepId((prev) => (prev % 3) + 1)}
            className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-kertas-tinta underline decoration-1 underline-offset-4 transition-colors hover:text-kertas-tiu focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-tiu"
          >
            Tahap berikutnya
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="rounded-2xl bg-kertas p-4 sm:p-6">
          <Diagram id={activeStepId} />
        </div>
      </div>
    </div>
  );
}
