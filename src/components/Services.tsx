'use client';

import { useView } from '@/context/ViewContext';
import { servicesData } from '@/data/ServicesData';
import BusinessServices from './business/BusinessServices';
import DeveloperServices from './developer/DeveloperServices';

export default function Services() {
  const { mode } = useView();

  return (
    <section id="services" className="py-24 transition-colors duration-500 relative">
      
      {/* Optional Background Decorator for Business Mode */}
      {mode === 'business' && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-7xl opacity-30 pointer-events-none">
           {/* You can add a subtle radial gradient here if your CSS supports it, or leave empty */}
           <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent"></div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {mode === 'business' ? (
          <BusinessServices data={servicesData.business} />
        ) : (
          <DeveloperServices data={servicesData.developer} />
        )}

      </div>
    </section>
  );
}