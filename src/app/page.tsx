'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Testimonials from '@/components/Testimonials';
import Process from '@/components/Process';
import FAQ from '@/components/FAQ';
import TechMarquee from '@/components/TechMarquee';
import CostCalculator from '../components/CostCalculator';
import ShubhScheduler from '@/components/ShubhScheduler';

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <Portfolio />
      <CostCalculator />
      <Testimonials />
      <FAQ />
      <ShubhScheduler />
      <Contact />
      <TechMarquee />
      <Footer />
    </main>
  );
}