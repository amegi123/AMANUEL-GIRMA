import { Hero } from "@/components/home/hero";
import { AboutPreview } from "@/components/home/about-preview";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { EnterpriseHalinkSection } from "@/components/home/enterprise-halink-section";
import { ExperiencePreview } from "@/components/home/experience-preview";
import { SkillsPreview } from "@/components/home/skills-preview";
import { ContactCta } from "@/components/home/contact-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <EnterpriseHalinkSection />
      <ExperiencePreview />
      <SkillsPreview />
      <ContactCta />
    </>
  );
}
