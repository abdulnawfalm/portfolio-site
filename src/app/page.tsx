// src/app/page.tsx
import About from "@/components/About";
import CertificationsSection from "@/components/CertificationsSection";
import ExperienceSection from "@/components/ExperienceSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProcessSection from "@/components/ProcessSection";
import SkillsSection from "@/components/SkillsSection";
import Work from "@/components/Work";

export default function Page() {
  return (
    <>
      <Header />
      <Hero />
      <Work />
      <About />
      <ProcessSection />
      <ExperienceSection />
      <CertificationsSection />
      <SkillsSection />
      <Footer />
    </>
  );
}