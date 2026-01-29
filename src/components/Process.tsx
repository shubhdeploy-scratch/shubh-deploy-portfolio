'use client';

import { useView } from '@/context/ViewContext';
import { processData } from '@/data/ProcessData';
import BusinessProcess from './business/BusinessProcess';
import DeveloperProcess from './developer/DeveloperProcess';

export default function Process() {
  const { mode } = useView();
  const currentData = mode === 'business' ? processData.business : processData.developer;

  return (
    <section id="process" className="py-24 relative overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${mode === 'business' ? 'text-slate-900' : 'text-white'}`}>
            {currentData.title}
          </h2>
          <p className={`max-w-2xl mx-auto text-lg ${mode === 'business' ? 'text-slate-600' : 'text-gray-400 font-mono'}`}>
            {currentData.description}
          </p>
        </div>

        {/* Views */}
        {mode === 'business' ? (
          <BusinessProcess steps={currentData.steps} />
        ) : (
          <DeveloperProcess steps={currentData.steps} />
        )}

      </div>
    </section>
  );
}