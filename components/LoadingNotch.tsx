
import React from 'react';

interface LoadingNotchProps {
  isLoading: boolean;
  message?: string;
}

export const LoadingNotch: React.FC<LoadingNotchProps> = ({ isLoading, message = "Procesando..." }) => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <div 
        className={`
          mt-4 bg-black text-white px-6 py-2 rounded-full flex items-center gap-3 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.18,0.89,0.32,1.28)]
          ${isLoading 
            ? 'opacity-100 translate-y-0 scale-100 w-auto' 
            : 'opacity-0 -translate-y-8 scale-75 w-24'}
        `}
      >
        <div className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
        </div>
        <span className="text-sm font-semibold tracking-wide whitespace-nowrap">
          {message}
        </span>
      </div>
    </div>
  );
};
