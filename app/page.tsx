import { Navbar } from "@/components/Navbar/Navbar";
import { TopBar } from "@/components/Navbar/TopBar";
import { Footer } from "@/components/Footer/Footer";
import { HeroSection } from "@/components/Hero/HeroSection";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { FlashSaleSection } from "@/components/sections/FlashSaleSection";
import { BestSellersSection } from "@/components/sections/BestSellersSection";
import { TrendingSection } from "@/components/sections/TrendingSection";
import { FeaturedSection } from "@/components/sections/FeaturedSection";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { LatestSection } from "@/components/sections/LatestSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { CartDrawer } from "@/components/Cart/CartDrawer";

export default function HomePage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="relative bg-background">
        {/* Global Ambient Glow for High-Fi Premium Look */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[5%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] mix-blend-screen opacity-70" />
          <div className="absolute top-[35%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[150px] mix-blend-screen opacity-50" />
          <div className="absolute bottom-[10%] left-[20%] w-[60%] h-[60%] rounded-full bg-primary/10 blur-[150px] mix-blend-screen opacity-60" />
        </div>
        
        {/* Global Noise Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none z-0 mix-blend-overlay" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }} />

        <div className="relative z-10">
          <HeroSection />
          <CategoriesSection />
          <FlashSaleSection />
          <BestSellersSection />
          <TrendingSection />
          <FeaturedSection />
          <BrandsSection />
          <LatestSection />
          <TestimonialsSection />
          <NewsletterSection />
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}