import { Search, PenTool, Code2, Rocket, GitCommit, Box, ShieldCheck, CloudLightning } from 'lucide-react';

export const processData = {
  business: {
    title: "How We Work",
    description: "A simple, transparent process from idea to launch.",
    steps: [
      {
        id: 1,
        title: "Discovery",
        description: "We start by understanding your business goals and target audience.",
        icon: <Search className="w-6 h-6" />
      },
      {
        id: 2,
        title: "Design & Prototype",
        description: "We create visual mockups so you can see the future before we build it.",
        icon: <PenTool className="w-6 h-6" />
      },
      {
        id: 3,
        title: "Development",
        description: "Our team writes clean, fast code to bring the designs to life.",
        icon: <Code2 className="w-6 h-6" />
      },
      {
        id: 4,
        title: "Launch",
        description: "We deploy your site to the world and ensure everything runs smoothly.",
        icon: <Rocket className="w-6 h-6" />
      }
    ]
  },
  developer: {
    title: "CI/CD Pipeline",
    description: "Our automated workflow for shipping production-grade code.",
    steps: [
      {
        id: 1,
        title: "git init",
        description: "Repo setup, environment configuration, and architectural planning.",
        icon: <GitCommit className="w-6 h-6" />
      },
      {
        id: 2,
        title: "npm run build",
        description: "Component development, state management, and asset optimization.",
        icon: <Box className="w-6 h-6" />
      },
      {
        id: 3,
        title: "npm test",
        description: "Unit testing, integration testing, and linting checks.",
        icon: <ShieldCheck className="w-6 h-6" />
      },
      {
        id: 4,
        title: "vercel deploy --prod",
        description: "Edge network distribution, cache warming, and SSL propagation.",
        icon: <CloudLightning className="w-6 h-6" />
      }
    ]
  }
};