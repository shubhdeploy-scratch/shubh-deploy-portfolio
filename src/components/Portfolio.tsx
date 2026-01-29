'use client';

import { useState } from 'react';
import { useView } from '@/context/ViewContext';
import { portfolioData } from '@/data/PortfolioData';
import BusinessPortfolio from './business/BusinessPortfolio';
import DeveloperPortfolio from './developer/DeveloperPortfolio';

export default function Portfolio() {
  const { mode } = useView();
  const [filter, setFilter] = useState('All');

  // Select the correct dataset based on mode
  const currentData = mode === 'business' ? portfolioData.business : portfolioData.developer;

  // Filter the projects
  const filteredProjects = filter === 'All' 
    ? currentData.projects 
    : currentData.projects.filter(p => p.category === filter);

  // Common props for both views
  const viewProps = {
    data: currentData,
    filter,
    setFilter,
    projects: filteredProjects
  };

  return (
    <section id="portfolio" className="py-12 transition-colors duration-500 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {mode === 'business' ? (
          <BusinessPortfolio {...viewProps} />
        ) : (
          <DeveloperPortfolio {...viewProps} />
        )}

      </div>
    </section>
  );
}