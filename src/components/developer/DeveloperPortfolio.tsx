import { GitBranch, Github } from 'lucide-react';

export default function DeveloperPortfolio({ data, filter, setFilter, projects }: any) {
  return (
    <>
      {/* 1. Header & Filter */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold mb-4 font-mono flex items-center gap-3 text-white">
            <GitBranch className="w-8 h-8 text-green-400" />
            <span>{data.header.title}</span>
          </h2>
          <p className="text-lg text-gray-400 font-mono">{data.header.description}</p>
        </div>
        
        <div className="flex p-1 rounded-full bg-gray-900 border border-gray-800">
          {data.categories.map((cat: any) => (
            <button 
              key={cat.name} 
              onClick={() => setFilter(cat.name)}
              className={`px-5 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all duration-300 font-mono ${
                filter === cat.name ? 'bg-green-600 text-black' : 'text-gray-400 hover:text-white'
              }`}
            >
              {cat.icon}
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
            className="group relative overflow-hidden rounded-lg bg-[#0D1117] border border-gray-800 hover:border-gray-600 transition-all duration-500 animate-fade-in-up hover:-translate-y-2"
          >
            {/* Terminal Window Header */}
            <div className="border-b border-gray-800 bg-[#161b22] px-4 py-2 flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
              <span className="ml-2 text-gray-500 font-mono text-xs">{project.title} — bash</span>
            </div>

            {/* Terminal Content (Fake CLI) */}
            <div className="h-48 p-4 bg-[#09090b] text-xs font-mono text-gray-300 space-y-2 overflow-hidden opacity-90 border-b border-gray-800">
               <p>
                 <span className="text-green-400">➜</span> 
                 <span className="text-blue-400"> ~/projects</span> 
                 <span className="text-gray-400">git status</span>
               </p>
               <p className="text-gray-500">On branch {project.stats.branch}</p>
               <p className="text-gray-400">Changes to be committed:</p>
               <p className="pl-4 text-green-400">modified: src/App.tsx</p>
               <p className="pl-4 text-green-400">new file: components/Feature.tsx</p>
               <div className="mt-4 border-t border-gray-800 pt-2">
                 <p className="text-blue-300"># Tech Stack:</p>
                 <p className="text-gray-400">[{project.stack.join(', ')}]</p>
               </div>
            </div>

            {/* Card Content */}
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-1 text-green-400 font-mono">{project.title}</h3>
                  <p className="text-sm text-gray-500 font-mono">
                    Commit: {project.stats.commits} | Stars: {project.stats.stars}
                  </p>
                </div>
                <Github className="w-6 h-6 text-gray-500 hover:text-white transition-colors" />
              </div>

              <p className="mb-8 line-clamp-3 leading-relaxed text-gray-400 text-sm font-mono">
                {`> ${project.description}`}
              </p>
              
              <div className="pt-6 border-t border-gray-800 flex justify-between items-center">
                <div className="flex gap-2 text-xs font-mono">
                   {project.stack.map((tech: string) => (
                     <span key={tech} className="px-2 py-1 rounded bg-gray-800 text-gray-300 border border-gray-700">
                       {tech}
                     </span>
                   ))}
                </div>
                <a href={project.repo} className="text-xs text-blue-400 hover:text-blue-300 hover:underline font-mono">
                   source_code.zip
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Footer */}
      <div className="mt-20 text-center">
        <button className="px-10 py-4 rounded-xl font-bold bg-gray-800 text-green-400 border border-gray-700 hover:bg-gray-700 font-mono transition-all transform hover:-translate-y-1">
          {data.header.viewAllText}
        </button>
      </div>
    </>
  );
}