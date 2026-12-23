import { lazy, Suspense, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AboutSection from '../components/sections/AboutSection';
import HeroSection from '../components/sections/HeroSection';
import PageTransition from '../components/ui/PageTransition';

const SkillsSection = lazy(() => import('../components/sections/SkillsSection'));
const ProjectsSection = lazy(() => import('../components/sections/ProjectsSection'));
const ExperienceSection = lazy(() => import('../components/sections/ExperienceSection'));
const EducationCertificationsSection = lazy(() =>
  import('../components/sections/EducationCertificationsSection')
);
const DeveloperActivitySection = lazy(() =>
  import('../components/sections/DeveloperActivitySection')
);
const ContactSection = lazy(() => import('../components/sections/ContactSection'));

function SectionPlaceholder({ id, surface = 'primary' }) {
  const bg =
    surface === 'secondary' ? 'bg-surface-secondary' : 'bg-surface-primary';
  return (
    <div
      id={id}
      aria-hidden="true"
      className={`min-h-[100svh] w-full max-w-full border-t border-hairline ${bg}`}
    />
  );
}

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
      <main id="main-content" tabIndex={-1} className="w-full max-w-full min-w-0 overflow-x-clip focus:outline-none">
        <HeroSection />
        <AboutSection />
        <Suspense fallback={<SectionPlaceholder id="skills" surface="primary" />}>
          <SkillsSection />
        </Suspense>
        <Suspense fallback={<SectionPlaceholder id="projects" surface="secondary" />}>
          <ProjectsSection />
        </Suspense>
        <Suspense fallback={<SectionPlaceholder id="experience" surface="primary" />}>
          <ExperienceSection />
        </Suspense>
        <Suspense fallback={<SectionPlaceholder id="certifications" surface="secondary" />}>
          <EducationCertificationsSection />
        </Suspense>
        <Suspense fallback={<SectionPlaceholder id="activity" surface="primary" />}>
          <DeveloperActivitySection />
        </Suspense>
        <Suspense fallback={<SectionPlaceholder id="contact" surface="secondary" />}>
          <ContactSection />
        </Suspense>
      </main>
    </PageTransition>
  );
}
