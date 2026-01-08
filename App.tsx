
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TextConverter } from './components/TextConverter';
import { Footer } from './components/Footer';
import { LoadingNotch } from './components/LoadingNotch';
import { SEOUniverse } from './components/SEOUniverse';
import { ThemeToggle } from './components/ThemeToggle';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

const AppContent: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { lang } = useLanguage();
  
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved as 'light' | 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8 md:py-16 dark:bg-[#0a0a0a] transition-colors duration-500">
      <div className="fixed top-8 right-8 z-50">
        <ThemeToggle theme={theme} toggle={toggleTheme} />
      </div>

      <LoadingNotch isLoading={isLoading} message={lang === 'es' ? "Procesando..." : "Processing..."} />
      
      <SEOUniverse />
      
      <div className="w-full max-w-3xl space-y-12">
        <Header />
        
        <main className="bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-zinc-800 p-6 md:p-10 transition-all duration-300 hover:shadow-xl dark:hover:shadow-zinc-950/50">
          <TextConverter onLoadingChange={setIsLoading} />
        </main>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-2 opacity-40 hover:opacity-100 transition-opacity">
          {['AI-POWERED', 'CONVERTER', 'SEO-OPTIMIZED', 'CASE-TOOL', 'SMART-CAPS', 'FAST-UX', 'DESIGN-SYSTEM', 'GLOBAL'].map(tag => (
            <span key={tag} className="text-[10px] font-bold text-center border border-gray-200 dark:border-zinc-800 py-1 rounded-full dark:text-zinc-500">#{tag}</span>
          ))}
        </section>

        <Footer />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
