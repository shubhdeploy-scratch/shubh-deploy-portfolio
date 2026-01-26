'use client';

import { useView } from '@/context/ViewContext';
import { Star, Quote, GitPullRequest, CheckCircle2, MessageSquare, ThumbsUp, GitMerge } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    name: "Amit Sharma",
    role: "Founder, GreenOrganics",
    avatar: "/api/placeholder/100/100", // Replace with real avatars later
    business: {
      quote: "ShubhDeploy completely transformed our online presence. Our sales doubled within the first month of launching the new site.",
      rating: 5
    },
    developer: {
      prId: "#402",
      prTitle: "feat: optimize-conversion-funnel",
      comment: "LGTM! The load times are insane (sub 100ms). The checkout flow logic is rock solid. Merging this immediately.",
      status: "Approved"
    }
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "CTO, TechFlow",
    avatar: "/api/placeholder/100/100",
    business: {
      quote: "They are not just coders, they are problem solvers. The dashboard they built saved us 20 hours of manual work every week.",
      rating: 5
    },
    developer: {
      prId: "#815",
      prTitle: "fix: automated-reporting-pipeline",
      comment: "Code quality is top-notch. Love the use of tRPC for type safety. No bugs found during QA. Great work.",
      status: "Merged"
    }
  },
  {
    id: 3,
    name: "Rajiv Malhotra",
    role: "Director, EduSmart",
    avatar: "/api/placeholder/100/100",
    business: {
      quote: "Professional, fast, and incredibly creative. The website looks stunning on mobile and desktop. Highly recommended!",
      rating: 5
    },
    developer: {
      prId: "#229",
      prTitle: "chore: ui-responsive-refactor",
      comment: "Responsive breakpoints are handled perfectly. The mobile navigation animation is smooth (60fps). Shipping it. 🚀",
      status: "Approved"
    }
  }
];

export default function Testimonials() {
  const { mode } = useView();

  return (
    <section id="testimonials" className="py-12 relative transition-colors duration-500 overflow-hidden">
      
      {/* Background Decorator */}
      <div className="absolute inset-0 -z-10">
         {mode === 'business' ? (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-100/40 to-purple-100/40 blur-[100px] rounded-full"></div>
         ) : (
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
         )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold mb-4 ${mode === 'business' ? 'text-slate-900' : 'text-white'}`}>
            {mode === 'business' ? "Loved by Clients" : "Code Reviews"}
          </h2>
          <p className={`text-lg ${mode === 'business' ? 'text-slate-600' : 'text-gray-400 font-mono'}`}>
            {mode === 'business' 
              ? "Don't just take our word for it. Here's what others say."
              : "Feedback from our collaborators and open-source contributions."
            }
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div 
              key={t.id}
              style={{ animationDelay: `${i * 150}ms` }}
              className={`relative p-8 rounded-2xl transition-all duration-500 animate-fade-in-up hover:-translate-y-2 ${
                mode === 'business'
                  ? 'bg-white/40 backdrop-blur-md border border-white/60 shadow-lg hover:shadow-xl'
                  : 'bg-[#0D1117] border border-gray-800 hover:border-gray-600'
              }`}
            >
              
              {mode === 'business' ? (
                // BUSINESS VIEW: Standard Testimonial
                <>
                  <Quote className="w-10 h-10 text-blue-100 absolute top-6 right-6" />
                  
                  <div className="flex gap-1 mb-6 text-yellow-400">
                    {[...Array(t.business.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>

                  <p className="text-slate-700 leading-relaxed mb-6 font-medium relative z-10">
                    "{t.business.quote}"
                  </p>

                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-bold text-xl shadow-md">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{t.name}</h4>
                      <p className="text-sm text-slate-500">{t.role}</p>
                    </div>
                  </div>
                </>
              ) : (
                // DEVELOPER VIEW: GitHub PR Review Style
                <div className="font-mono text-sm h-full flex flex-col">
                  {/* PR Header */}
                  <div className="flex items-center gap-2 text-gray-400 border-b border-gray-800 pb-3 mb-4">
                    <GitPullRequest className="w-4 h-4 text-purple-400" />
                    <span>{t.developer.prId}</span>
                    <span className="text-gray-600">in</span>
                    <span className="text-blue-400 truncate max-w-[120px]">{t.developer.prTitle}</span>
                  </div>

                  {/* Comment Body */}
                  <div className="flex gap-3 mb-4">
                     <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700 text-gray-400 flex-shrink-0">
                        {t.name.charAt(0)}
                     </div>
                     <div className="bg-[#161b22] border border-gray-700 rounded-md p-3 relative flex-grow">
                        {/* Triangle pointing left */}
                        <div className="absolute top-3 -left-[6px] w-3 h-3 bg-[#161b22] border-l border-t border-gray-700 transform -rotate-45"></div>
                        
                        <p className="text-gray-300 leading-relaxed">
                          {t.developer.comment}
                        </p>
                     </div>
                  </div>

                  {/* PR Status Footer */}
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 bg-[#1f2428] border border-green-500/30 text-green-400 px-3 py-1 rounded-full text-xs">
                      {t.developer.status === "Merged" ? <GitMerge className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                      {t.developer.status}
                    </div>
                    <div className="flex gap-2 text-gray-500">
                      <ThumbsUp className="w-4 h-4 hover:text-gray-300 cursor-pointer" />
                      <MessageSquare className="w-4 h-4 hover:text-gray-300 cursor-pointer" />
                    </div>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* Optional: "Join them" CTA */}
        {/* {mode === 'business' && (
           <div className="mt-16 text-center animate-fade-in-up">
              <p className="text-slate-500 mb-4">Trusted by innovative companies across India.</p>
              <div className="flex justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                 Placeholders for logos
                 <div className="h-8 w-24 bg-slate-300 rounded"></div>
                 <div className="h-8 w-24 bg-slate-300 rounded"></div>
                 <div className="h-8 w-24 bg-slate-300 rounded"></div>
                 <div className="h-8 w-24 bg-slate-300 rounded hidden sm:block"></div>
              </div>
           </div>
        )} */}

      </div>
    </section>
  );
}