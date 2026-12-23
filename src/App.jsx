import { AnimatePresence, MotionConfig } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import BackToTop from './components/layout/BackToTop';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import Preloader from './components/layout/Preloader';
import { ThemeProvider } from './context/ThemeProvider';
import HomePage from './pages/HomePage';

const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteLoaderFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center pt-24">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteLoaderFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <div className="min-h-screen w-full max-w-full min-w-0 overflow-x-clip bg-surface-primary text-ink-primary">
            <a
              href="#main-content"
              className="skip-link inline-flex min-h-[44px] items-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white dark:bg-cyan-500 dark:text-slate-950"
            >
              Skip to main content
            </a>
            <Preloader />
            <Navbar />
            <AnimatedRoutes />
            <Footer />
            <BackToTop />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
