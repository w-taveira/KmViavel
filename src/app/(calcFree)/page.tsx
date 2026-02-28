import HeroSection from "@/components/heroSection";
import PricingSection from "@/components/pricingSetion";
import ProblemSection from "@/components/problemSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <ProblemSection />
      <PricingSection />
    </main>
  );
}
