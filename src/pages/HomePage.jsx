import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AboutSection from '../components/sections/AboutSection';
import ContactSection from '../components/sections/ContactSection';
import DeveloperActivitySection from '../components/sections/DeveloperActivitySection';
import EducationCertificationsSection from '../components/sections/EducationCertificationsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import HeroSection from '../components/sections/HeroSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import SkillsSection from '../components/sections/SkillsSection';
import PageTransition from '../components/ui/PageTransition';

let hasPositionedInitialLoad = false;

function scrollToSection(id, behavior = 'smooth') {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior, block: 'start' });
  }
}

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const isInitialOrReload =
      !hasPositionedInitialLoad && location.key === 'default';

    if (isInitialOrReload) {
      if (window.location.hash) {
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search
        );
      }

      const rafId = window.requestAnimationFrame(() => {
        hasPositionedInitialLoad = true;
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        window.dispatchEvent(new Event('scroll'));
      });

      return () => window.cancelAnimationFrame(rafId);
    }

    hasPositionedInitialLoad = true;

    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timerId = window.setTimeout(() => {
        scrollToSection(id, 'smooth');
      }, 60);
      return () => window.clearTimeout(timerId);
    }

    return undefined;
  }, [location.hash, location.key]);

  return (
    <PageTransition>
      <main className="w-full max-w-full min-w-0 overflow-x-clip">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationCertificationsSection />
        <DeveloperActivitySection />
        <ContactSection />
      </main>
    </PageTransition>
  );
}
