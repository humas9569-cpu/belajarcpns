import { CatWorkflowInteractive } from "@/components/landing/cat-workflow-interactive";

export function LandingWorkflow() {
  return (
    <section id="alur" className="bg-kertas-kartu py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-serif text-3xl font-medium leading-[1.15] text-kertas-tinta sm:text-4xl">
            Yang dijaga sistem selama Anda mengerjakan
          </h2>
          <p className="mt-4 text-base leading-relaxed text-kertas-tinta-2">
            Dari soal pertama sampai pembahasan, tiga hal ini memastikan hasil latihan mencerminkan kemampuan Anda.
          </p>
        </div>

        <CatWorkflowInteractive />
      </div>
    </section>
  );
}
