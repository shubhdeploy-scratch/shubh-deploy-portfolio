import { Layout, Smartphone, Zap, Database, Lock, Globe } from 'lucide-react';

export const servicesData = {
  business: {
    header: {
      badge: "✨ Our Expertise",
      titlePrefix: "Solutions Built for ",
      titleHighlight: "Growth",
      description: "We don't just write code. We build digital engines that drive your business forward."
    },
    items: [
      {
        id: 1,
        title: "Custom Web Design",
        desc: "We build websites that look great on any device and match your brand perfectly.",
        benefit: "Result: A professional look that builds trust.",
        icon: <Layout className="w-8 h-8" />,
        colorClass: "from-blue-400 to-blue-600",
        shadowClass: "group-hover:shadow-blue-500/30"
      },
      {
        id: 2,
        title: "Speed Optimization",
        desc: "Slow sites lose customers. We make sure your pages load instantly.",
        benefit: "Result: Better Google rankings & happier users.",
        icon: <Zap className="w-8 h-8" />,
        colorClass: "from-orange-400 to-red-500",
        shadowClass: "group-hover:shadow-orange-500/30"
      },
      {
        id: 3,
        title: "Business Systems",
        desc: "Need to manage inventory or bookings? We build tools to help you run your business.",
        benefit: "Result: Save time and reduce errors.",
        icon: <Database className="w-8 h-8" />,
        colorClass: "from-purple-400 to-indigo-600",
        shadowClass: "group-hover:shadow-purple-500/30"
      },
      {
        id: 4,
        title: "Mobile First",
        desc: "Most of your customers use phones. We ensure your site works perfectly on small screens.",
        benefit: "Result: Capture the mobile audience.",
        icon: <Smartphone className="w-8 h-8" />,
        colorClass: "from-pink-400 to-rose-600",
        shadowClass: "group-hover:shadow-pink-500/30"
      },
      {
        id: 5,
        title: "SEO Ready",
        desc: "We structure your site so people can actually find you on Google.",
        benefit: "Result: More organic traffic.",
        icon: <Globe className="w-8 h-8" />,
        colorClass: "from-teal-400 to-emerald-600",
        shadowClass: "group-hover:shadow-teal-500/30"
      },
      {
        id: 6,
        title: "Secure & Safe",
        desc: "We keep your data and your customers' data safe from hackers.",
        benefit: "Result: Peace of mind.",
        icon: <Lock className="w-8 h-8" />,
        colorClass: "from-indigo-400 to-violet-600",
        shadowClass: "group-hover:shadow-indigo-500/30"
      }
    ]
  },
  developer: {
    header: {
      badge: ">_ capabilities",
      title: "System.Architecture",
      description: "// Comprehensive tech stack analysis and implementation strategies."
    },
    items: [
      {
        id: 1,
        title: "Frontend Architecture",
        desc: "Component-based UI using React & Tailwind CSS with responsive breakpoints.",
        tech: ["React.js", "Tailwind", "Framer Motion"],
        icon: <Layout className="w-8 h-8" />
      },
      {
        id: 2,
        title: "Performance Engineering",
        desc: "Core Web Vitals optimization, image pre-loading, and code splitting.",
        tech: ["Next.js SSR", "Edge Functions", "Lighthouse 100"],
        icon: <Zap className="w-8 h-8" />
      },
      {
        id: 3,
        title: "Backend & Database",
        desc: "Scalable REST APIs connected to secure SQL/NoSQL databases.",
        tech: ["Node.js", "PostgreSQL", "Prisma ORM"],
        icon: <Database className="w-8 h-8" />
      },
      {
        id: 4,
        title: "Responsive UX/UI",
        desc: "Mobile-first approach using flexbox/grid and touch-optimized interactions.",
        tech: ["PWA Support", "Touch Events", "Viewport Opt"],
        icon: <Smartphone className="w-8 h-8" />
      },
      {
        id: 5,
        title: "Semantic HTML & SEO",
        desc: "Proper meta tags, semantic markup, and dynamic sitemap generation.",
        tech: ["NextSEO", "JSON-LD", "Robots.txt"],
        icon: <Globe className="w-8 h-8" />
      },
      {
        id: 6,
        title: "Security Best Practices",
        desc: "OWASP protection, SSL/TLS encryption, and input sanitization.",
        tech: ["Auth.js", "HTTPS", "Data Encryption"],
        icon: <Lock className="w-8 h-8" />
      }
    ]
  }
};