import { Villa3DExperience } from "@/components/sections/Villa3DExperience";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { InstagramStrip } from "@/components/sections/InstagramStrip";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Villa3DExperience />
      <StatsStrip />
      <ProjectsSection />
      <ServicesSection />
      <ProcessSection />
      <BeforeAfterSection />
      <AboutSection />
      <TestimonialsSection />
      <InstagramStrip />
      <ContactSection />
    </>
  );
}
