'use client';

import { useView } from '@/context/ViewContext';
import BusinessHero from './business/BusinessHero';
import DeveloperHero from './developer/DeveloperHero';
import { heroData } from '@/data/heroData';

export default function Hero() {
  const { mode } = useView();

  return (
    <>
      {mode === 'business' ? (
        <BusinessHero data={heroData.business} />
      ) : (
        <DeveloperHero data={heroData.developer} />
      )}
    </>
  );
}