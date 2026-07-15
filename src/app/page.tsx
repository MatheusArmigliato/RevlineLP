import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { StatBar } from "@/components/sections/StatBar";
import { Services } from "@/components/sections/Services";
import { DynoSlider } from "@/components/sections/DynoSlider";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { BrandStrip } from "@/components/sections/BrandStrip";
import { FAQ } from "@/components/sections/FAQ";
import { About } from "@/components/sections/About";
import { ContactFooter } from "@/components/sections/ContactFooter";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <StatBar />
      <Services />
      <DynoSlider />
      <HowItWorks />
      <Testimonials />
      <PortfolioGrid />
      <BrandStrip />
      <FAQ />
      <About />
      <ContactFooter />
    </main>
  );
}
