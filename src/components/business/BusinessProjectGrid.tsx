'use client';

import { motion } from "framer-motion";
import { ArrowUpRight, Layout, TrendingUp } from "lucide-react";

export default function BusinessProjectGrid({ data }: any) {
  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            {data.title}
          </h2>
          <p className="text-slate-600 max-w-md text-lg">
            {data.description}
          </p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-xs text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
            <TrendingUp className="w-3 h-3" /> {data.status}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {data.projects.map((project: any, index: number) => (
          <motion.div
            key={index}
            className="group relative bg-white border border-slate-200 rounded-3xl overflow-hidden h-[400px] shadow-sm hover:shadow-xl transition-all duration-500"
            whileHover={{ y: -8 }}
          >
            {/* Visual Gradient Header */}
            <div className={`h-2/5 bg-gradient-to-br ${project.color} opacity-50 group-hover:opacity-100 transition-opacity duration-500 relative`}>
               <div className="absolute top-6 left-6 p-3 bg-white/80 backdrop-blur-md rounded-2xl shadow-sm">
                 <Layout className="w-6 h-6 text-slate-700" />
               </div>
            </div>
            
            <div className="p-8 flex flex-col justify-between h-3/5">
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-3">{project.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <div className="flex gap-2">
                  {project.tags.map((tag: string) => (
                    <span key={tag} className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}