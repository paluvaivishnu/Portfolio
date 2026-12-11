import React from 'react';
import { MotionConfig } from 'framer-motion';
import { NeuralBackground } from './components/NeuralBackground';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NAV_ITEMS } from './data/navigation';
import { useActiveSection } from './hooks/useActiveSection';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { AIFrontiersSection } from './sections/AIFrontiersSection';
import { SkillsSection } from './sections/SkillsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { EducationAndCodingSection } from './sections/EducationAndCodingSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function App(): React.ReactElement {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#05080f] text-[#eef3f7]">
        <NeuralBackground />
        <Navbar activeSection={activeSection} />

        <main id="main-content" className="relative z-10">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <AIFrontiersSection />
          <SkillsSection />
          <ExperienceSection />
          <EducationAndCodingSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
