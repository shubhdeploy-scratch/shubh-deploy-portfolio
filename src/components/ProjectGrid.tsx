'use client';

import { useView } from '@/context/ViewContext';
import { projectGridData } from '@/data/ProjectGridData';
import BusinessProjectGrid from './business/BusinessProjectGrid';
import DeveloperProjectGrid from './developer/DeveloperProjectGrid';

export default function ProjectGrid() {
  const { mode } = useView();

  return (
    // The background changes based on mode at the Section level
    <section className={`py-24 px-6 transition-colors duration-500 ${
      mode === 'business' ? 'bg-white' : 'bg-[#0a0a0a]'
    }`}>
      <div className="max-w-7xl mx-auto">
        {mode === 'business' ? (
          <BusinessProjectGrid data={projectGridData.business} />
        ) : (
          <DeveloperProjectGrid data={projectGridData.developer} />
        )}
      </div>
    </section>
  );
}