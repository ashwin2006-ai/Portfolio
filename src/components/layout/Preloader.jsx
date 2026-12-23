import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';

const PRELOADER_SESSION_KEY = 'ashwin-portfolio-preloader-seen';

export default function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(PRELOADER_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (prefersReducedMotion || !visible) return undefined;

    try {
      sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }

    const timer = setTimeout(() => {
      setVisible(false);
    }, 240);

    return () => clearTimeout(timer);
  }, [prefersReducedMotion, visible]);

  const shouldRender = visible && !prefersReducedMotion;

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface-primary text-ink-primary"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-hairline-strong bg-card-glass shadow-sm">
              <span className="font-display text-xl font-bold tracking-tight text-gradient-accent">
                {PERSONAL_INFO.monogram}
              </span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-ink-muted">
                {PERSONAL_INFO.name}
              </p>
              <div className="h-0.5 w-32 overflow-hidden rounded-full bg-surface-secondary">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-blue-600 dark:bg-blue-500"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
