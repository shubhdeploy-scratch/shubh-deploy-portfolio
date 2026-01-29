'use client';

import { useState, useEffect } from 'react';
import { useView } from '@/context/ViewContext';
import { navbarData } from '@/data/NavbarData';
import BusinessNavbar from './business/BusinessNavbar';
import DeveloperNavbar from './developer/DeveloperNavbar';

export default function Navbar() {
  const { mode, toggleMode } = useView();
  const [scrolled, setScrolled] = useState(false);

  // Centralized Scroll Logic
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {mode === 'business' ? (
        <BusinessNavbar 
          data={navbarData.business} 
          scrolled={scrolled} 
          toggleMode={toggleMode} 
        />
      ) : (
        <DeveloperNavbar 
          data={navbarData.developer} 
          scrolled={scrolled} 
          toggleMode={toggleMode} 
        />
      )}
    </>
  );
}