'use client';

import Link from 'next/link';
import { useView } from '@/context/ViewContext';
import { useState, useEffect } from 'react';
import { Menu, X, Briefcase, Code, Sparkles } from 'lucide-react';

export default function Navbar() {
  const { mode, toggleMode } = useView();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add scroll effect: Navbar gets more solid when scrolling down
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const content = {
    business: {
      logo: "ShubhDeploy",
      links: [
        { name: "Services", href: "#services" },
        { name: "Process", href: "#process" },
        { name: "Work", href: "#portfolio" },
        { name: "Reviews", href: "#testimonials" }, // NEW
        { name: "FAQ", href: "#faq" },             // NEW
      ],
      cta: "Start Project"
    },
    developer: {
      logo: "<ShubhDeploy />",
      links: [
        { name: "Stack", href: "#services" },
        { name: "Pipeline", href: "#process" },    // Renamed for Dev context
        { name: "Repos", href: "#portfolio" },
        { name: "PRs", href: "#testimonials" },    // Testimonials = Code Reviews
        { name: "Docs", href: "#faq" },            // FAQ = Documentation
      ],
      cta: "init_project()"
    }
  };

  const currentContent = mode === 'business' ? content.business : content.developer;

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 border-b ${
        scrolled 
          ? mode === 'business' ? 'bg-white/70 border-white/40 shadow-sm backdrop-blur-xl' : 'bg-gray-900/90 border-gray-800 backdrop-blur-xl'
          : mode === 'business' ? 'bg-white/10 border-white/20 backdrop-blur-sm' : 'bg-transparent border-transparent backdrop-blur-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* LOGO AREA */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
            <div className={`p-2 rounded-lg transition-colors ${mode === 'business' ? 'bg-blue-50 text-blue-600' : 'bg-gray-800 text-green-400'}`}>
               <Sparkles className="w-5 h-5 group-hover:animate-spin" />
            </div>
            <Link href="/" className={`text-2xl font-bold tracking-tight transition-all duration-300 ${
              mode === 'business' 
                ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600' 
                : 'text-green-400 font-mono'
            }`}>
              {currentContent.logo}
            </Link>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center space-x-6">
            {currentContent.links.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className={`relative group text-sm font-medium transition-colors ${
                  mode === 'business' ? 'text-slate-600 hover:text-blue-600' : 'text-gray-400 hover:text-green-400 font-mono'
                }`}
              >
                {link.name}
                {/* Animated Underline */}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                  mode === 'business' ? 'bg-blue-600' : 'bg-green-400'
                }`}></span>
              </Link>
            ))}

            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-2"></div>

            {/* CREATIVE TOGGLE SWITCH */}
<button 
  onClick={toggleMode}
  className={`relative inline-flex h-9 w-16 items-center rounded-full p-1 transition-all duration-300 border ${
    mode === 'business' 
      ? 'bg-white border-gray-200 shadow-inner' 
      : 'bg-gray-900 border-gray-700 shadow-inner'
  }`}
>
  <span className="sr-only">Toggle View</span>
  
  {/* Sliding Pill - FIXED CENTERING */}
  <span
    className={`${
      mode === 'developer' ? 'translate-x-7 bg-gray-800' : 'translate-x-0 bg-blue-50'
    } absolute left-1 top-1 h-7 w-7 rounded-full shadow-md transition duration-300 ease-in-out flex items-center justify-center`}
  >
    {mode === 'business' 
      ? <Briefcase className="w-4 h-4 text-blue-600" /> 
      : <Code className="w-4 h-4 text-green-400" />
    }
  </span>
  
  {/* Background Icons (Inactive State) */}
  <div className="flex justify-between w-full px-2">
      <Briefcase className={`w-3 h-3 transition-opacity duration-300 ${mode === 'business' ? 'opacity-0' : 'opacity-40 text-gray-500'}`} />
      <Code className={`w-3 h-3 transition-opacity duration-300 ${mode === 'developer' ? 'opacity-0' : 'opacity-40 text-gray-400'}`} />
  </div>
</button>

            {/* CTA Button */}
            <Link 
              href="#contact"
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all transform hover:-translate-y-0.5 hover:shadow-lg ${
                mode === 'business'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-blue-500/30'
                  : 'bg-green-600 text-black font-mono shadow-green-500/20'
              }`}
            >
              {currentContent.cta}
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="lg:hidden flex items-center gap-4">
             {/* Show toggle on mobile too */}
            <button 
              onClick={toggleMode}
              className={`p-2 rounded-full ${mode === 'business' ? 'bg-gray-100' : 'bg-gray-800'}`}
            >
               {mode === 'business' 
                  ? <Briefcase className="w-5 h-5 text-blue-600" /> 
                  : <Code className="w-5 h-5 text-green-400" />
               }
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${mode === 'business' ? 'text-gray-700' : 'text-gray-300'}`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {isMobileMenuOpen && (
        <div className={`lg:hidden absolute top-20 left-0 w-full h-screen p-6 transition-all duration-300 ${
           mode === 'business' ? 'bg-white/95 backdrop-blur-xl' : 'bg-gray-950/95 backdrop-blur-xl'
        }`}>
          <div className="flex flex-col space-y-6 text-center pt-10">
            {currentContent.links.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-2xl font-bold ${
                  mode === 'business' ? 'text-gray-800' : 'text-gray-200 font-mono'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`mt-4 px-8 py-4 rounded-xl text-lg font-bold ${
                mode === 'business'
                  ? 'bg-blue-600 text-white'
                  : 'bg-green-600 text-black font-mono'
              }`}
            >
              {currentContent.cta}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}