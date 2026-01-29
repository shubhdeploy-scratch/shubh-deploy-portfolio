import { Rocket, Terminal } from 'lucide-react';

export const heroData = {
  business: {
    badge: "Digital Growth Agency",
    title: "We Turn Complex Code Into ",
    highlight: "Simple Growth.",
    description: "You don't need to understand code to understand results. We build fast, secure, and beautiful websites that bring customers to your door.",
    ctaPrimary: "Start My Project",
    ctaSecondary: "View Our Work",
    stat1: "100% Mobile Friendly",
    stat2: "SEO Optimized",
    icon: <Rocket className="w-5 h-5 text-blue-600" />
  },
  developer: {
    badge: "Full-Stack Engineering",
    title: "Ship Scalable Apps With ",
    highlight: "Next.js & TypeSafety.",
    description: "Production-ready architecture. We leverage SSR, Edge Functions, and Tailwind to build performant web applications that scale effortlessly.",
    ctaPrimary: "git clone project",
    ctaSecondary: "View GitHub / Stack",
    stat1: "Lighthouse Score: 100",
    stat2: "< 100ms TTI",
    icon: <Terminal className="w-5 h-5 text-cyan-400" />
  }
};