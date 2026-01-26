'use client';

import { useView } from '@/context/ViewContext';
import { Layout, Smartphone, Zap, Database, Lock, Globe, ArrowUpRight, Terminal } from 'lucide-react';

export default function Services() {
  const { mode } = useView();

  const services = [
    {
      id: 1,
      icon: <Layout className="w-8 h-8" />,
      // We use a gradient string for the icon background to make it pop
      colorClass: "from-blue-400 to-blue-600", 
      shadowClass: "group-hover:shadow-blue-500/30",
      business: {
        title: "Custom Web Design",
        desc: "We build websites that look great on any device and match your brand perfectly.",
        benefit: "Result: A professional look that builds trust."
      },
      developer: {
        title: "Frontend Architecture",
        desc: "Component-based UI using React & Tailwind CSS with responsive breakpoints.",
        tech: ["React.js", "Tailwind", "Framer Motion"]
      }
    },
    {
      id: 2,
      icon: <Zap className="w-8 h-8" />,
      colorClass: "from-orange-400 to-red-500",
      shadowClass: "group-hover:shadow-orange-500/30",
      business: {
        title: "Speed Optimization",
        desc: "Slow sites lose customers. We make sure your pages load instantly.",
        benefit: "Result: Better Google rankings & happier users."
      },
      developer: {
        title: "Performance Engineering",
        desc: "Core Web Vitals optimization, image pre-loading, and code splitting.",
        tech: ["Next.js SSR", "Edge Functions", "Lighthouse 100"]
      }
    },
    {
      id: 3,
      icon: <Database className="w-8 h-8" />,
      colorClass: "from-purple-400 to-indigo-600",
      shadowClass: "group-hover:shadow-purple-500/30",
      business: {
        title: "Business Systems",
        desc: "Need to manage inventory or bookings? We build tools to help you run your business.",
        benefit: "Result: Save time and reduce errors."
      },
      developer: {
        title: "Backend & Database",
        desc: "Scalable REST APIs connected to secure SQL/NoSQL databases.",
        tech: ["Node.js", "PostgreSQL", "Prisma ORM"]
      }
    },
    {
      id: 4,
      icon: <Smartphone className="w-8 h-8" />,
      colorClass: "from-pink-400 to-rose-600",
      shadowClass: "group-hover:shadow-pink-500/30",
      business: {
        title: "Mobile First",
        desc: "Most of your customers use phones. We ensure your site works perfectly on small screens.",
        benefit: "Result: Capture the mobile audience."
      },
      developer: {
        title: "Responsive UX/UI",
        desc: "Mobile-first approach using flexbox/grid and touch-optimized interactions.",
        tech: ["PWA Support", "Touch Events", "Viewport Opt"]
      }
    },
    {
      id: 5,
      icon: <Globe className="w-8 h-8" />,
      colorClass: "from-teal-400 to-emerald-600",
      shadowClass: "group-hover:shadow-teal-500/30",
      business: {
        title: "SEO Ready",
        desc: "We structure your site so people can actually find you on Google.",
        benefit: "Result: More organic traffic."
      },
      developer: {
        title: "Semantic HTML & SEO",
        desc: "Proper meta tags, semantic markup, and dynamic sitemap generation.",
        tech: ["NextSEO", "JSON-LD", "Robots.txt"]
      }
    },
    {
      id: 6,
      icon: <Lock className="w-8 h-8" />,
      colorClass: "from-indigo-400 to-violet-600",
      shadowClass: "group-hover:shadow-indigo-500/30",
      business: {
        title: "Secure & Safe",
        desc: "We keep your data and your customers' data safe from hackers.",
        benefit: "Result: Peace of mind."
      },
      developer: {
        title: "Security Best Practices",
        desc: "OWASP protection, SSL/TLS encryption, and input sanitization.",
        tech: ["Auth.js", "HTTPS", "Data Encryption"]
      }
    }
  ];

  return (
    <section id="services" className="py-12 transition-colors duration-500 relative">
      {/* Background Decorator (Optional) */}
      {mode === 'business' && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-7xl opacity-30 pointer-events-none radial-gradient-fade"></div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-4 ${
            mode === 'business' ? 'bg-blue-100 text-blue-700' : 'bg-gray-800 text-green-400 border border-gray-700'
          }`}>
             {mode === 'business' ? '✨ Our Expertise' : '>_ capabilities'}
          </div>
          <h2 className={`text-4xl md:text-5xl font-extrabold mb-6 tracking-tight ${
            mode === 'business' ? 'text-slate-900' : 'text-white'
          }`}>
            {mode === 'business' ? (
              <>Solutions Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Growth</span></>
            ) : (
              <span className="font-mono text-white">System.<span className="text-green-400">Architecture</span></span>
            )}
          </h2>
          <p className={`max-w-2xl mx-auto text-xl ${
            mode === 'business' ? 'text-slate-600' : 'text-gray-400 font-mono'
          }`}>
            {mode === 'business' 
              ? "We don't just write code. We build digital engines that drive your business forward."
              : "// Comprehensive tech stack analysis and implementation strategies."
            }
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.id}
              // Staggered Animation Delay via inline style
              style={{ animationDelay: `${index * 100}ms` }}
              className={`group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up ${
                mode === 'business'
                  ? `bg-white/40 backdrop-blur-md border border-white/60 shadow-lg hover:shadow-2xl ${service.shadowClass}`
                  : 'bg-[#0D1117] border border-gray-800 hover:border-gray-600 hover:shadow-2xl hover:shadow-green-900/10'
              }`}
            >
              
              {/* Card Hover Gradient Overlay (Business Mode) */}
              {mode === 'business' && (
                <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${service.colorClass}`}></div>
              )}

              {/* Icon Container */}
              <div className={`relative mb-8 inline-flex p-4 rounded-2xl transition-all duration-500 group-hover:scale-110 shadow-sm ${
                mode === 'business'
                  ? `bg-gradient-to-br ${service.colorClass} text-white shadow-lg`
                  : 'bg-gray-800 text-green-400 border border-gray-700 group-hover:text-white group-hover:border-green-500'
              }`}>
                {service.icon}
              </div>

              {/* Content */}
              <div className="relative space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className={`text-2xl font-bold ${
                    mode === 'business' ? 'text-slate-900' : 'text-gray-100 font-mono'
                  }`}>
                    {mode === 'business' ? service.business.title : service.developer.title}
                  </h3>
                  {/* Subtle Arrow Icon on Hover */}
                  <ArrowUpRight className={`w-5 h-5 transition-all duration-300 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 ${
                     mode === 'business' ? 'text-slate-400' : 'text-green-400'
                  }`} />
                </div>
                
                <p className={`leading-relaxed text-base ${
                  mode === 'business' ? 'text-slate-600' : 'text-gray-400 text-sm font-mono'
                }`}>
                  {mode === 'business' ? service.business.desc : `// ${service.developer.desc}`}
                </p>

                {/* Footer Area */}
                <div className={`pt-6 mt-2 border-t transition-colors ${
                  mode === 'business' ? 'border-slate-200/60' : 'border-gray-800'
                }`}>
                  {mode === 'business' ? (
                    <div className="flex items-center gap-2">
                       <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.colorClass}`}></span>
                       <p className="text-sm font-bold text-slate-700">
                         {service.business.benefit}
                       </p>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {service.developer.tech.map((tech) => (
                        <span key={tech} className="flex items-center gap-1 text-[11px] px-2 py-1 rounded bg-gray-800 text-gray-300 border border-gray-700 font-mono group-hover:border-gray-500 transition-colors">
                          <Terminal className="w-3 h-3" />
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}