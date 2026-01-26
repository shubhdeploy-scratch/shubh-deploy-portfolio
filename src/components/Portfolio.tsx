'use client';

import { useView } from '@/context/ViewContext';
import { ExternalLink, Github, Code, Star, GitBranch, ArrowUpRight, Folder, Globe, Smartphone, Monitor } from 'lucide-react';
import { useState } from 'react';

// Sample Data with Categories
const projects = [
  {
    id: 1,
    image: "/api/placeholder/600/400",
    category: "Web",
    // Business Data
    business: {
      title: "Ayurveda E-Commerce",
      tagline: "Direct-to-Consumer Platform",
      description: "A complete online store for an Ayurvedic brand featuring seamless checkout, inventory tracking, and payment gateways.",
      result: "🚀 40% Sales Boost",
      link: "https://umarajvanshiayurveda.co.in" 
    },
    // Developer Data
    developer: {
      title: "ayurveda-shop-v2",
      stack: ["Next.js 14", "Stripe", "PostgreSQL"],
      stats: { commits: 450, stars: 12, branch: "main" },
      description: "Full-stack implementation with optimistic UI updates, webhooks for payments, and ISR for product pages.",
      repo: "#"
    }
  },
  {
    id: 2,
    title: "Travel Agency Portal",
    image: "/api/placeholder/600/400",
    category: "Web",
    business: {
      title: "Fauzdar Travels",
      tagline: "Booking & Itinerary System",
      description: "A bilingual travel booking site allowing users to book tours, view detailed itineraries, and manage reservations.",
      result: "🌍 2 Languages (i18n)",
      link: "http://fauzdartravels.com"
    },
    developer: {
      title: "travel-portal-pwa",
      stack: ["React", "Firebase", "i18next"],
      stats: { commits: 210, stars: 8, branch: "prod" },
      description: "Progressive Web App (PWA) architecture with client-side localization and real-time database sync.",
      repo: "#"
    }
  },
  {
    id: 3,
    title: "SaaS Dashboard",
    image: "/api/placeholder/600/400",
    category: "App",
    business: {
      title: "Analytics Dashboard",
      tagline: "Business Intelligence Tool",
      description: "A central hub for business owners to visualize daily performance stats, customer demographics, and revenue.",
      result: "⚡ Real-time Data",
      link: "#"
    },
    developer: {
      title: "analytics-admin-panel",
      stack: ["Tremor", "tRPC", "TypeScript"],
      stats: { commits: 85, stars: 4, branch: "dev" },
      description: "Type-safe dashboard utilizing tRPC for backend communication and Recharts for complex data visualization.",
      repo: "#"
    }
  }
];

