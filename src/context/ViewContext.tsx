'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type ViewMode = 'business' | 'developer';

interface ViewContextType {
  mode: ViewMode;
  toggleMode: () => void;
}

const ViewContext = createContext<ViewContextType | undefined>(undefined);

export function ViewProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ViewMode>('business');

  const toggleMode = () => {
    setMode((prev) => (prev === 'business' ? 'developer' : 'business'));
  };

  // Sync with Tailwind's dark mode class
  useEffect(() => {
    const html = document.documentElement;
    if (mode === 'developer') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [mode]);

  return (
    <ViewContext.Provider value={{ mode, toggleMode }}>
      {children}
    </ViewContext.Provider>
  );
}

export const useView = () => {
  const context = useContext(ViewContext);
  if (!context) throw new Error('useView must be used within a ViewProvider');
  return context;
};