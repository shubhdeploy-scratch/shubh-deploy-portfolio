'use client';

import { useView } from '@/context/ViewContext';
import { useState } from 'react';
import { Plus, Minus, HelpCircle, Terminal, ChevronRight, ChevronDown } from 'lucide-react';

export default function FAQ() {
  const { mode } = useView();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      id: 1,
      // Business
      bizQuestion: "How long does it take to build a website?",
      bizAnswer: "It depends on the size. A simple business site takes 1-2 weeks, while a complex e-commerce store might take 4-6 weeks.",
      // Developer
      devQuestion: "What is your estimated Time to First Byte (TTFB)?",
      devAnswer: "We target <100ms on Edge networks (Vercel/Cloudflare). We use ISR (Incremental Static Regeneration) to ensure content is always fresh but served statically.",
    },
    {
      id: 2,
      bizQuestion: "Do I own the code after you finish?",
      bizAnswer: "Yes! 100%. Once the project is paid for, you own every line of code, the domain, and the design assets. No lock-ins.",
      devQuestion: "Is the repo ownership transferred upon handoff?",
      devAnswer: "Absolutely. We transfer the full Git repository (GitHub/GitLab) with full commit history and environment variables documentation.",
    },
    {
      id: 3,
      bizQuestion: "Will my website work on mobile phones?",
      bizAnswer: "Absolutely. We design 'Mobile First', meaning we make sure it looks perfect on phones before we even touch the desktop version.",
      devQuestion: "How do you handle responsive breakpoints?",
      devAnswer: "We use Tailwind's utility-first breakpoints (sm, md, lg, xl). The UI is fully fluid and tested on iOS Safari and Chrome Android.",
    },
    {
      id: 4,
      bizQuestion: "Do you provide hosting and maintenance?",
      bizAnswer: "Yes, we can manage everything for you for a small monthly fee, so you never have to worry about updates or servers.",
      devQuestion: "What is your deployment & CI/CD strategy?",
      devAnswer: "We deploy to Vercel/AWS. We set up CI/CD pipelines to auto-deploy on push to main, with preview URLs for every pull request.",
    }
  ];

  return (
    <section id="faq" className="py-12 relative transition-colors duration-500">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className={`inline-flex items-center justify-center p-3 rounded-full mb-4 ${
             mode === 'business' ? 'bg-blue-100 text-blue-600' : 'bg-gray-800 text-green-400'
          }`}>
            {mode === 'business' ? <HelpCircle className="w-6 h-6" /> : <Terminal className="w-6 h-6" />}
          </div>
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${mode === 'business' ? 'text-slate-900' : 'text-white'}`}>
            {mode === 'business' ? "Frequently Asked Questions" : "Documentation & Debugging"}
          </h2>
          <p className={mode === 'business' ? 'text-slate-600' : 'text-gray-400 font-mono'}>
            {mode === 'business' ? "Got questions? We've got answers." : "Common runtime queries and architectural decisions."}
          </p>
        </div>

        {/* FAQ LIST */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={faq.id}
              className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                mode === 'business' 
                  ? 'bg-white/40 backdrop-blur-sm border border-white/60 shadow-sm hover:shadow-md' 
                  : 'bg-[#0D1117] border border-gray-800'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className={`w-full flex items-center justify-between p-6 text-left transition-colors ${
                  mode === 'business' 
                    ? 'hover:bg-white/50' 
                    : 'hover:bg-gray-800/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`text-sm font-mono opacity-50 ${mode === 'business' ? 'text-slate-400' : 'text-gray-600'}`}>
                    0{faq.id}
                  </span>
                  <span className={`font-bold text-lg ${
                    mode === 'business' ? 'text-slate-800' : 'text-green-400 font-mono'
                  }`}>
                    {mode === 'business' ? faq.bizQuestion : `> ${faq.devQuestion}`}
                  </span>
                </div>
                
                {/* Icon Toggle */}
                <div className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                   {mode === 'business' 
                     ? <ChevronDown className="w-5 h-5 text-slate-400" />
                     : <ChevronRight className={`w-5 h-5 ${openIndex === index ? 'rotate-90 text-green-400' : 'text-gray-600'}`} />
                   }
                </div>
              </button>

              {/* Answer Dropdown */}
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className={`p-6 pt-0 leading-relaxed ${
                  mode === 'business' ? 'text-slate-600' : 'text-gray-400 font-mono text-sm border-l-2 border-gray-800 ml-6 pl-6 mb-4'
                }`}>
                  {mode === 'business' ? faq.bizAnswer : `// ${faq.devAnswer}`}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Helper */}
        <div className="mt-12 text-center">
           <p className={`text-sm ${mode === 'business' ? 'text-slate-500' : 'text-gray-500 font-mono'}`}>
              {mode === 'business' 
                ? "Still have questions? Chat with us directly." 
                : "Error: Query not found? Initialize manual handshake via Contact form."}
           </p>
        </div>

      </div>
    </section>
  );
}