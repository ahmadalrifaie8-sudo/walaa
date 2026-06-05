import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/walaa/Navbar";
import { HeroSection } from "@/components/walaa/HeroSection";
import { ProblemSection } from "@/components/walaa/ProblemSection";
import { HowItWorks } from "@/components/walaa/HowItWorks";
import { CardBuilderDemo } from "@/components/walaa/CardBuilderDemo";
import { BusinessUseCases } from "@/components/walaa/BusinessUseCases";
import { DashboardPreview } from "@/components/walaa/DashboardPreview";
import { WalletFlow } from "@/components/walaa/WalletFlow";
import { FeatureGrid } from "@/components/walaa/FeatureGrid";
import { RegionalTrustSection } from "@/components/walaa/RegionalTrustSection";
import { PricingSection } from "@/components/walaa/PricingSection";
import { FinalCTA } from "@/components/walaa/FinalCTA";
import { Footer } from "@/components/walaa/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ولاء باس | WalaaPass — خلّي عرضك يبقى في محفظة عميلك" },
      {
        name: "description",
        content:
          "نظام عربي ذكي لإنشاء الكوبونات وبطاقات الولاء والعضويات داخل Apple Wallet وGoogle Wallet، مصمم للمتاجر والعيادات والمطاعم في العراق والخليج.",
      },
      { property: "og:title", content: "ولاء باس | WalaaPass" },
      {
        property: "og:description",
        content: "خلّي عرضك يبقى في محفظة عميلك. كوبونات ونقاط وبطاقات ولاء داخل Wallet.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] text-white overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <HowItWorks />
        <CardBuilderDemo />
        <BusinessUseCases />
        <DashboardPreview />
        <WalletFlow />
        <FeatureGrid />
        <RegionalTrustSection />
        <PricingSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
