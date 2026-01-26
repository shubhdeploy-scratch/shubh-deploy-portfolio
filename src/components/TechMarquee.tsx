'use client';
import { useView } from '@/context/ViewContext';

export default function TechMarquee() {
  const { mode } = useView();
  
  const techStack = [
    "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "AWS", "Vercel", "Stripe", "Prisma", "Framer Motion", "Docker"
  ];
  
  const bizClients = [
    "E-Commerce", "Healthcare", "Education", "Real Estate", "Startups", "SaaS", "Consulting", "Retail", "Logistics", "Travel", "FinTech"
  ];

  // Combine items to ensure seamless loop (Double the list)
  const baseItems = mode === 'business' ? bizClients : techStack;
  const items = [...baseItems, ...baseItems];

  return (
    <div className={`w-full overflow-hidden py-3 ${
       mode === 'business' ? 'bg-white/30 backdrop-blur-sm border-y border-white/40' : 'bg-black border-y border-gray-800'
    }`}>
      {/* The Logic:
         1. 'flex': Puts items in a row
         2. 'w-max': Forces the container to be as wide as the content (don't wrap)
         3. 'animate-scroll': Moves the row from 0 to -50%
      */}
      <div className="flex w-max animate-scroll gap-16 px-8 hover:[animation-play-state:paused]">
        {items.map((item, index) => (
          <span 
            key={index} 
            className={`text-lg font-bold uppercase tracking-widest whitespace-nowrap ${
               mode === 'business' ? 'text-slate-500' : 'text-gray-500 font-mono'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}