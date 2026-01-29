export const projectGridData = {
  business: {
    title: "Selected Deployments",
    description: "Where technical architecture meets visual storytelling.",
    status: "Status: Production Ready",
    projects: [
      {
        id: 1,
        title: "EcoStream SaaS",
        description: "A comprehensive dashboard for tracking environmental impact, helping companies reduce their carbon footprint by 40%.",
        tags: ["Sustainability", "Analytics", "Cloud"],
        color: "from-emerald-500/20 to-emerald-900/20",
        link: "#"
      },
      {
        id: 2,
        title: "Nexus Pay",
        description: "A secure, high-speed payment gateway designed for global transactions with 99.99% uptime reliability.",
        tags: ["Fintech", "Security", "Global"],
        color: "from-blue-500/20 to-blue-900/20",
        link: "#"
      }
    ]
  },
  developer: {
    title: "Selected Deployments",
    description: "Hover over the cards to peek into the source code and architectural decisions.",
    status: "System: Stable",
    projects: [
      {
        id: 1,
        title: "EcoStream SaaS",
        description: "A high-performance dashboard for environmental data tracking.",
        tech: ["Next.js", "TypeScript", "PostgreSQL"],
        codeSnippet: "const data = await db.metrics.findMany({\n  where: { tenantId: session.id },\n  orderBy: { createdAt: 'desc' }\n});",
        color: "from-emerald-500/20 to-emerald-900/20",
        repo: "#"
      },
      {
        id: 2,
        title: "Nexus Pay",
        description: "Secure fintech gateway with real-time transaction monitoring.",
        tech: ["React", "Node.js", "Stripe API"],
        codeSnippet: "export const handler = async (req, res) => {\n  const { amount, currency } = req.body;\n  // Idempotency check\n  await stripe.paymentIntents.create({...});\n}",
        color: "from-blue-500/20 to-blue-900/20",
        repo: "#"
      }
    ]
  }
};