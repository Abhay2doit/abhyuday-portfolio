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
