import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

export default function BusinessPortfolio({ data, filter, setFilter, projects }: any) {
  return (
    <>
      {/* 1. Header & Filter */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold mb-4 text-slate-900">
            {data.header.titlePrefix} 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {data.header.titleHighlight}
            </span>
          </h2>
          <p className="text-lg text-slate-600">{data.header.description}</p>
        </div>
        
        <div className="flex p-1 rounded-full bg-white/50 backdrop-blur-md border border-white/50">
          {data.categories.map((cat: any) => (
            <button 
              key={cat.name} 
              onClick={() => setFilter(cat.name)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat.name ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-600 hover:bg-white/50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project: any, index: number) => (
          <div 
            key={project.id}
            style={{ animationDelay: `${index * 150}ms` }}
            className="group relative overflow-hidden rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
          >
            {/* Image Area */}
            <div className="relative h-52 overflow-hidden bg-slate-200 flex flex-col">
               {/* Hover Overlay */}
               <div className="absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center backdrop-blur-[2px]">
                 <span className="bg-white text-blue-900 px-4 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                   View Case Study
                 </span>
               </div>
               {/* Placeholder for Image */}
               {/* 2. Use the Next.js Image Component correctly */}
                {/* <Image 
                  src={project.image}
                  alt="Project Preview"
                  fill // <--- This fills the parent container relative position
                  className="object-top transition-transform duration-700 group-hover:scale-110"
                /> */}
                {/* Browser Window Container */}
{/* <div className="relative h-64 bg-slate-50 border-b border-slate-200 flex flex-col"> */}
  
  {/* 1. Fake Browser Header */}
  <div className="h-8 bg-white/50 backdrop-blur-md border-b border-slate-200 flex items-center px-4 gap-2 z-20 w-full">
    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
    <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
    {/* Fake URL Bar */}
    <div className="ml-3 flex-1 h-5 bg-slate-100 rounded-md border border-slate-200 flex items-center px-3">
      <span className="text-[10px] text-slate-400 font-medium truncate max-w-[150px]">
        {project.link.replace('https://', '')}
      </span>
    </div>
  </div>

  {/* 2. Image Area */}
  <div className="relative flex-1 overflow-hidden w-full">

     {/* The Image */}
     <Image 
       src={project.image} 
       alt={project.title}
       fill
       className="object-top transition-transform duration-700 group-hover:scale-105"
     />
  </div>
{/* </div> */}
            </div>

            {/* Content Area */}
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-1 text-slate-900">{project.title}</h3>
              <p className="text-sm text-slate-500 font-medium mb-4">{project.tagline}</p>
              <p className="mb-8 line-clamp-3 leading-relaxed text-slate-600">{project.description}</p>
              
              <div className="pt-6 border-t border-slate-200 flex justify-between items-center">
                <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-lg border border-green-100">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-bold text-green-700">{project.result}</span>
                </div>
                <a href="#portfolio" className="group/link flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm font-bold">
                   Visit Site <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Footer */}
      <div className="mt-20 text-center">
        <button className="px-10 py-4 rounded-xl font-bold bg-white text-slate-700 shadow-xl shadow-blue-900/5 hover:text-blue-600 hover:shadow-2xl transition-all transform hover:-translate-y-1">
          {data.header.viewAllText}
        </button>
      </div>
    </>
  );
}