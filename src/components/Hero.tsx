'use client';

import { useView } from '@/context/ViewContext';
import Link from 'next/link';
import { ArrowRight, Rocket, Terminal, CheckCircle2, PlayCircle, Command, Code } from 'lucide-react';

export default function Hero() {
  const { mode } = useView();

  const content = {
    business: {
      badge: "Digital Growth Agency",
      title: "We Turn Complex Code Into ",
      highlight: "Simple Growth.",
      description: "You don't need to understand code to understand results. We build fast, secure, and beautiful websites that bring customers to your door.",
      ctaPrimary: "Start My Project",
      ctaSecondary: "View Our Work",
      stat1: "100% Mobile Friendly",
      stat2: "SEO Optimized",
      icon: <Rocket className="w-5 h-5 text-blue-600" />
    },
    developer: {
      badge: "Full-Stack Engineering",
      title: "Ship Scalable Apps With ",
      highlight: "Next.js & TypeSafety.",
      description: "Production-ready architecture. We leverage SSR, Edge Functions, and Tailwind to build performant web applications that scale effortlessly.",
      ctaPrimary: "git clone project",
      ctaSecondary: "View GitHub / Stack",
      stat1: "Lighthouse Score: 100",
      stat2: "< 100ms TTI",
      icon: <Terminal className="w-5 h-5 text-green-400" />
    }
  };

  const active = mode === 'business' ? content.business : content.developer;

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden transition-all duration-700">
      
      {/* BACKGROUND LAYER */}
      <div className="absolute inset-0 -z-10">
        {mode === 'developer' ? (
          // DEVELOPER: Dark Grid Pattern with Radial Fade
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        ) : (
          // BUSINESS: Subtle spotlight effect on top of the global gradient
          <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent"></div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Text Content */}
          <div className="lg:col-span-6 text-center lg:text-left z-10">
            
            {/* Animated Badge */}
            <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-8 transition-all duration-500 transform hover:scale-105 cursor-default ${
              mode === 'business' 
                ? 'bg-white/60 backdrop-blur-md text-blue-700 border border-white/60 shadow-lg shadow-blue-500/10' 
                : 'bg-gray-800/50 backdrop-blur-md text-green-400 border border-green-500/20 font-mono'
            }`}>
              {active.icon}
              <span className="ml-2">{active.badge}</span>
            </div>

            {/* Headline with Staggered Entrance */}
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 transition-all duration-500 ${
               mode === 'business' ? 'text-slate-900 drop-shadow-sm' : 'text-white'
            }`}>
              {active.title}
              <span className={`block mt-2 bg-clip-text text-transparent bg-gradient-to-r animate-gradient-x pb-2 ${
                mode === 'business' 
                  ? 'from-blue-600 via-purple-600 to-pink-600' 
                  : 'from-green-400 via-emerald-500 to-teal-400'
              }`}>
                {active.highlight}
              </span>
            </h1>

            {/* Description */}
            <p className={`text-lg sm:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed transition-colors duration-500 ${
               mode === 'business' ? 'text-slate-600' : 'text-gray-400'
            }`}>
              {active.description}
            </p>

            {/* Interactive Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="#contact" className={`group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 hover:scale-[1.02] ${
                mode === 'business' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-xl shadow-blue-600/20' 
                  : 'bg-green-600 hover:bg-green-700 font-mono shadow-lg shadow-green-500/20'
              }`}>
                {active.ctaPrimary}
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                {/* Shine Effect */}
                <div className="absolute inset-0 rounded-xl overflow-hidden">
                   <div className="absolute top-0 left-0 w-full h-full bg-white/20 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                </div>
              </Link>
              
              <Link href="#portfolio" className={`inline-flex items-center justify-center px-8 py-4 text-base font-bold transition-all duration-200 border rounded-xl hover:scale-[1.02] ${
                mode === 'business' 
                  ? 'bg-white/40 backdrop-blur-md border-white/60 text-slate-800 hover:bg-white/60 shadow-sm' 
                  : 'border-gray-700 text-gray-300 hover:bg-gray-800 font-mono'
              }`}>
                {mode === 'business' ? <PlayCircle className="w-5 h-5 mr-2 text-slate-900" /> : <Command className="w-4 h-4 mr-2" />}
                {active.ctaSecondary}
              </Link>
            </div>

            {/* Stats / Trust Indicators */}
            <div className={`mt-12 pt-8 border-t flex items-center justify-center lg:justify-start gap-8 transition-colors duration-500 ${
               mode === 'business' ? 'border-slate-300/50' : 'border-gray-800'
            }`}>
              <div className="flex items-center gap-2 group cursor-default">
                <div className={`w-2 h-2 rounded-full ring-4 transition-all duration-300 ${mode === 'business' ? 'bg-green-500 ring-green-100 group-hover:ring-green-200' : 'bg-green-400 animate-pulse ring-green-900/30'}`}></div>
                <span className={`text-sm font-bold ${mode === 'business' ? 'text-slate-700' : 'text-gray-400'}`}>
                    {active.stat1}
                </span>
              </div>
              <div className="flex items-center gap-2 group cursor-default">
                <div className={`w-2 h-2 rounded-full ring-4 transition-all duration-300 ${mode === 'business' ? 'bg-blue-500 ring-blue-100 group-hover:ring-blue-200' : 'bg-purple-400 ring-purple-900/30'}`}></div>
                <span className={`text-sm font-bold ${mode === 'business' ? 'text-slate-700' : 'text-gray-400'}`}>
                    {active.stat2}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: The Visual Metaphor */}
          <div className="lg:col-span-6 mt-16 lg:mt-0 relative perspective-1000">
            <div className={`relative rounded-2xl p-6 transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1 ${
              mode === 'business' 
                ? 'bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)]' 
                : 'bg-[#0D1117] shadow-2xl shadow-purple-500/10 border border-gray-800 font-mono text-sm'
            }`}>
              
              {/* Window Controls (Mac Style) */}
              <div className="flex gap-2 mb-6 opacity-80">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-sm"></div>
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-sm"></div>
                <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-sm"></div>
              </div>

              {/* Dynamic Content Window */}
              <div className="space-y-4 min-h-[280px]">
                {mode === 'business' ? (
                  // BUSINESS VISUAL: Interactive Dashboard
                  <div className="space-y-4 animate-fade-in-up">
                    <div className="flex items-center justify-between p-4 bg-white/70 rounded-xl shadow-sm border border-white/60 transition-transform hover:scale-[1.02]">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-blue-200 shadow-lg">
                          1
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-lg">Total Sales</p>
                          <p className="text-sm text-slate-500">Real-time Analytics</p>
                        </div>
                      </div>
                      <span className="text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full text-sm border border-green-100">
                        +124% 
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/70 rounded-xl shadow-sm border border-white/60 transition-transform hover:scale-[1.02] delay-100">
                       <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold shadow-purple-200 shadow-lg">
                          2
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-lg">Active Users</p>
                          <p className="text-sm text-slate-500">Currently Online</p>
                        </div>
                      </div>
                      <span className="text-slate-900 font-bold text-xl">14.2k</span>
                    </div>

                    <div className="h-24 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 group cursor-pointer hover:border-blue-400 transition-colors">
                      <span className="text-slate-400 font-bold group-hover:text-blue-500 transition-colors">
                         + Add Your Business Logic
                      </span>
                    </div>
                  </div>
                ) : (
                  // DEVELOPER VISUAL: VS Code Style with line numbers and syntax highlighting
                  <div className="text-gray-300 font-mono text-sm leading-relaxed">
                    <div className="grid grid-cols-[30px_1fr] gap-2">
                        {/* Line Numbers */}
                        <div className="text-gray-600 text-right select-none flex flex-col">
                            <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span>
                        </div>
                        {/* Code Content */}
                        <div className="flex flex-col">
                            <p><span className="text-purple-400">import</span> {'{'} <span className="text-yellow-200">NextResponse</span> {'}'} <span className="text-purple-400">from</span> <span className="text-green-400">'next/server'</span>;</p>
                            <p className="h-4"></p>
                            <p><span className="text-purple-400">export</span> <span className="text-purple-400">async</span> <span className="text-blue-400">function</span> <span className="text-yellow-200">GET</span>() {'{'}</p>
                            <p className="pl-4"><span className="text-gray-500">// Initialize High-Performance Logic</span></p>
                            <p className="pl-4"><span className="text-purple-400">const</span> <span className="text-blue-300">data</span> = <span className="text-purple-400">await</span> <span className="text-blue-300">db</span>.<span className="text-yellow-200">query</span>({'{'}</p>
                            <p className="pl-8">speed: <span className="text-green-400">'lightning'</span>,</p>
                            <p className="pl-8">security: <span className="text-green-400">'max_level'</span></p>
                            <p className="pl-4">{'}'});</p>
                            <p className="h-4"></p>
                            <p className="pl-4"><span className="text-purple-400">return</span> <span className="text-yellow-200">NextResponse</span>.<span className="text-blue-300">json</span>(<span className="text-blue-300">data</span>);</p>
                            <p>{'}'}<span className="animate-pulse inline-block w-2 h-4 bg-green-400 ml-1 align-middle"></span></p>
                        </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Floating Decorative Elements (The "Wow" stickers) */}
            <div className={`absolute -top-6 -right-6 w-16 h-16 rounded-2xl flex items-center justify-center animate-bounce duration-[3000ms] shadow-xl z-20 ${
               mode === 'business' 
                ? 'bg-gradient-to-br from-white to-blue-50 border border-white text-blue-600' 
                : 'bg-gray-800 border border-gray-700 text-yellow-400'
            }`}>
              {mode === 'business' ? <Rocket className="w-8 h-8" /> : <Terminal className="w-8 h-8" />}
            </div>
            
            <div className={`absolute -bottom-6 -left-6 w-14 h-14 rounded-2xl flex items-center justify-center animate-bounce duration-[4000ms] shadow-xl z-20 ${
               mode === 'business' 
                ? 'bg-gradient-to-br from-white to-green-50 border border-white text-green-600' 
                : 'bg-gray-800 border border-gray-700 text-blue-400'
            }`}>
              {/* FIXED: Now using the imported Code component */}
              {mode === 'business' ? <CheckCircle2 className="w-8 h-8" /> : <Code className="w-8 h-8" />}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}