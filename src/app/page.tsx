import { HeroSection } from "@/components/ui/galaxy-interactive-hero-section";
import About from "@/components/About";
import BusinessFoundation from "@/components/BusinessFoundation";
import Services from "@/components/Services";
import FeaturedWork from "@/components/FeaturedWork";
import Process from "@/components/Process";
import WhyChooseUs from "@/components/WhyChooseUs";
import Features from "@/components/Features";
import BusinessOutcomes from "@/components/BusinessOutcomes";
import Technology from "@/components/Technology";
import Team from "@/components/Team";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import HeroToAboutTransition from "@/components/HeroToAboutTransition";
import AboutToServicesTransition from "@/components/AboutToServicesTransition";
import ServicesToWorkTransition from "@/components/ServicesToWorkTransition";
import WorkToProcessTransition from "@/components/WorkToProcessTransition";
import ProcessToTechnologyTransition from "@/components/ProcessToTechnologyTransition";
import TechnologyToCTATransition from "@/components/TechnologyToCTATransition";

export default function Home() {
  return (
    <main className="bg-[#06060a] text-[#DCE9E2] min-h-screen">
      <HeroSection />
      <HeroToAboutTransition />
      <About />
      <AboutToServicesTransition />
      <BusinessFoundation />
      <Services />
      <ServicesToWorkTransition />
      <FeaturedWork />
      <WorkToProcessTransition />
      <Process />
      <ProcessToTechnologyTransition />
      <WhyChooseUs />
      <BusinessOutcomes />
      <Features />
      <Technology />
      <TechnologyToCTATransition />
      <Team />
      <FinalCTA />
      <Footer />
    </main>
  );
}
