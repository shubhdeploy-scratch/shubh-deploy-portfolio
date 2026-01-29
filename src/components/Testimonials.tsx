'use client';

import { useView } from '@/context/ViewContext';
import { testimonialsData } from '@/data/TesimonialsData';
import BusinessTestimonials from './business/BusinessTestimonials';
import DeveloperTestimonials from './developer/DeveloperTestimonials';

export default function Testimonials() {
  const { mode } = useView();
  const currentData = mode === 'business' ? testimonialsData.business : testimonialsData.developer;

  return (
    <section id="testimonials" className="py-12 relative transition-colors duration-500 overflow-hidden">
      
      {/* Background Decorator */}
      <div className="absolute inset-0 -z-10">
         {mode === 'business' ? (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-100/40 to-purple-100/40 blur-[100px] rounded-full"></div>
         ) : (
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
         )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold mb-4 ${mode === 'business' ? 'text-slate-900' : 'text-white'}`}>
            {currentData.title}
          </h2>
          <p className={`text-lg ${mode === 'business' ? 'text-slate-600' : 'text-gray-400 font-mono'}`}>
            {currentData.description}
          </p>
        </div>

        {/* Views */}
        {mode === 'business' ? (
          <BusinessTestimonials data={testimonialsData.business} />
        ) : (
          <DeveloperTestimonials data={testimonialsData.developer} />
        )}

      </div>
    </section>
  );
}