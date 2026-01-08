
import React, { useState, useRef } from 'react';
import { toSmartTitleCase, toUpperCase, toLowerCase, toSentenceCase } from '../utils/textUtils';
import { refineTextWithAI } from '../utils/aiUtils';
import { useLanguage } from '../context/LanguageContext';

interface TextConverterProps {
  onLoadingChange: (loading: boolean) => void;
}

export const TextConverter: React.FC<TextConverterProps> = ({ onLoadingChange }) => {
  const { lang } = useLanguage();
  const [text, setText] = useState('');
  const [showCopied, setShowCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const t = {
    es: {
      inputLabel: "Entrada de texto",
      clear: "Limpiar",
      placeholder: "Escribe o pega tu texto aquí...",
      btnUpper: "MAYÚSCULAS",
      btnLower: "minúsculas",
      btnSmart: "CAPITALIZAR",
      btnSentence: "Frase",
      copy: "Copiar Texto",
      copied: "¡Copiado!"
    },
    en: {
      inputLabel: "Text input",
      clear: "Clear",
      placeholder: "Type or paste your text here...",
      btnUpper: "UPPERCASE",
      btnLower: "lowercase",
      btnSmart: "CAPITALIZE",
      btnSentence: "Sentence",
      copy: "Copy Text",
      copied: "Copied!"
    }
  }[lang];

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleTransform = (transformer: (t: string) => string) => {
    if (!text) return;
    onLoadingChange(true);
    setTimeout(() => {
      setText(transformer(text));
      onLoadingChange(false);
    }, 200);
  };

  const handleSmartTransform = async () => {
    if (!text) return;
    onLoadingChange(true);
    try {
      const improved = await refineTextWithAI(text, lang);
      setText(improved);
    } catch (error) {
      // Fallback a lógica local si falla la API (ej. no hay key configurada)
      setText(toSmartTitleCase(text));
    } finally {
      onLoadingChange(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center px-1">
        <label className="text-[10px] font-black text-gray-400 dark:text-zinc-400 uppercase tracking-[0.2em]">
          {t.inputLabel}
        </label>
        {text && (
          <button
            onClick={() => setText('')}
            className="text-[10px] font-black text-red-500/70 hover:text-red-500 dark:text-red-400/70 dark:hover:text-red-400 uppercase tracking-widest transition-colors"
          >
            {t.clear}
          </button>
        )}
      </div>

      <div className="relative">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t.placeholder}
          className="w-full h-64 md:h-80 p-6 md:p-8 bg-gray-50/50 dark:bg-zinc-950/40 border-2 border-transparent rounded-[2rem] text-lg md:text-2xl text-gray-800 dark:text-zinc-100 placeholder-gray-300 dark:placeholder-zinc-700 focus:ring-0 focus:border-gray-200 dark:focus:border-zinc-800 focus:bg-white dark:focus:bg-zinc-900 transition-all duration-300 resize-none outline-none shadow-inner"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Button label={t.btnUpper} onClick={() => handleTransform(toUpperCase)} />
        <Button label={t.btnLower} onClick={() => handleTransform(toLowerCase)} />
        <Button label={t.btnSmart} onClick={handleSmartTransform} isSpecial />
        <Button label={t.btnSentence} onClick={() => handleTransform(toSentenceCase)} />
      </div>

      <div className="pt-8 flex justify-center">
        <button
          onClick={handleCopy}
          disabled={!text}
          className={`
            relative flex items-center gap-3 px-12 py-5 md:px-16 md:py-6 rounded-full font-black text-lg md:text-xl transition-all duration-500 touch-manipulation
            ${text 
              ? 'bg-black dark:bg-zinc-100 text-white dark:text-black hover:scale-105 active:scale-95 shadow-2xl dark:shadow-none' 
              : 'bg-gray-100 dark:bg-zinc-900 text-gray-300 dark:text-zinc-700 cursor-not-allowed'}
          `}
        >
          {showCopied ? (
            <span className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              {t.copied}
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              {t.copy}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

const Button: React.FC<{ label: string; onClick: () => void; isSpecial?: boolean }> = ({ label, onClick, isSpecial }) => (
  <button
    onClick={onClick}
    className={`
      px-3 py-5 text-[10px] md:text-xs font-black uppercase tracking-[0.15em] rounded-2xl md:rounded-3xl transition-all duration-300 h-full flex items-center justify-center text-center leading-tight active:scale-90 touch-manipulation
      ${isSpecial 
          ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black hover:bg-black dark:hover:bg-white shadow-lg border border-transparent' 
          : 'bg-white dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 border border-gray-100 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-600 hover:text-black dark:hover:text-zinc-200 shadow-sm'}
    `}
  >
    {label}
  </button>
);
