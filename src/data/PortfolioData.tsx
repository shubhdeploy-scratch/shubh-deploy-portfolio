import { Folder, Globe, Smartphone } from 'lucide-react';

export const portfolioData = {
  business: {
    header: {
      titlePrefix: "Our ",
      titleHighlight: "Featured Work",
      description: "Digital experiences that drive real business results.",
      viewAllText: "View Full Portfolio"
    },
    categories: [
      { name: 'All', icon: null },
      { name: 'Web', icon: null },
      { name: 'App', icon: null }
    ],
    projects: [
      {
        id: 1,
        category: "Web",
        image: "/assets/image/project_1_optimised.jpg",
        title: "Fauzdar Travels",
        tagline: "Booking & Itinerary System",
        description: "A bilingual travel booking site allowing users to book tours, view detailed itineraries, and manage reservations.",
        result: "🌍 2 Languages (i18n)",
        link: "example.com"
      },
      {
        id: 2,
        category: "Web",
        image: "/assets/image/project_2_optimised.jpg",
        title: "Ayurveda E-Commerce",
        tagline: "Direct-to-Consumer Platform",
        description: "A complete online store for an Ayurvedic brand featuring seamless checkout, inventory tracking, and payment gateways.",
        result: "🚀 40% Sales Boost",
        link: "example.com"
      },
      {
        id: 3,
        category: "App",
        image: "/assets/image/project_3_optimised.jpg",
        title: "Analytics Dashboard",
        tagline: "Business Intelligence Tool",
        description: "A central hub for business owners to visualize daily performance stats, customer demographics, and revenue.",
        result: "⚡ Real-time Data",
        link: "example.com"
      }
    ]
  },
  developer: {
    header: {
      title: "~/repositories",
      description: "Explore our codebase, commit history, and deployment pipelines.",
      viewAllText: "ls -a /archives/projects"
    },
    categories: [
      { name: 'All', icon: <Folder className="w-4 h-4" /> },
      { name: 'Web', icon: <Globe className="w-4 h-4" /> },
      { name: 'App', icon: <Smartphone className="w-4 h-4" /> }
    ],
    projects: [
      {
        id: 1,
        category: "Web",
        title: "ayurveda-shop-v2",
        stack: ["Next.js 14", "Stripe", "PostgreSQL"],
        stats: { commits: 450, stars: 12, branch: "main" },
        description: "Full-stack implementation with optimistic UI updates, webhooks for payments, and ISR for product pages.",
        repo: "#"
      },
      {
        id: 2,
        category: "Web",
        title: "travel-portal-pwa",
        stack: ["React", "Firebase", "i18next"],
        stats: { commits: 210, stars: 8, branch: "prod" },
        description: "Progressive Web App (PWA) architecture with client-side localization and real-time database sync.",
        repo: "#"
      },
      {
        id: 3,
        category: "App",
        title: "analytics-admin-panel",
        stack: ["Tremor", "tRPC", "TypeScript"],
        stats: { commits: 85, stars: 4, branch: "dev" },
        description: "Type-safe dashboard utilizing tRPC for backend communication and Recharts for complex data visualization.",
        repo: "#"
      }
    ]
  }
};