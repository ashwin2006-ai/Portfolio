import { useEffect, useState } from 'react';
import { ThemeContext } from './ThemeContext';

const SESSION_STORAGE_KEY = 'ashwin-portfolio-theme';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    const sessionTheme = sessionStorage.getItem(SESSION_STORAGE_KEY);
    return sessionTheme === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#05070e' : '#ffffff');
    }

    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
