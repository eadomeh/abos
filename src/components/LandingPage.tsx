import type { CSSProperties } from "react";
import { AskAbos } from "@/components/landing/ask-abos";
import { AuthUiProvider } from "@/components/landing/auth-modal";
import { BusinessJourneySection } from "@/components/landing/business-journey-section";
import { CinematicShowcase } from "@/components/landing/cinematic-showcase";
import { ConversationsSection } from "@/components/landing/conversations-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";
import { NetworkSection } from "@/components/landing/network-section";
import { ProblemSection } from "@/components/landing/problem-section";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteNav } from "@/components/landing/site-nav";
import { ThinkSection } from "@/components/landing/think-section";
import { VisionSection } from "@/components/landing/vision-section";
import { WhatsappSection } from "@/components/landing/whatsapp-section";
import { useScrollDepth, useScrollReveal } from "@/lib/hooks";
import { useLandingStage } from "@/lib/landing-stage";

interface LandingPageProps {
  onGetStarted?: () => void;
  onLogin?: () => void;
}

export default function LandingPage({ onLogin }: LandingPageProps) {
  useScrollReveal();
  useScrollDepth();
  useLandingStage();

  const vars = {
    "--color-onyx": "#04080a",
  } as CSSProperties;

  return (
    <AuthUiProvider>
      <div
        className="abos-marketing relative min-h-screen overflow-x-clip bg-onyx text-harmattan"
        style={vars}
      >
        <div className="ambient-layer" aria-hidden="true" />
        <div className="relative z-10">
          <SiteNav onLogin={onLogin} />

          <main id="main">
            <HeroSection />
            <CinematicShowcase />
            <BusinessJourneySection />
            <WhatsappSection />
            <FeaturesSection />
            <NetworkSection />
            <ConversationsSection />
            <ThinkSection />
            <ProblemSection />
            <VisionSection />
            <CtaSection />
          </main>

          <SiteFooter />
          <AskAbos />
        </div>
      </div>
    </AuthUiProvider>
  );
}
