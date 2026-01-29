import { Github, Twitter, Linkedin } from 'lucide-react';

export const footerData = {
  business: {
    brand: "ShubhDeploy",
    description: "Building digital products that empower businesses and inspire developers. Based in Agra, India.",
    exploreTitle: "Explore",
    links: [
      { name: 'Services', href: '#services' },
      { name: 'Our Work', href: '#portfolio' },
      { name: 'About Us', href: '#' },
      { name: 'Contact', href: '#contact' },
    ],
    statusTitle: "System Status",
    statusLabel: "Operational",
    statusValue: "100%",
    securityLabel: "Secure SSL Encrypted",
    socials: [
      { icon: <Github className="w-5 h-5" />, href: "#", label: "GitHub" },
      { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" },
      { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
    ]
  },
  developer: {
    brand: "<ShubhDeploy />",
    description: "/**\n * Architecting scalable systems\n * with modern tech stacks.\n */",
    exploreTitle: "ls ./pages",
    links: [
      { name: '/src/services', href: '#services' },
      { name: '/src/portfolio', href: '#portfolio' },
      { name: '/README.md', href: '#' },
      { name: '/api/contact', href: '#contact' },
    ],
    statusTitle: "sys_check()",
    statusLabel: "Uptime",
    statusValue: "99.99%",
    securityLabel: "Next.js v14.1.0",
    socials: [
      { icon: <Github className="w-5 h-5" />, href: "#", label: "GitHub" },
      { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" },
      { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
    ]
  }
};