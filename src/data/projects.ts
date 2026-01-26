export interface Project {
  id: string;
  title: string;
  client: string;
  tech: string[];
  status: 'Live' | 'Maintenance' | 'Build';
  metrics: { uptime: string; latency: string };
  buildSteps: string[];
  description: string;
}

export const PROJECTS: Project[] = [
  {
    id: "sd-01",
    title: "Vedic Analytics Hub",
    client: "Agra Tech Solutions",
    tech: ["Rust", "React", "PostgreSQL"],
    status: "Live",
    metrics: { uptime: "99.99%", latency: "12ms" },
    description: "Enterprise-grade data pipeline for spiritual content distribution.",
    buildSteps: [
      "Initializing ShubhDeploy CI/CD v4.0...",
      "Compiling Rust toolchain [Cargo.toml]...",
      "Verifying security headers (Vedic-Secure)...",
      "Optimizing React tree for high-load...",
      "DEPLOYMENT SUCCESSFUL: Live at node_01."
    ]
  }
];