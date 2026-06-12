import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import SectionDivider from "@/components/SectionDivider";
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
      <SectionDivider variant="dots" className="bg-background" />
      <ProblemSection />
      <SectionDivider variant="stars" className="bg-cream" />
      <ServicesSection />
      <ShowcaseSection />
      <SectionDivider variant="curve" className="bg-background" />
      <WhyUsSection />
      <TestimonialsSection />
      <AboutSection />
      <CtaSection />
    </>
  );
}
