import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { HeroSection } from "@/components/sections/HeroSection";

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-background text-text-main">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <BenefitsSection />
      </main>
      <Footer />
    </div>
  );
}
