import fs from "node:fs";
import path from "node:path";
import HeroSection from "@/components/HeroSection";
import AboutSkillsSection from "@/components/AboutSkillsSection";
import ProjectsSliderSection from "@/components/ProjectsSliderSection";
import ExperienceGallerySection from "@/components/ExperienceGallerySection";
import ContactFooterSection from "@/components/ContactFooterSection";

export default function Home() {
  const hasCutout = fs.existsSync(
    path.join(process.cwd(), "public", "fotoku-cutout.png")
  );

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#3A1F3F]">
      <HeroSection hasCutout={hasCutout} />
      <AboutSkillsSection />
      <ProjectsSliderSection />
      <ExperienceGallerySection />
      <ContactFooterSection />
    </main>
  );
}
