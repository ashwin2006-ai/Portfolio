import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useTheme } from '../../hooks/useTheme';

const PILL_NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

// Vertical DOM order of sections on HomePage so scroll-spy stays accurate
// regardless of link order in the floating pill.
const SECTION_DOM_ORDER = [
  'top',
  'about',
  'skills',
  'projects',
  'experience',
  'certifications',
  'contact',
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [hasLeftHero, setHasLeftHero] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';
  const isNavbarVisible = !isHomePage || hasLeftHero;

  // Reveal floating pill navbar only after scrolling past the Hero section (#top),
  // and hide it smoothly when scrolling back to the top.
  useEffect(() => {
    if (!isHomePage) return undefined;

    let heroObserver = null;
    let domObserver = null;

    const observeHero = (heroEl) => {
      heroObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          const leftHero = !entry.isIntersecting;
          setHasLeftHero(leftHero);
          if (!leftHero) {
            setMobileOpen(false);
          }
        },
        { threshold: 0.35 }
      );
      heroObserver.observe(heroEl);
    };

    const existingHero = document.getElementById('top');
    if (existingHero) {
      observeHero(existingHero);
    } else {
      // Wait for AnimatePresence mode="wait" to finish mounting HomePage (#top)
      domObserver = new MutationObserver(() => {
        const heroEl = document.getElementById('top');
        if (heroEl) {
          domObserver.disconnect();
          domObserver = null;
          observeHero(heroEl);
        }
      });
      domObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      if (domObserver) domObserver.disconnect();
      if (heroObserver) heroObserver.disconnect();
    };
  }, [isHomePage]);

  // Track active section while navbar is visible on HomePage
  useEffect(() => {
    if (!isHomePage || !hasLeftHero) return undefined;

    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom <= 40) {
        setActiveSection(SECTION_DOM_ORDER[SECTION_DOM_ORDER.length - 1]);
        return;
      }

      const threshold = 160;
      let current = 'about';

      for (const id of SECTION_DOM_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    const initTimer = window.setTimeout(updateActiveSection, 60);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(initTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isHomePage, hasLeftHero]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');

    if (!isHomePage) {
      navigate(`/${href}`);
      return;
    }

    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (!isHomePage) {
      navigate('/');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isNavbarVisible && (
        <motion.header
          key="floating-pill-navbar"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -20 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4"
        >
          <nav
            aria-label="Primary Navigation"
            className="pointer-events-auto mx-auto flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border border-slate-200/85 bg-white/85 px-4 py-2 shadow-[0_12px_34px_rgba(15,23,42,0.1)] backdrop-blur-xl transition-colors duration-300 dark:border-white/15 dark:bg-[#0b1224]/82 dark:shadow-[0_12px_36px_rgba(0,0,0,0.55)] lg:w-fit lg:max-w-[calc(100vw-2rem)] lg:gap-5 lg:px-5"
          >
            {/* Left Side: Personal Branding */}
            <a
              href="#top"
              onClick={handleLogoClick}
              className="shrink-0 rounded-full px-1 py-0.5 text-left transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <span className="block font-display text-sm font-bold leading-tight tracking-tight text-ink-primary">
                {PERSONAL_INFO.name}
              </span>
              <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                AI &amp; Full Stack Developer
              </span>
            </a>

            {/* Center: Navigation Links */}
            <ul className="hidden items-center gap-0.5 lg:flex">
              {PILL_NAV_LINKS.map((link) => {
                const id = link.href.replace('#', '');
                const isActive = isHomePage && activeSection === id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                        isActive
                          ? 'text-blue-700 dark:text-white'
                          : 'text-ink-secondary hover:bg-slate-100/80 hover:text-ink-primary dark:hover:bg-white/[0.06]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full border border-blue-200/80 bg-blue-50/90 dark:border-white/15 dark:bg-white/[0.1]"
                        />
                      )}
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Right Side: Theme Toggle, Resume Button, Mobile Menu */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface-secondary/80 text-ink-secondary transition hover:border-blue-500/40 hover:text-ink-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-blue-600" />
                )}
              </button>

              <a
                href={PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-full btn-primary-gradient px-3.5 py-1.5 text-xs font-semibold text-white transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:inline-flex"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface-secondary/80 text-ink-primary transition hover:border-blue-500/40 lg:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>

          {/* Mobile & Tablet Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-auto mx-auto mt-2.5 max-w-5xl rounded-3xl border border-slate-200/90 bg-white/95 p-4 shadow-xl backdrop-blur-xl dark:border-white/15 dark:bg-[#0b1224]/95 lg:hidden"
              >
                <ul className="flex flex-col gap-1">
                  {PILL_NAV_LINKS.map((link) => {
                    const id = link.href.replace('#', '');
                    const isActive = isHomePage && activeSection === id;
                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={(e) => handleNavClick(e, link.href)}
                          className={`block rounded-full px-4 py-2.5 text-sm font-medium transition ${
                            isActive
                              ? 'bg-blue-50 text-blue-700 dark:bg-white/10 dark:text-white'
                              : 'text-ink-secondary hover:bg-slate-100 hover:text-ink-primary dark:hover:bg-white/[0.06]'
                          }`}
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-3 border-t border-hairline pt-3 sm:hidden">
                  <a
                    href={PERSONAL_INFO.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full btn-primary-gradient px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <FileText className="h-4 w-4" />
                    View Resume
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
