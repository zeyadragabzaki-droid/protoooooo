import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import BackToTop from "@/components/layout/BackToTop";
import LoadingScreen from "@/components/ui/LoadingScreen";

import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import TechStackSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceEducationSection";
import GithubSection from "@/components/sections/GithubSection";
import ContactSection from "@/components/sections/ContactSection";
import AIChatbot from "@/components/sections/AIChatbot";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative">
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />

      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <ProjectsSection />
      <ExperienceSection />
      <GithubSection />
      <ContactSection />

      <Footer />
      <BackToTop />
      <AIChatbot />
    </main>
  );
}
