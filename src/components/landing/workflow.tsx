import { CatWorkflowInteractive } from "@/components/landing/cat-workflow-interactive";

export function LandingWorkflow() {
  return (
    <section id="alur" className="py-20 sm:py-24 bg-slate-50/80 border-y border-slate-200/80">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800 shadow-2xs mb-3">
            Integritas & Keandalan Sistem
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Arsitektur & Alur Ujian CAT Otoritatif
          </h2>
          <p className="mt-3.5 text-slate-600 leading-relaxed text-sm sm:text-base font-normal">
            Bagaimana sistem CAT CPNS kami menjamin integritas kerahasiaan kunci jawaban, ketahanan autosave, dan keadilan penilaian.
          </p>
        </div>

        {/* Interactive Motion Graphic Container */}
        <CatWorkflowInteractive />
      </div>
    </section>
  );
}
