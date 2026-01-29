'use client';

import { useView } from '@/context/ViewContext';
import { useState } from 'react';
import { faqData } from '@/data/FAQData';
import BusinessFAQ from './business/BusinessFAQ';
import DeveloperFAQ from './developer/DeveloperFAQ';

export default function FAQ() {
  const { mode } = useView();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const props = {
    openIndex,
    toggleFAQ
  };

  return (
    <section id="faq" className="py-12 relative transition-colors duration-500">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className={`inline-flex items-center justify-center p-3 rounded-full mb-4 ${
             mode === 'business' ? 'bg-blue-100 text-blue-600' : 'bg-gray-800 text-green-400 border border-gray-700'
          }`}>
            {mode === 'business' ? faqData.business.icon : faqData.developer.icon}
          </div>
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${mode === 'business' ? 'text-slate-900' : 'text-white'}`}>
            {mode === 'business' ? faqData.business.title : faqData.developer.title}
          </h2>
          <p className={mode === 'business' ? 'text-slate-600' : 'text-gray-400 font-mono'}>
            {mode === 'business' ? faqData.business.description : faqData.developer.description}
          </p>
        </div>

        {/* Content */}
        {mode === 'business' ? (
          <BusinessFAQ data={faqData.business} {...props} />
        ) : (
          <DeveloperFAQ data={faqData.developer} {...props} />
        )}

        {/* Footer */}
        <div className="mt-12 text-center">
           <p className={`text-sm ${mode === 'business' ? 'text-slate-500' : 'text-gray-500 font-mono'}`}>
              {mode === 'business' ? faqData.business.footerText : faqData.developer.footerText}
           </p>
        </div>

      </div>
    </section>
  );
}