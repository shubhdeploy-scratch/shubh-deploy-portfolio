'use client';

import { useView } from '@/context/ViewContext';
import Scene3D from './Scene3D'; // Assuming you have your Starfield component here

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { mode } = useView();

  return (
    <div 
      data-theme={mode}
      className="min-h-screen w-full relative transition-colors duration-500 ease-in-out"
      style={{
        // We explicitly apply the variables here to ensure the wrapper 
        // takes the background immediately, overriding the default body if needed.
        color: 'var(--foreground)',
        backgroundColor: 'var(--bg-color)',
        backgroundImage: 'var(--bg-image)',
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        fontFamily: 'var(--font-family)',
      }}
    > 
      {/* Page Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}