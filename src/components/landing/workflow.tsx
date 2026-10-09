import { FileText, Timer, BarChart3 } from "lucide-react";

export function LandingWorkflow() {
  const steps = [
    {
      number: "01",
      title: "Pilih Paket Simulasi",
      description:
        "Buka katalog paket ujian berstandar BKN yang memuat komposisi 30 TWK, 35 TIU, dan 45 TKP siap uji.",
      icon: FileText,
    },
    {
      number: "02",
      title: "Kerjakan Ujian CAT 100 Menit",
      description:
        "Jawab soal dengan countdown timer otoritatif server, navigasi bebas nomor soal, dan autosave otomatis tanpa takut hilang progres.",
      icon: Timer,
    },
    {
      number: "03",
      title: "Evaluasi & Kaji Pembahasan",
      description:
        "Dapatkan rincian skor seketika, cek status passing grade, dan buka pembahasan soal secara mandiri melalui kartu collapsible tertutup.",
      icon: BarChart3,
    },
  ];

  return (
    <section id="alur" className="py-20 sm:py-24 bg-slate-50 border-y border-slate-200/80">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Tiga Langkah Alur Simulasi
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed text-base">
            Proses latihan yang terstruktur dan mudah diikuti untuk mengukur kesiapan menghadapi CAT BKN yang sesungguhnya.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-slate-200 bg-white p-8 shadow-2xs hover:shadow-md transition-shadow"
              >
                <div className="text-3xl font-black text-slate-200 mb-4 font-mono">
                  {step.number}
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white mb-5 shadow-xs">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
