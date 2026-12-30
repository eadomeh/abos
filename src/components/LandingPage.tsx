import { AskAbos } from "@/components/landing/ask-abos";
import { AuthUiProvider } from "@/components/landing/auth-modal";
import { ConversationsSection } from "@/components/landing/conversations-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";
import { LiveRail } from "@/components/landing/live-rail";
import { LaptopFlow } from "@/components/landing/laptop-flow";
import { NetworkSection } from "@/components/landing/network-section";
import { OperatingStory } from "@/components/landing/operating-story";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteNav } from "@/components/landing/site-nav";
import { VisionSection } from "@/components/landing/vision-section";
import { useScrollDepth, useScrollReveal } from "@/lib/hooks";

interface LandingPageProps {
  onGetStarted?: () => void;
  onLogin?: () => void;
}

export default function LandingPage({ onLogin }: LandingPageProps) {
  useScrollReveal();
  useScrollDepth();

  return (
    <AuthUiProvider>
      <div className="abos-experience relative min-h-screen overflow-x-clip bg-[#f8f7ff] text-[#172033]">
        <div className="landing-ambient pointer-events-none fixed inset-0" aria-hidden="true" />
        <div className="relative z-10">
          <SiteNav onLogin={onLogin} />
          <main>
            <HeroSection />
            <LiveRail />
            <LaptopFlow />
            <OperatingStory />
            <FeaturesSection />
            <ConversationsSection />
            <NetworkSection />
            <VisionSection />
          </main>
          <SiteFooter />
          <AskAbos />
        </div>
      </div>
    </AuthUiProvider>
  );
}
