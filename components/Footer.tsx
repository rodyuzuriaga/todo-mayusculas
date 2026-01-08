
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { lang } = useLanguage();
  return (
    <footer className="text-center py-12 space-y-4">
      <div className="h-px w-24 bg-gray-200 dark:bg-zinc-800 mx-auto"></div>
      <p className="text-gray-400 dark:text-zinc-400 text-xs font-bold uppercase tracking-widest">
        © {new Date().getFullYear()} {lang === 'es' ? 'TODO Mayúsculas — El estándar inteligente' : 'ALL Uppercase — The Smart Standard'}
      </p>
    </footer>
  );
};
