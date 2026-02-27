import HeroSection from "@/components/heroSecton";
import ProblemSection from "@/components/problemSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <ProblemSection />
    </main>
  );
}
