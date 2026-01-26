'use client';

import { useView } from '@/context/ViewContext';
import { Search, PenTool, Code2, Rocket, GitCommit, Box, ShieldCheck, CloudLightning } from 'lucide-react';

export default function Process() {
  const { mode } = useView();

  const steps = [
    {
      id: 1,
      // Business
      bizTitle: "Discovery",
      bizDesc: "We start by understanding your business goals and target audience.",
      bizIcon: <Search className="w-6 h-6" />,
      // Developer
      devTitle: "git init",
      devDesc: "Repo setup, environment configuration, and architectural planning.",
      devIcon: <GitCommit className="w-6 h-6" />,
    },
    {
      id: 2,
      bizTitle: "Design & Prototype",
      bizDesc: "We create visual mockups so you can see the future before we build it.",
      bizIcon: <PenTool className="w-6 h-6" />,
      devTitle: "npm run build",
      devDesc: "Component development, state management, and asset optimization.",
      devIcon: <Box className="w-6 h-6" />,
    },
    {
      id: 3,
      bizTitle: "Development",
      bizDesc: "Our team writes clean, fast code to bring the designs to life.",
      bizIcon: <Code2 className="w-6 h-6" />,
      devTitle: "npm test",
      devDesc: "Unit testing, integration testing, and linting checks.",
      devIcon: <ShieldCheck className="w-6 h-6" />,
    },
    {
      id: 4,
      bizTitle: "Launch",
      bizDesc: "We deploy your site to the world and ensure everything runs smoothly.",
      bizIcon: <Rocket className="w-6 h-6" />,
      devTitle: "vercel deploy --prod",
      devDesc: "Edge network distribution, cache warming, and SSL propagation.",
      devIcon: <CloudLightning className="w-6 h-6" />,
    }
  ];

  return (
    <section id="process" className="py-24 relative overflow-hidden transition-colors duration-500">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${mode === 'business' ? 'text-slate-900' : 'text-white'}`}>
            {mode === 'business' ? "How We Work" : "CI/CD Pipeline"}
          </h2>
          <p className={`max-w-2xl mx-auto text-lg ${mode === 'business' ? 'text-slate-600' : 'text-gray-400 font-mono'}`}>
            {mode === 'business' 
              ? "A simple, transparent process from idea to launch."
              : "Our automated workflow for shipping production-grade code."
            }
          </p>
        </div>

        {/* THE TIMELINE */}
        <div className="relative">
          
          {/* Connecting Line (Desktop Only) */}
          <div className={`absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 hidden md:block ${
            mode === 'business' 
              ? 'bg-gradient-to-b from-blue-200 via-purple-200 to-pink-200' 
              : 'bg-gray-800'
          }`}></div>

          <div className="space-y-8 md:space-y-12">
            {steps.map((step, index) => (
              <div key={step.id} className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-0 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}>
                
                {/* Content Side */}
                <div className="flex-1 w-full md:w-1/2 md:px-12">
                   <div className={`p-8 rounded-2xl relative transition-all duration-500 hover:-translate-y-1 ${
                      mode === 'business'
                        ? 'bg-white/40 backdrop-blur-md border border-white/50 shadow-lg text-left'
                        : 'bg-[#0D1117] border border-gray-800 font-mono hover:border-green-500/30 text-left'
                   }`}>
                      {/* Step Number Background */}
                      <span className={`absolute -top-4 -right-4 text-6xl font-black opacity-5 pointer-events-none ${
                        mode === 'business' ? 'text-blue-900' : 'text-white'
                      }`}>
                        0{step.id}
                      </span>

                      <h3 className={`text-xl font-bold mb-3 ${
                        mode === 'business' ? 'text-slate-900' : 'text-green-400'
                      }`}>
                        {mode === 'business' ? step.bizTitle : step.devTitle}
                      </h3>
                      <p className={`leading-relaxed ${
                         mode === 'business' ? 'text-slate-600' : 'text-gray-400 text-sm'
                      }`}>
                        {mode === 'business' ? step.bizDesc : `> ${step.devDesc}`}
                      </p>
                   </div>
                </div>

                {/* Center Icon/Node - HIDDEN ON MOBILE */}
                <div className="relative flex-shrink-0 z-10 hidden md:block">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
                    mode === 'business'
                      ? 'bg-white border-blue-100 text-blue-600 shadow-xl'
                      : 'bg-gray-900 border-gray-800 text-green-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                  }`}>
                    {mode === 'business' ? step.bizIcon : step.devIcon}
                  </div>
                  
                  {/* Connecting Pulse (Dev Mode) */}
                  {mode === 'developer' && (
                     <div className="absolute inset-0 rounded-full bg-green-500/20 animate-ping"></div>
                  )}
                </div>

                {/* Empty Side (For balance on desktop) */}
                <div className="flex-1 w-full md:w-1/2 hidden md:block"></div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}