import { LandingNavbar } from "@/components/landing/navbar";
import { LandingHero } from "@/components/landing/hero";
import { LandingCompetencies } from "@/components/landing/competencies";
import { LandingCatPreview } from "@/components/landing/cat-preview";
import { LandingWorkflow } from "@/components/landing/workflow";
import { LandingFaq } from "@/components/landing/faq";
import { LandingFooter } from "@/components/landing/footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-kertas text-kertas-tinta selection:bg-kertas-garis selection:text-kertas-tinta">
      <LandingNavbar />
      <main className="flex-1">
        <LandingHero />
        <LandingCompetencies />
        <LandingCatPreview />
        <LandingWorkflow />
        <LandingFaq />
      </main>
      <LandingFooter />
    </div>
  );
}
