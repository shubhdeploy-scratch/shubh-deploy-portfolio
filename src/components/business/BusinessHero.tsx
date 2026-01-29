import Link from 'next/link';
import { ArrowRight, PlayCircle, Rocket, CheckCircle2 } from 'lucide-react';

export default function BusinessHero({ data }: { data: any }) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden transition-all duration-700">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/40 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* LEFT: Content */}
          <div className="lg:col-span-6 text-center lg:text-left z-10">
            <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-8 bg-white/60 backdrop-blur-md text-blue-700 border border-white/60 shadow-lg shadow-blue-500/10 cursor-default hover:scale-105 transition-transform">
              {data.icon} <span className="ml-2">{data.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 text-slate-900 drop-shadow-sm">
              {data.title}
              <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-gradient-x pb-2">
                {data.highlight}
              </span>
            </h1>

            <p className="text-lg sm:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed text-slate-600">
              {data.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="#contact" className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 shadow-xl shadow-blue-600/20 hover:scale-[1.02] overflow-hidden">
                {data.ctaPrimary} <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                <div className="absolute inset-0 rounded-xl overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-white/20 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                </div>
              </Link>
              
              <Link href="#portfolio" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold transition-all duration-200 border rounded-xl bg-white/40 backdrop-blur-md border-white/60 text-slate-800 hover:bg-white/60 shadow-sm hover:scale-[1.02]">
                <PlayCircle className="w-5 h-5 mr-2 text-slate-900" /> {data.ctaSecondary}
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 pt-8 border-t border-slate-300/50 flex items-center justify-center lg:justify-start gap-8">
               <div className="flex items-center gap-2 group cursor-default">
                 <div className="w-2 h-2 rounded-full bg-green-500 ring-4 ring-green-100 group-hover:ring-green-200 transition-all"></div>
                 <span className="text-sm font-bold text-slate-700">{data.stat1}</span>
               </div>
               <div className="flex items-center gap-2 group cursor-default">
                 <div className="w-2 h-2 rounded-full bg-blue-500 ring-4 ring-blue-100 group-hover:ring-blue-200 transition-all"></div>
                 <span className="text-sm font-bold text-slate-700">{data.stat2}</span>
               </div>
            </div>
          </div>

          {/* RIGHT: Visual Metaphor (Dashboard Window) */}
          <div className="lg:col-span-6 mt-16 lg:mt-0 relative perspective-1000">
             <div className="relative rounded-2xl p-6 bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1">
                
                {/* Window Controls */}
                <div className="flex gap-2 mb-6 opacity-80">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-sm"></div>
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-sm"></div>
                  <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-sm"></div>
                </div>

                {/* Dashboard Content */}
                <div className="space-y-4 min-h-[280px] animate-fade-in-up">
                    <div className="flex items-center justify-between p-4 bg-white/70 rounded-xl shadow-sm border border-white/60 transition-transform hover:scale-[1.02]">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-blue-200 shadow-lg">1</div>
                        <div>
                          <p className="font-bold text-slate-900 text-lg">Total Sales</p>
                          <p className="text-sm text-slate-500">Real-time Analytics</p>
                        </div>
                      </div>
                      <span className="text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full text-sm border border-green-100">+124%</span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/70 rounded-xl shadow-sm border border-white/60 transition-transform hover:scale-[1.02] delay-100">
                        <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold shadow-purple-200 shadow-lg">2</div>
                        <div>
                          <p className="font-bold text-slate-900 text-lg">Active Users</p>
                          <p className="text-sm text-slate-500">Currently Online</p>
                        </div>
                      </div>
                      <span className="text-slate-900 font-bold text-xl">14.2k</span>
                    </div>

                    <div className="h-24 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 group cursor-pointer hover:border-blue-400 transition-colors">
                      <span className="text-slate-400 font-bold group-hover:text-blue-500 transition-colors">+ Add Your Business Logic</span>
                    </div>
                </div>
             </div>

             {/* Floating Stickers (Business Theme) */}
             <div className="absolute -top-6 -right-6 w-16 h-16 rounded-2xl flex items-center justify-center animate-bounce duration-[3000ms] shadow-xl z-20 bg-gradient-to-br from-white to-blue-50 border border-white text-blue-600">
                <Rocket className="w-8 h-8" />
             </div>
             
             <div className="absolute -bottom-6 -left-6 w-14 h-14 rounded-2xl flex items-center justify-center animate-bounce duration-[4000ms] shadow-xl z-20 bg-gradient-to-br from-white to-green-50 border border-white text-green-600">
                <CheckCircle2 className="w-8 h-8" />
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}