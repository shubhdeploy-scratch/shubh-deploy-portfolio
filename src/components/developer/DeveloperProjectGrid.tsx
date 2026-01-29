'use client';

import { motion } from "framer-motion";
import { Code2, ExternalLink, Cpu, Layout } from "lucide-react";
import { useState } from "react";

export default function DeveloperProjectGrid({ data }: any) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <h2 className="text-4xl font-bold text-white mb-4 italic underline decoration-blue-500 underline-offset-8">
            {data.title}
          </h2>
          <p className="text-zinc-500 max-w-md">
            {data.description}
          </p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500 border border-zinc-800 px-3 py-1 rounded">
            <Cpu className="w-3 h-3" /> {data.status}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {data.projects.map((project: any, index: number) => (
          <motion.div
            key={index}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="group relative bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden h-[400px] cursor-none" // Kept cursor-none for that specific hacker feel
            whileHover={{ y: -5 }}
          >
            {/* Card Content */}
            <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            
            <div className="relative p-8 h-full flex flex-col justify-between z-10">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-700">
                    {hoveredIndex === index ? <Code2 className="text-blue-400" /> : <Layout className="text-zinc-400" />}
                  </div>
                  <ExternalLink className="text-zinc-600 group-hover:text-white transition-colors" />
                </div>
                
                {hoveredIndex === index ? (
                  // Technical View (Code Reveal)
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-sm space-y-4">
                    <p className="text-blue-400">// Stack</p>
                    <div className="flex gap-2 flex-wrap">
                      {project.tech.map((t: string) => (
                        <span key={t} className="bg-zinc-900 px-2 py-1 rounded text-zinc-400 border border-zinc-800">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 p-4 bg-black/50 rounded border border-white/5 italic text-zinc-500 whitespace-pre-wrap">
                      {project.codeSnippet}
                    </div>
                  </motion.div>
                ) : (
                  // Visual View (Standard)
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h3 className="text-3xl font-bold text-white mb-3">{project.title}</h3>
                    <p className="text-zinc-400 leading-relaxed">{project.description}</p>
                  </motion.div>
                )}
              </div>

              <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Project_Status: Live</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}