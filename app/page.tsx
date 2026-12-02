import HeroSection from "@/components/HeroSection";
import AboutSkillsSection from "@/components/AboutSkillsSection";
import ProjectsSliderSection from "@/components/ProjectsSliderSection";
import ContactFooterSection from "@/components/ContactFooterSection";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#3A1F3F]">
      <HeroSection />
      <AboutSkillsSection />
      <ProjectsSliderSection />
      <ContactFooterSection />
    </main>
  );
}
