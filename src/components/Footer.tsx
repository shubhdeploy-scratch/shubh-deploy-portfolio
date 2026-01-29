'use client';

import { useView } from '@/context/ViewContext';
import { footerData } from '@/data/FooterData';
import BusinessFooter from './business/BusinessFooter';
import DeveloperFooter from './developer/DeveloperFooter';

export default function Footer() {
  const { mode } = useView();
  const currentData = mode === 'business' ? footerData.business : footerData.developer;

  return (
    <footer className={`relative mt-12 transition-all duration-500 overflow-hidden ${
      mode === 'business' 
        ? 'bg-white/40 backdrop-blur-xl border-t border-white/60' 
        : 'bg-[#0a0a0a] border-t border-gray-800 font-mono'
    }`}>
      
      {/* Decorative Top Highlight */}
      <div className={`absolute top-0 left-0 w-full h-[1px] ${
        mode === 'business' 
          ? 'bg-gradient-to-r from-transparent via-blue-500/50 to-transparent' 
          : 'bg-gradient-to-r from-transparent via-green-500/50 to-transparent'
      }`}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        
        {mode === 'business' ? (
          <BusinessFooter data={currentData} />
        ) : (
          <DeveloperFooter data={currentData} />
        )}

      </div>
    </footer>
  );
}