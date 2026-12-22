import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PersonalIntroSection } from './components/PersonalIntroSection';
import {
  ProjectFocusTarget,
  ProjectsSection,
} from './components/ProjectsSection';
import { WorksArchiveSection } from './components/WorksArchiveSection';
import { FeaturedProject, Language } from './data/portfolio';

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [focusTarget, setFocusTarget] = useState<ProjectFocusTarget | null>(
    null
  );

  const handleSelectProject = (project: FeaturedProject, areaIndex = 0) => {
    setFocusTarget({
      projectId: project.id,
      areaIndex,
      nonce: Date.now(),
    });

    requestAnimationFrame(() => {
      const targetEl = document.getElementById(`project-${project.id}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'es'
        ? 'ESTUDIO - V I I.I. — Portafolio | Monterrey, MX'
        : 'ESTUDIO - V I I.I. — Architectural Portfolio | Monterrey, MX';
  }, [lang]);

  const handleToggleLanguage = () => {
    setLang((current) => (current === 'es' ? 'en' : 'es'));
  };

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-[#1A1A18]">
      <Navbar lang={lang} onToggleLanguage={handleToggleLanguage} />

      <main>
        <HeroSection lang={lang} onSelectProject={handleSelectProject} />
        <PersonalIntroSection lang={lang} />
        <ProjectsSection lang={lang} focusTarget={focusTarget} />
        <WorksArchiveSection lang={lang} focusTarget={focusTarget} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <FloatingWhatsAppButton lang={lang} />
    </div>
  );
}
