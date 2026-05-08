import { AnimatedSection } from "@/components/home/AnimatedSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeNavbar } from "@/components/home/HomeNavbar";
import { ProTeaser } from "@/components/home/ProTeaser";
import { SiteFooter } from "@/components/home/SiteFooter";
import { StepsFlow } from "@/components/home/StepsFlow";
import { StyleMagazine } from "@/components/home/StyleMagazine";

export default function Home() {
  return (
    <>
      <HomeNavbar />
      <main className="flex min-h-0 flex-1 flex-col pt-[60px]">
        <HeroSection />
        <AnimatedSection className="py-[var(--space-16)]">
          <StepsFlow />
        </AnimatedSection>
        <AnimatedSection className="pb-[var(--space-16)]">
          <StyleMagazine />
        </AnimatedSection>
        <AnimatedSection className="pb-[var(--space-16)]">
          <ProTeaser />
        </AnimatedSection>
      </main>
      <SiteFooter />
    </>
  );
}
