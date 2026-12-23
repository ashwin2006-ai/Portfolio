import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import Magnet from '../reactbits/Magnet';
import PillNav from '../reactbits/PillNav';

const NAV_ITEMS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Activity', href: '#activity' },
  { label: 'Contact', href: '#contact' },
];

const SECTION_DOM_ORDER = [
  'top',
  'about',
  'skills',
  'projects',
  'experience',
  'certifications',
  'activity',
  'contact',
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('top');
  const [scrolledDown, setScrolledDown] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';
  const isDark = theme === 'dark';
  const isNavbarVisible = !isHomePage || scrolledDown;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (event) => setIsMobile(event.matches);
    onChange(mq);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateVisibility = () => {
      rafId = 0;
      const aboutEl = document.getElementById('about');
      let enteredAbout = false;

      if (aboutEl) {
        const triggerY = Math.min(260, window.innerHeight * 0.35);
        enteredAbout = aboutEl.getBoundingClientRect().top <= triggerY;
      } else {
        enteredAbout = window.scrollY > window.innerHeight * 0.65;
      }

      setScrolledDown((prev) => (prev === enteredAbout ? prev : enteredAbout));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateVisibility);
      }
    };

    updateVisibility();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isHomePage]);

  useEffect(() => {
    if (!isHomePage) return undefined;

    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom <= 40) {
        setActiveSection('contact');
        return;
      }

      const threshold = 160;
      let current = 'top';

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
    const initTimer = window.setTimeout(updateActiveSection, 80);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(initTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isHomePage]);

  const handleItemClick = (item, _index, event) => {
    event.preventDefault();
    const id = item.href.replace('#', '');

    if (!isHomePage) {
      navigate(`/${item.href}`);
      return;
    }

    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('top');
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const handleBrandClick = (e) => {
    e.preventDefault();
    if (!isHomePage) {
      navigate('/');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('top');
  };

  return (
    <header
      aria-hidden={!isNavbarVisible}
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 transition-[opacity,transform,visibility] duration-300 ease-out sm:px-6 sm:pt-4 ${
        isNavbarVisible
          ? 'visible translate-y-0 opacity-100'
          : 'invisible -translate-y-5 opacity-0'
      }`}
    >
      <div
        className={`relative mx-auto flex w-full max-w-5xl items-center justify-between gap-2 rounded-full border px-3 py-1.5 backdrop-blur-xl transition-all duration-300 sm:gap-3 sm:px-4 ${
          isNavbarVisible ? 'pointer-events-auto' : 'pointer-events-none'
        } ${
          isNavbarVisible
            ? 'border-blue-500/25 bg-white/90 shadow-[0_14px_36px_rgba(37,99,235,0.12)] dark:border-cyan-400/25 dark:bg-[#0b1224]/90 dark:shadow-[0_16px_40px_rgba(0,0,0,0.6)]'
            : 'border-slate-200/85 bg-white/80 shadow-[0_8px_28px_rgba(15,23,42,0.08)] dark:border-white/15 dark:bg-[#0b1224]/75 dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
        }`}
      >
        {/* Left: Magnetic Brand Wordmark */}
        <Magnet padding={45} magnetStrength={3.5} scale={1.03}>
          <a
            href="#top"
            onClick={handleBrandClick}
            className="inline-flex items-center rounded-full px-2.5 py-1.5 font-display text-sm font-extrabold tracking-[0.14em] transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-base"
          >
            <span className="text-gradient-accent">ASHWIN</span>
          </a>
        </Magnet>

        {/* Center (Desktop) / Extreme Right Toggle (Mobile): React Bits PillNav */}
        <div className="order-last flex shrink-0 items-center justify-end md:order-none md:min-w-0 md:flex-1 md:justify-center">
          <PillNav
            items={NAV_ITEMS}
            activeHref={isHomePage ? `#${activeSection}` : ''}
            onItemClick={handleItemClick}
            theme={isDark ? 'dark' : 'light'}
            layout="split"
            size="sm"
            surface="glass"
            hoverEffect="glide"
            indicator="pill"
            highlightColor="linear-gradient(135deg, #2563eb 0%, #06b6d4 55%, #8b5cf6 100%)"
            highlightTextColor="#ffffff"
            barColor={
              isDark ? 'rgba(15, 23, 42, 0.72)' : 'rgba(248, 250, 252, 0.9)'
            }
            panelColor={
              isDark ? 'rgba(11, 18, 36, 0.98)' : 'rgba(255, 255, 255, 0.98)'
            }
            collapse={isMobile ? 'always' : 'auto'}
            ariaLabel="Primary Navigation"
            className="!static data-[collapsed]:!w-auto data-[collapsed]:!justify-end md:!relative"
          />
        </div>

        {/* Right: Magnetic Theme Toggle */}
        <div className="ml-auto flex shrink-0 items-center md:ml-0">
          <Magnet padding={36} magnetStrength={3.5} scale={1.06}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface-secondary/90 text-ink-secondary transition hover:border-blue-500/45 hover:text-ink-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-blue-600" />
              )}
            </button>
          </Magnet>
        </div>
      </div>
    </header>
  );
}
