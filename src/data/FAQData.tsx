import { HelpCircle, Terminal } from 'lucide-react';

export const faqData = {
  business: {
    icon: <HelpCircle className="w-6 h-6" />,
    title: "Frequently Asked Questions",
    description: "Got questions? We've got answers.",
    items: [
      {
        id: 1,
        question: "How long does it take to build a website?",
        answer: "It depends on the size. A simple business site takes 1-2 weeks, while a complex e-commerce store might take 4-6 weeks."
      },
      {
        id: 2,
        question: "Do I own the code after you finish?",
        answer: "Yes! 100%. Once the project is paid for, you own every line of code, the domain, and the design assets. No lock-ins."
      },
      {
        id: 3,
        question: "Will my website work on mobile phones?",
        answer: "Absolutely. We design 'Mobile First', meaning we make sure it looks perfect on phones before we even touch the desktop version."
      },
      {
        id: 4,
        question: "Do you provide hosting and maintenance?",
        answer: "Yes, we can manage everything for you for a small monthly fee, so you never have to worry about updates or servers."
      }
    ],
    footerText: "Still have questions? Chat with us directly."
  },
  developer: {
    icon: <Terminal className="w-6 h-6" />,
    title: "Documentation & Debugging",
    description: "Common runtime queries and architectural decisions.",
    items: [
      {
        id: 1,
        question: "What is your estimated Time to First Byte (TTFB)?",
        answer: "We target <100ms on Edge networks (Vercel/Cloudflare). We use ISR (Incremental Static Regeneration) to ensure content is always fresh but served statically."
      },
      {
        id: 2,
        question: "Is the repo ownership transferred upon handoff?",
        answer: "Absolutely. We transfer the full Git repository (GitHub/GitLab) with full commit history and environment variables documentation."
      },
      {
        id: 3,
        question: "How do you handle responsive breakpoints?",
        answer: "We use Tailwind's utility-first breakpoints (sm, md, lg, xl). The UI is fully fluid and tested on iOS Safari and Chrome Android."
      },
      {
        id: 4,
        question: "What is your deployment & CI/CD strategy?",
        answer: "We deploy to Vercel/AWS. We set up CI/CD pipelines to auto-deploy on push to main, with preview URLs for every pull request."
      }
    ],
    footerText: "Error: Query not found? Initialize manual handshake via Contact form."
  }
};