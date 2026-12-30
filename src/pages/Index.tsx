import { useEffect } from "react";
import { useReveal } from "@/hooks/use-reveal";
import Navigation from "@/components/Navigation";
import StudioHero from "@/components/StudioHero";
import CustomerFirstSection from "@/components/CustomerFirstSection";
import ExperienceSection from "@/components/ExperienceSection";
import ApproachSection from "@/components/ApproachSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  useReveal();
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main id="main-content">
        <StudioHero />
        <ProjectsSection />
        <CustomerFirstSection />
        <ExperienceSection />
        <ApproachSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default Index;
