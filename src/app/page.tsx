import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { BrandPhilosophySection } from "@/components/brand-philosophy-section";
import { ProductFeaturesSection } from "@/components/product-features-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <BrandPhilosophySection />
      <ProductFeaturesSection />
      <Footer />
    </div>
  );
}
