export const profile = {
  name: "Amanuel Girma Bekele",
  shortName: "AMANUEL GIRMA",
  title: "Full-Stack Software Engineer | Technical Lead | AI Solutions Builder",
  roles: [
    "Full-Stack Software Engineer",
    "Technical Lead",
    "AI Solutions Builder",
  ],
  location: "Addis Ababa, Ethiopia",
  availability: "AVAILABLE FOR SELECTED OPPORTUNITIES",
  portfolioUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://amanuel-girma-7m7p-rho.vercel.app",
  halinkPortfolioUrl: "https://halink.et/portfolio",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "amanuelgirmabekele1@gmail.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "0939039519",
  socials: {
    github:
      process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/amegi123",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      "https://www.linkedin.com/in/amanuel-girma-bekele",
  },
  positioning:
    "I architect and build scalable software systems, intelligent applications, and digital products that solve real-world business problems.",
  alternativeStatement:
    "Engineering scalable software. Building intelligent products. Turning complex ideas into working systems.",
  hero: {
    heading: "Building software that solves real-world problems.",
    description:
      "I'm Amanuel Girma Bekele, a Full-Stack Software Engineer and Technical Lead focused on building scalable SaaS platforms, enterprise applications, AI-powered systems, and modern digital products.",
    supporting:
      "From architecture and backend engineering to frontend experiences and production deployment, I turn complex technical requirements into reliable software.",
  },
  tagline: "Building reliable software. Engineering intelligent solutions.",
  stats: [
    {
      value: "4+ Years",
      numericTarget: 4,
      suffix: "+ Years",
      label: "Software Development Experience",
      detail: "Full-stack product, SaaS, and enterprise systems delivery",
    },
    {
      value: "35+",
      numericTarget: 35,
      suffix: "+",
      label: "Delivered ERP and Software Modules",
      detail: "Shipped across enterprise operations and client platforms",
    },
    {
      value: "500+",
      numericTarget: 500,
      suffix: "+",
      label: "Users Supported Across Client Systems",
      detail: "Active institutional, business, and operational users",
    },
    {
      value: "5–10",
      numericTarget: 10,
      displayStatic: "5–10",
      label: "Engineers Led",
      detail: "Cross-functional product and platform engineering teams",
    },
  ],
  about: {
    title: "Beyond Writing Code.",
    intro: [
      "I'm Amanuel Girma Bekele, a software engineer passionate about designing and building systems that solve meaningful problems.",
      "My engineering journey spans full-stack development, enterprise application engineering, SaaS architecture, AI solutions, and technical leadership.",
      "I've worked with consulting firms, software companies, startups, and international teams, contributing to products that support businesses, organizations, and users.",
      "I enjoy working across the entire software lifecycle — understanding business requirements, designing architectures, building applications, integrating services, and deploying production-ready systems.",
    ],
    philosophy: [
      {
        title: "Architecture Grounded in Operational Reality",
        description:
          "Software architecture succeeds when it reflects real business workflows, failure modes, and organizational constraints rather than abstract complexity.",
      },
      {
        title: "End-to-End Ownership",
        description:
          "From domain modeling, database design, and API contracts to accessible interfaces and CI/CD pipelines, strong engineering treats the whole system as one coherent product.",
      },
      {
        title: "Security & Reliability by Design",
        description:
          "Authentication, role-based access control, schema validation, auditability, and predictable state transitions belong in the initial foundation, not as post-launch patches.",
      },
      {
        title: "Pragmatic AI & Automation",
        description:
          "Retrieval-augmented generation, agent workflows, and n8n automations should deliver measurable utility, deterministic fallbacks, and verifiable accuracy.",
      },
    ],
    whatIBuild: [
      {
        title: "Multi-Tenant SaaS Platforms",
        description:
          "Subscription platforms, marketplaces, ticketing systems, and vertical SaaS products engineered with Next.js, NestJS, Laravel, and PostgreSQL.",
      },
      {
        title: "Enterprise & ERP Systems",
        description:
          "Multi-stage procurement workflows, ERPNext modules, financial and administrative platforms, CRM systems, and institutional portals.",
      },
      {
        title: "AI Systems & Agent Pipelines",
        description:
          "RAG-powered semantic search, multi-step AI agent evaluation suites, long-horizon coding benchmarks, and workflow automation pipelines.",
      },
      {
        title: "Cross-Platform Web & Mobile Products",
        description:
          "Responsive web applications paired with Flutter mobile applications backed by unified REST, GraphQL, and real-time services.",
      },
    ],
    howIWork: [
      {
        step: "01",
        title: "Domain Discovery & Specification",
        description:
          "Clarify operational bottlenecks, stakeholder roles, regulatory or compliance requirements, and measurable delivery targets.",
      },
      {
        step: "02",
        title: "System & Data Architecture",
        description:
          "Define relational schemas, service boundaries, authentication & RBAC models, integration contracts, and deployment topology.",
      },
      {
        step: "03",
        title: "Iterative Engineering & Review",
        description:
          "Ship modular vertical slices with strict TypeScript/Zod validation, peer code reviews, automated checks, and clear documentation.",
      },
      {
        step: "04",
        title: "Production Hardening & Handover",
        description:
          "Configure containerized infrastructure, observability, operational runbooks, and team enablement for sustainable long-term ownership.",
      },
    ],
    technicalInterests: [
      "Distributed SaaS & Multi-Tenant Architecture",
      "Retrieval-Augmented Generation (RAG) & AI Agent Evaluation",
      "Enterprise Approval Engines & State Machines",
      "Fintech Payment Orchestration & Identity Verification (KYC)",
      "Offline-First Data Synchronization",
      "Developer Tooling & Engineering Standards",
    ],
    leadership:
      "As Co-Founder & CTO at HALINK Technology PLC and Software Engineering Team Lead on the Skiwai platform, I have led teams of 5–10 engineers, defined architecture and code quality standards, coordinated cross-border remote delivery across the US and Ethiopia, and mentored over 80 university students through technical workshops and hackathons.",
  },
  languages: [
    {
      language: "Amharic",
      proficiency: "Native",
    },
    {
      language: "English",
      proficiency: "Professional Working Proficiency (B2/C1)",
    },
  ],
} as const;
