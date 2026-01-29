import Link from 'next/link';
import { ArrowRight, Command, Terminal, Code } from 'lucide-react';

export default function DeveloperHero({ data }: { data: any }) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden font-mono">
      {/* Background Grid */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* LEFT: Content */}
          <div className="lg:col-span-6 text-center lg:text-left z-10">
            <div className="inline-flex items-center px-4 py-2 rounded-full text-sm mb-8 bg-slate-900/50 backdrop-blur-md text-cyan-400 border border-cyan-500/20 font-mono">
              {data.icon} <span className="ml-2">{data.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white">
              {data.title}
              <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-emerald-500 to-teal-400 animate-gradient-x">
                {data.highlight}
              </span>
            </h1>

            <p className="text-lg sm:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 text-gray-400 leading-relaxed">
              {data.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="#contact" className="group px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg shadow-green-500/20 flex items-center justify-center font-mono hover:scale-[1.02] transition-all">
                {data.ctaPrimary} <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="#portfolio" className="px-8 py-4 border border-gray-700 text-gray-300 hover:bg-gray-800 rounded-xl flex items-center justify-center font-mono hover:scale-[1.02] transition-all">
                <Command className="w-4 h-4 mr-2" /> {data.ctaSecondary}
              </Link>
            </div>
            
            {/* Stats */}
            <div className="mt-12 pt-8 border-t border-gray-800 flex items-center justify-center lg:justify-start gap-8">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse ring-4 ring-green-900/30"></div>
                 <span className="text-sm font-bold text-gray-400">{data.stat1}</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-purple-400 ring-4 ring-purple-900/30"></div>
                 <span className="text-sm font-bold text-gray-400">{data.stat2}</span>
               </div>
            </div>
          </div>

          {/* RIGHT: Visual Metaphor (Code Window) */}
          <div className="lg:col-span-6 mt-16 lg:mt-0 relative perspective-1000">
             <div className="relative rounded-2xl p-6 bg-[#0D1117] shadow-2xl shadow-purple-500/10 border border-gray-800 font-mono text-sm transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1">
                
                {/* Window Controls */}
                <div className="flex gap-2 mb-6 opacity-80">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-sm"></div>
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-sm"></div>
                  <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-sm"></div>
                </div>

                {/* Code Content */}
                <div className="text-gray-300 font-mono text-sm leading-relaxed min-h-[280px]">
                    <div className="grid grid-cols-[30px_1fr] gap-2">
                        {/* Line Numbers */}
                        <div className="text-gray-600 text-right select-none flex flex-col">
                            <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span>
                        </div>
                        {/* Syntax Highlighting */}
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
             </div>

             {/* Floating Stickers (Developer Theme) */}
             <div className="absolute -top-6 -right-6 w-16 h-16 rounded-2xl flex items-center justify-center animate-bounce duration-[3000ms] shadow-xl z-20 bg-gray-800 border border-gray-700 text-yellow-400">
                <Terminal className="w-8 h-8" />
             </div>
             
             <div className="absolute -bottom-6 -left-6 w-14 h-14 rounded-2xl flex items-center justify-center animate-bounce duration-[4000ms] shadow-xl z-20 bg-gray-800 border border-gray-700 text-blue-400">
                <Code className="w-8 h-8" />
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}