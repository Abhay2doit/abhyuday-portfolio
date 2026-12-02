import { useEffect } from "react";
import { useReveal } from "@/hooks/use-reveal";
import Navigation from "@/components/Navigation";
import ParticleHeroSection from "@/components/ParticleHeroSection";
import CustomerFirstSection from "@/components/CustomerFirstSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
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
        <ParticleHeroSection />
        <ProjectsSection />
        <CustomerFirstSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default Index;