export default function Portfolio() {
  const { mode } = useView();
  const [filter, setFilter] = useState('All');

  // Filter Logic
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const categories = [
    { name: 'All', icon: <Folder className="w-4 h-4" /> },
    { name: 'Web', icon: <Globe className="w-4 h-4" /> },
    { name: 'App', icon: <Smartphone className="w-4 h-4" /> }
  ];

  return (
    <section id="portfolio" className="py-12 transition-colors duration-500 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className={`text-4xl font-bold mb-4 ${mode === 'business' ? 'text-slate-900' : 'text-white'}`}>
              {mode === 'business' ? (
                <>Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Featured Work</span></>
              ) : (
                <span className="font-mono flex items-center gap-3">
                  <GitBranch className="w-8 h-8 text-green-400" />
                  <span className="text-white">~/repositories</span>
                </span>
              )}
            </h2>
            <p className={`text-lg ${mode === 'business' ? 'text-slate-600' : 'text-gray-400 font-mono'}`}>
              {mode === 'business' 
                ? "Digital experiences that drive real business results."
                : "Explore our codebase, commit history, and deployment pipelines."
              }
            </p>
          </div>
          
          {/* Interactive Filter Buttons */}
          <div className={`flex p-1 rounded-full ${
            mode === 'business' ? 'bg-white/50 backdrop-blur-md border border-white/50' : 'bg-gray-900 border border-gray-800'
          }`}>
            {categories.map((cat) => (
              <button 
                key={cat.name} 
                onClick={() => setFilter(cat.name)}
                className={`px-5 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all duration-300 ${
                  filter === cat.name
                    ? mode === 'business' 
                      ? 'bg-blue-600 text-white shadow-lg' 
                      : 'bg-green-600 text-black font-mono'
                    : mode === 'business'
                      ? 'text-slate-600 hover:bg-white/50'
                      : 'text-gray-400 hover:text-white font-mono'
                }`}
              >
                {mode === 'developer' && cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id}
              style={{ animationDelay: `${index * 150}ms` }}
              className={`group relative overflow-hidden transition-all duration-500 animate-fade-in-up hover:-translate-y-2 ${
                mode === 'business'
                  ? 'rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10'
                  : 'rounded-lg bg-[#0D1117] border border-gray-800 hover:border-gray-600'
              }`}
            >
              
              {/* IMAGE / TERMINAL AREA */}
              <div className={`relative h-56 overflow-hidden ${mode === 'business' ? '' : 'border-b border-gray-800 bg-[#09090b]'}`}>
                {mode === 'business' ? (
                  // Business: High-Res Image Preview
                  <div className="w-full h-full bg-slate-200 relative overflow-hidden">
                     {/* Overlay that appears on hover */}
                     <div className="absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center backdrop-blur-[2px]">
                        <span className="bg-white text-blue-900 px-4 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          View Case Study
                        </span>
                     </div>
                     {/* Mockup Placeholder */}
                     <div className="absolute inset-0 flex items-center justify-center text-slate-400 bg-slate-100 group-hover:scale-110 transition-transform duration-700">
                        [ Project Screenshot ]
                     </div>
                  </div>
                ) : (
                  // Developer: "Mac Terminal" Window
                  <div className="h-full flex flex-col font-mono text-xs">
                    {/* Mac Window Controls */}
                    <div className="bg-[#161b22] px-4 py-2 flex items-center gap-2 border-b border-gray-800">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
                      <span className="ml-2 text-gray-500">{project.developer.title} — bash</span>
                    </div>
                    {/* Terminal Content */}
                    <div className="p-4 text-gray-300 space-y-2 overflow-hidden opacity-90">
                      <p>
                        <span className="text-green-400">➜</span> 
                        <span className="text-blue-400"> ~/projects</span> 
                        <span className="text-gray-400">git status</span>
                      </p>
                      <p className="text-gray-500">On branch {project.developer.stats.branch}</p>
                      <p className="text-gray-400">Changes to be committed:</p>
                      <p className="pl-4 text-green-400">modified: src/App.tsx</p>
                      <p className="pl-4 text-green-400">new file: components/Feature.tsx</p>
                      <div className="mt-4 border-t border-gray-800 pt-2">
                        <p className="text-blue-300"># Tech Stack:</p>
                        <p className="text-gray-400">[{project.developer.stack.join(', ')}]</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* CONTENT AREA */}
              <div className="p-8">
                
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className={`text-2xl font-bold mb-1 ${mode === 'business' ? 'text-slate-900' : 'text-green-400 font-mono'}`}>
                      {mode === 'business' ? project.business.title : project.developer.title}
                    </h3>
                    <p className={`text-sm ${mode === 'business' ? 'text-slate-500 font-medium' : 'text-gray-500 font-mono'}`}>
                      {mode === 'business' ? project.business.tagline : `Commit: ${project.developer.stats.commits} | Stars: ${project.developer.stats.stars}`}
                    </p>
                  </div>
                  {mode === 'developer' && <Github className="w-6 h-6 text-gray-500 hover:text-white transition-colors" />}
                </div>

                <p className={`mb-8 line-clamp-3 leading-relaxed ${mode === 'business' ? 'text-slate-600' : 'text-gray-400 text-sm font-mono'}`}>
                  {mode === 'business' ? project.business.description : `> ${project.developer.description}`}
                </p>

                {/* Footer Data */}
                <div className={`pt-6 border-t flex justify-between items-center ${
                  mode === 'business' ? 'border-slate-200' : 'border-gray-800'
                }`}>
                  
                  {mode === 'business' ? (
                    // Business Footer
                    <>
                      <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-lg border border-green-100">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-xs font-bold text-green-700">{project.business.result}</span>
                      </div>
                      
                      <a href={project.business.link} target="_blank" className="group/link flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm font-bold">
                        Visit Site <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                      </a>
                    </>
                  ) : (
                    // Developer Footer
                    <>
                      <div className="flex gap-2 text-xs font-mono">
                         {project.developer.stack.map(tech => (
                           <span key={tech} className="px-2 py-1 rounded bg-gray-800 text-gray-300 border border-gray-700">
                             {tech}
                           </span>
                         ))}
                      </div>
                      <a href={project.developer.repo} className="text-xs text-blue-400 hover:text-blue-300 hover:underline font-mono">
                        source_code.zip
                      </a>
                    </>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <button className={`px-10 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-1 ${
            mode === 'business' 
              ? 'bg-white text-slate-700 shadow-xl shadow-blue-900/5 hover:text-blue-600 hover:shadow-2xl' 
              : 'bg-gray-800 text-green-400 border border-gray-700 hover:bg-gray-700 font-mono'
          }`}>
            {mode === 'business' ? "View Full Portfolio" : "ls -a /archives/projects"}
          </button>
        </div>

      </div>
    </section>
  );
}