import { useEffect, type CSSProperties } from "react";
import { AskAbos } from "@/components/landing/ask-abos";
import { AuthUiProvider } from "@/components/landing/auth-modal";
import { BusinessJourneySection } from "@/components/landing/business-journey-section";
import { ProductFilmSection } from "@/components/landing/product-film-section";
import { ConversationsSection } from "@/components/landing/conversations-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";
import { BusinessContextSection } from "@/components/landing/business-context-section";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteNav } from "@/components/landing/site-nav";
import { ThinkSection } from "@/components/landing/think-section";
import { FaqSection } from "@/components/landing/faq-section";
import { TrustSection } from "@/components/landing/trust-section";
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

  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (!id) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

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
            <ProductFilmSection />
            <BusinessJourneySection />
            <WhatsappSection />
            <FeaturesSection />
            <BusinessContextSection />
            <ConversationsSection />
            <ThinkSection />
            <TrustSection />
            <FaqSection />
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
