
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Header: React.FC = () => {
  const { lang } = useLanguage();
  
  const content = {
    es: {
      pre: "TODO",
      post: "Mayúsculas",
      desc: "Transforma tus textos con estilo. Rápido, inteligente y minimalista.",
      badge: "EL ORIGINAL"
    },
    en: {
      pre: "ALL",
      post: "Uppercase",
      desc: "Transform your text with style. Fast, smart, and minimalist.",
      badge: "THE ORIGINAL"
    }
  }[lang];

  return (
    <header className="text-center space-y-6">
      <div className="flex flex-col items-center gap-4">
        <span className="px-3 py-1 bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400 text-[10px] font-black tracking-widest rounded-full">
          {content.badge}
        </span>
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-black dark:bg-white text-white dark:text-black mb-2 transform transition-all hover:rotate-6 hover:scale-110 duration-500 shadow-xl shadow-gray-200 dark:shadow-none">
          <span className="text-3xl font-black italic">T</span>
          <span className="text-3xl font-black">M</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-gray-900 dark:text-white">
          {content.pre} <span className="text-gray-300 dark:text-zinc-700">{content.post}</span>
        </h1>
        <p className="text-gray-500 dark:text-zinc-400 font-medium max-w-sm mx-auto text-lg">
          {content.desc}
        </p>
      </div>
    </header>
  );
};
