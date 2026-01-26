'use client';

import { useView } from '@/context/ViewContext';
import { Github, Twitter, Linkedin, Heart, GitBranch, Terminal, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export default function Footer() {
  const { mode } = useView();
  const currentYear = new Date().getFullYear();

  const links = {
    business: [
      { name: 'Services', href: '#services' },
      { name: 'Our Work', href: '#portfolio' },
      { name: 'About Us', href: '#' },
      { name: 'Contact', href: '#contact' },
    ],
    developer: [
      { name: '/src/services', href: '#services' },
      { name: '/src/portfolio', href: '#portfolio' },
      { name: '/README.md', href: '#' },
      { name: '/api/contact', href: '#contact' },
    ]
  };

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, href: "#", label: "GitHub" },
    { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className={`relative mt-12 transition-all duration-500 overflow-hidden ${
      mode === 'business' 
        ? 'bg-white/40 backdrop-blur-xl border-t border-white/60' 
        : 'bg-[#0a0a0a] border-t border-gray-800 font-mono'
    }`}>
      
      {/* Decorative Top Highlight */}
      <div className={`absolute top-0 left-0 w-full h-[1px] ${
        mode === 'business' 
          ? 'bg-gradient-to-r from-transparent via-blue-500/50 to-transparent' 
          : 'bg-gradient-to-r from-transparent via-green-500/50 to-transparent'
      }`}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Brand */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <h3 className={`text-2xl font-bold ${
              mode === 'business' 
                ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600' 
                : 'text-green-400'
            }`}>
              {mode === 'business' ? 'ShubhDeploy' : '<ShubhDeploy />'}
            </h3>
            <p className={`max-w-xs ${mode === 'business' ? 'text-slate-600' : 'text-gray-400 text-sm'}`}>
              {mode === 'business' 
                ? "Building digital products that empower businesses and inspire developers. Based in Agra, India."
                : "/**\n * Architecting scalable systems\n * with modern tech stacks.\n */"
              }
            </p>
            
            {/* Socials */}
            <div className="flex gap-4 pt-2">
              {socialLinks.map((social, idx) => (
                <a 
                  key={idx} 
                  href={social.href} 
                  className={`p-2 rounded-lg transition-all duration-300 hover:-translate-y-1 ${
                    mode === 'business' 
                      ? 'bg-white/50 text-slate-600 hover:text-blue-600 hover:bg-white shadow-sm' 
                      : 'bg-gray-900 text-gray-400 hover:text-green-400 border border-gray-800'
                  }`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Links */}
          <div>
            <h4 className={`font-bold mb-6 ${mode === 'business' ? 'text-slate-900' : 'text-white'}`}>
              {mode === 'business' ? 'Explore' : 'ls ./pages'}
            </h4>
            <ul className="space-y-3">
              {(mode === 'business' ? links.business : links.developer).map((link) => (
                <li key={link.name}>
                  <a href={link.href} className={`text-sm transition-colors ${
                    mode === 'business' 
                      ? 'text-slate-600 hover:text-blue-600' 
                      : 'text-gray-400 hover:text-green-400 flex items-center gap-2'
                  }`}>
                    {mode === 'developer' && <span className="text-gray-600">./</span>}
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Status / Newsletter */}
          <div>
            <h4 className={`font-bold mb-6 ${mode === 'business' ? 'text-slate-900' : 'text-white'}`}>
              {mode === 'business' ? 'System Status' : 'sys_check()'}
            </h4>
            
            <div className={`p-4 rounded-xl space-y-3 ${
              mode === 'business' 
                ? 'bg-white/50 border border-white/60' 
                : 'bg-gray-900 border border-gray-800'
            }`}>
              <div className="flex items-center justify-between text-sm">
                <span className={mode === 'business' ? 'text-slate-600' : 'text-gray-400'}>
                  {mode === 'business' ? 'Operational' : 'Uptime'}
                </span>
                <span className="flex items-center gap-2 text-green-500 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> 
                  {mode === 'business' ? '100%' : '99.99%'}
                </span>
              </div>
              
              <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
                <div className="bg-green-500 h-1.5 rounded-full w-full animate-pulse"></div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400 pt-2 border-t border-gray-200/50 dark:border-gray-800">
                {mode === 'business' ? <ShieldCheck className="w-3 h-3" /> : <Zap className="w-3 h-3" />}
                {mode === 'business' ? 'Secure SSL Encrypted' : 'Next.js v14.1.0'}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar (VS Code Style for Dev) */}
        <div className={`pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm ${
          mode === 'business' 
            ? 'border-slate-200 text-slate-500' 
            : 'border-gray-800 text-gray-500 font-mono'
        }`}>
          
          <p className="flex items-center gap-1">
            &copy; {currentYear} ShubhDeploy. 
            <span className="hidden md:inline">Made with <Heart className="w-3 h-3 inline text-red-500 mx-1 animate-pulse" /> in Agra.</span>
          </p>

          {mode === 'developer' && (
            <div className="flex items-center gap-6 text-xs">
              <span className="flex items-center gap-1 hover:text-white cursor-pointer">
                <GitBranch className="w-3 h-3" /> main
              </span>
              <span className="hover:text-white cursor-pointer">
                <span className="w-2 h-2 rounded-full bg-transparent border border-gray-500 inline-block mr-1"></span>
                0 errors
              </span>
              <span className="hover:text-white cursor-pointer">
                UTF-8
              </span>
              <span className="flex items-center gap-1 text-blue-400 hover:text-blue-300 cursor-pointer">
                <span className="text-yellow-400">{'{'}</span> TypeScript <span className="text-yellow-400">{'}'}</span>
              </span>
            </div>
          )}

          {mode === 'business' && (
            <div className="flex gap-6">
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
            </div>
          )}
        </div>

      </div>
    </footer>
  );
}