'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Sparkles, Briefcase, Code } from 'lucide-react';

export default function BusinessNavbar({ data, scrolled, toggleMode }: any) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 border-b ${
        scrolled 
          ? 'bg-white/80 border-white/40 shadow-sm backdrop-blur-xl' 
          : 'bg-white/0 border-transparent backdrop-blur-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600 transition-colors">
               <Sparkles className="w-5 h-5 group-hover:animate-spin" />
            </div>
            <Link href="/" className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {data.logo}
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-6">
            {data.links.map((link: any) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="relative group text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}

            <div className="h-6 w-px bg-gray-200 mx-2"></div>

            {/* Toggle Switch (Business Style) */}
            <button 
              onClick={toggleMode}
              className="relative inline-flex h-9 w-16 items-center rounded-full p-1 bg-white border border-gray-200 shadow-inner transition-all"
            >
              <span className="absolute left-1 top-1 h-7 w-7 rounded-full shadow-md bg-blue-50 flex items-center justify-center transition-transform duration-300">
                <Briefcase className="w-4 h-4 text-blue-600" />
              </span>
              <div className="flex justify-between w-full px-2">
                  <span className="opacity-0 w-4"></span>
                  <Code className="w-3 h-3 text-gray-400" />
              </div>
            </button>

            <Link 
              href="#contact"
              className="px-5 py-2.5 rounded-full text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-blue-500/30 shadow-lg hover:-translate-y-0.5 transition-all"
            >
              {data.cta}
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <button onClick={toggleMode} className="p-2 rounded-full bg-gray-100">
               <Briefcase className="w-5 h-5 text-blue-600" />
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 rounded-md text-gray-700">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full h-screen p-6 bg-white/95 backdrop-blur-xl transition-all">
          <div className="flex flex-col space-y-6 text-center pt-10">
            {data.links.map((link: any) => (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-bold text-gray-800"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 px-8 py-4 rounded-xl text-lg font-bold bg-blue-600 text-white"
            >
              {data.cta}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}