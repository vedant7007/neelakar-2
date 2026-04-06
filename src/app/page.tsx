import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import ScrollingBanner from "@/components/ScrollingBanner";
import ServicesSection from "@/components/sections/ServicesSection";
import ShowcaseSection from "@/components/sections/ShowcaseSection";
import WhyUsSection from "@/components/sections/WhyUsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import AboutSection from "@/components/sections/AboutSection";
import CtaSection from "@/components/sections/CtaSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ScrollingBanner text="BRANDING" direction="left" className="bg-background border-y border-foreground/[0.03]" />
      <ProblemSection />
      <ScrollingBanner text="PHOTOGRAPHY" direction="right" outline className="bg-cream" />
      <ServicesSection />
      <ShowcaseSection />
      <ScrollingBanner text="DIGITAL MARKETING" direction="left" className="bg-background border-y border-foreground/[0.03]" />
      <WhyUsSection />
      <TestimonialsSection />
      <AboutSection />
      <CtaSection />
    </>
  );
}
