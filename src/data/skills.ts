export interface SkillItem {
  name: string;
  explanation: string;
  relatedProjects: string[];
  iconKey:
    | "code"
    | "layers"
    | "terminal"
    | "database"
    | "cloud"
    | "cpu"
    | "shield"
    | "smartphone"
    | "workflow"
    | "globe";
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  subtitle: string;
  layerTag: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategoryGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    subtitle:
      "Component-driven web interfaces, server-first rendering, strict runtime validation, and accessible design systems.",
    layerTag: "CLIENT & PRESENTATION LAYER",
    skills: [
      {
        name: "Next.js",
        explanation:
          "App Router architecture, Server Components, SSR/ISR caching, and production SEO optimization.",
        relatedProjects: ["Skiwai", "PTGR Token Platform", "House Rental Management System", "Wedet App"],
        iconKey: "globe",
      },
      {
        name: "React",
        explanation:
          "Composable UI architecture, custom hooks, complex form flows, and interactive dashboards.",
        relatedProjects: ["Events in Addis", "Addis Ababa House Rental Agreement System", "Fuel Finder App"],
        iconKey: "layers",
      },
      {
        name: "TypeScript",
        explanation:
          "End-to-end static typing across API contracts, domain models, state stores, and UI components.",
        relatedProjects: ["Skiwai", "PTGR Token Platform", "Headless CMS", "Zemen Insurance SaaS"],
        iconKey: "code",
      },
      {
        name: "JavaScript",
        explanation:
          "Asynchronous browser execution, DOM performance tuning, and ERPNext/Frappe client scripting.",
        relatedProjects: ["ERPNext Procurement Workflows", "Fuel Finder App"],
        iconKey: "code",
      },
      {
        name: "Tailwind CSS",
        explanation:
          "Tokenized design systems, responsive layouts, dark/light themes, and maintainable utility styling.",
        relatedProjects: ["Skiwai", "Events in Addis", "Headless CMS"],
        iconKey: "layers",
      },
      {
        name: "shadcn/ui",
        explanation:
          "Accessible Radix-backed component primitives customized for enterprise dashboards and workflows.",
        relatedProjects: ["House Rental Management System", "INSIGHT", "DENT"],
        iconKey: "layers",
      },
      {
        name: "Redux Toolkit",
        explanation:
          "Normalized client state management and deterministic state transitions for complex enterprise UIs.",
        relatedProjects: ["Zagoal SaaS Platform", "Events in Addis"],
        iconKey: "workflow",
      },
      {
        name: "Zustand",
        explanation:
          "Lightweight, low-boilerplate reactive stores for multi-step tenant, property, and booking flows.",
        relatedProjects: ["House Rental Management System"],
        iconKey: "workflow",
      },
      {
        name: "Zod",
        explanation:
          "Runtime schema validation shared across React forms, API route handlers, and KYC onboarding pipelines.",
        relatedProjects: ["PTGR Token Platform", "Addis Ababa House Rental Agreement System", "House Rental Management System"],
        iconKey: "shield",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    subtitle:
      "Modular service architectures, transactional domain logic, payment orchestration, and real-time APIs.",
    layerTag: "SERVICE & APPLICATION LAYER",
    skills: [
      {
        name: "NestJS",
        explanation:
          "Modular dependency-injected backend architecture for multi-tenant SaaS, auth guards, and API gateways.",
        relatedProjects: ["Skiwai", "PTGR Token Platform", "Zagoal SaaS Platform"],
        iconKey: "terminal",
      },
      {
        name: "Node.js",
        explanation:
          "Event-driven backend services, PDF document pipelines, background workers, and microservice APIs.",
        relatedProjects: ["Addis Ababa House Rental Agreement System", "Fuel Finder App"],
        iconKey: "terminal",
      },
      {
        name: "Express.js",
        explanation:
          "High-throughput REST APIs, middleware pipelines, and real-time telemetry aggregation.",
        relatedProjects: ["Fuel Finder App", "Addis Ababa House Rental Agreement System"],
        iconKey: "terminal",
      },
      {
        name: "Laravel",
        explanation:
          "Enterprise PHP framework for financial workflows, insurance SaaS backends, queues, and RBAC systems.",
        relatedProjects: ["Zemen Insurance SaaS Platform", "Mary Joy Ethiopia", "DENT"],
        iconKey: "terminal",
      },
      {
        name: "Spring Boot",
        explanation:
          "Strongly-typed Java enterprise backend services with structured domain and repository layers.",
        relatedProjects: ["Enterprise Service Modules"],
        iconKey: "terminal",
      },
      {
        name: "Django",
        explanation:
          "Python backend development for data-centric platforms, analytics APIs, and administrative workflows.",
        relatedProjects: ["INSIGHT", "AI Evaluation Services"],
        iconKey: "terminal",
      },
      {
        name: "REST APIs",
        explanation:
          "Versioned resource contracts, idempotent payment webhooks, pagination, and structured error handling.",
        relatedProjects: ["Skiwai", "Events in Addis", "PTGR Token Platform"],
        iconKey: "globe",
      },
      {
        name: "GraphQL",
        explanation:
          "Typed schema queries and selective payload resolution for multi-client web and mobile consumers.",
        relatedProjects: ["Headless CMS", "SaaS Integrations"],
        iconKey: "workflow",
      },
      {
        name: "WebSockets",
        explanation:
          "Bi-directional real-time event broadcasting for live station updates, notifications, and gate scanning.",
        relatedProjects: ["Fuel Finder App", "Events in Addis"],
        iconKey: "workflow",
      },
    ],
  },
  {
    id: "databases",
    title: "Databases & Storage",
    subtitle:
      "Relational modeling, ACID transactions, low-latency caching, and vector embeddings for semantic retrieval.",
    layerTag: "DATA & PERSISTENCE LAYER",
    skills: [
      {
        name: "PostgreSQL",
        explanation:
          "Primary relational engine for multi-tenant SaaS schemas, financial ledgers, indexing, and audit logs.",
        relatedProjects: ["Skiwai", "PTGR Token Platform", "Events in Addis", "Wedet App"],
        iconKey: "database",
      },
      {
        name: "MySQL",
        explanation:
          "Transactional relational persistence backing Laravel enterprise applications and ERPNext deployments.",
        relatedProjects: ["Zemen Insurance SaaS Platform", "ERPNext Procurement Workflows", "Mary Joy Ethiopia"],
        iconKey: "database",
      },
      {
        name: "MongoDB",
        explanation:
          "Document-oriented storage for flexible content schemas, activity logs, and dynamic form payloads.",
        relatedProjects: ["Headless CMS", "Fuel Finder App"],
        iconKey: "database",
      },
      {
        name: "Redis",
        explanation:
          "In-memory caching, real-time geospatial/status lookups, rate limiting, and background job queues.",
        relatedProjects: ["Fuel Finder App", "Events in Addis", "Skiwai"],
        iconKey: "database",
      },
      {
        name: "Supabase",
        explanation:
          "Managed PostgreSQL, row-level security policies, authentication, and storage buckets.",
        relatedProjects: ["Wedet App"],
        iconKey: "database",
      },
      {
        name: "Prisma",
        explanation:
          "Type-safe ORM migrations, relational query optimization, and schema introspection for TypeScript backends.",
        relatedProjects: ["Skiwai", "PTGR Token Platform", "Headless CMS"],
        iconKey: "database",
      },
      {
        name: "Vector Databases",
        explanation:
          "High-dimensional embedding indexes enabling semantic similarity search and RAG context retrieval.",
        relatedProjects: ["Skiwai"],
        iconKey: "cpu",
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    subtitle:
      "Containerized workloads, automated CI/CD pipelines, edge security, and multi-environment cloud hosting.",
    layerTag: "INFRASTRUCTURE & DELIVERY LAYER",
    skills: [
      {
        name: "Docker",
        explanation:
          "Reproducible multi-stage container builds and local/production service orchestration.",
        relatedProjects: ["Addis Ababa House Rental Agreement System", "Wedet App", "Skiwai"],
        iconKey: "cloud",
      },
      {
        name: "Kubernetes",
        explanation:
          "Container orchestration fundamentals, service scaling, health probes, and declarative deployments.",
        relatedProjects: ["Cloud Deployment Workflows"],
        iconKey: "cloud",
      },
      {
        name: "Nginx",
        explanation:
          "Reverse proxy routing, TLS termination, static caching, and load distribution on Linux servers.",
        relatedProjects: ["HALINK Enterprise Deployments", "Events in Addis"],
        iconKey: "cloud",
      },
      {
        name: "GitHub Actions",
        explanation:
          "Automated lint, typecheck, test, container build, and zero-downtime deployment pipelines.",
        relatedProjects: ["Skiwai", "Headless CMS", "Wedet App"],
        iconKey: "workflow",
      },
      {
        name: "Jenkins",
        explanation:
          "Pipeline automation for enterprise build verification and staged server releases.",
        relatedProjects: ["Enterprise ERP & Client Pipelines"],
        iconKey: "workflow",
      },
      {
        name: "AWS",
        explanation:
          "Cloud compute, object storage, networking, and managed infrastructure for production SaaS workloads.",
        relatedProjects: ["Skiwai"],
        iconKey: "cloud",
      },
      {
        name: "Cloudflare",
        explanation:
          "DNS management, CDN edge caching, DDoS mitigation, WAF rules, and zero-trust routing.",
        relatedProjects: ["Skiwai", "Events in Addis", "HALINK Systems"],
        iconKey: "shield",
      },
      {
        name: "Vercel",
        explanation:
          "Edge-optimized Next.js deployments, preview environments, and core web vitals telemetry.",
        relatedProjects: ["Headless CMS", "Wedet App"],
        iconKey: "cloud",
      },
      {
        name: "Railway & Render",
        explanation:
          "Managed container, Node.js, and database hosting for full-stack web services.",
        relatedProjects: ["PTGR Token Platform", "Addis Ababa House Rental Agreement System", "Fuel Finder App"],
        iconKey: "cloud",
      },
      {
        name: "VPS & cPanel",
        explanation:
          "Linux VPS provisioning, SSH hardening, systemd process management, and client hosting administration.",
        relatedProjects: ["HALINK Client Portfolio", "Mary Joy Ethiopia", "DENT"],
        iconKey: "terminal",
      },
    ],
  },
  {
    id: "ai-data",
    title: "AI & Data Science",
    subtitle:
      "Retrieval-augmented generation, autonomous coding agent benchmarks, quantitative analysis, and workflow automation.",
    layerTag: "INTELLIGENCE & AUTOMATION LAYER",
    skills: [
      {
        name: "RAG Pipelines",
        explanation:
          "Document chunking, embedding generation, hybrid vector search, and grounded LLM synthesis.",
        relatedProjects: ["Skiwai"],
        iconKey: "cpu",
      },
      {
        name: "LLM Integration",
        explanation:
          "Structured outputs, prompt engineering, tool-calling pipelines, and latency/cost safeguards.",
        relatedProjects: ["Skiwai", "AfterQuery Agent Workflows"],
        iconKey: "cpu",
      },
      {
        name: "AI Agent Evaluation",
        explanation:
          "Long-horizon software engineering tasks, multi-step agent benchmarks, and deterministic grading suites.",
        relatedProjects: ["AfterQuery Benchmarks"],
        iconKey: "cpu",
      },
      {
        name: "n8n Automation",
        explanation:
          "Event-driven business automation, webhook orchestration, notifications, and AI workflow chaining.",
        relatedProjects: ["Skiwai", "HALINK Workflow Solutions"],
        iconKey: "workflow",
      },
      {
        name: "Python",
        explanation:
          "AI pipelines, ERPNext backend customization, data evaluation scripts, and automation tooling.",
        relatedProjects: ["AfterQuery Benchmarks", "ERPNext Procurement Workflows"],
        iconKey: "code",
      },
      {
        name: "NumPy & Pandas",
        explanation:
          "Vectorized numerical computation, tabular data transformation, and benchmark evaluation analytics.",
        relatedProjects: ["AfterQuery Benchmarks"],
        iconKey: "database",
      },
      {
        name: "MATLAB",
        explanation:
          "Scientific computing, matrix modeling, and quantitative engineering evaluation tasks.",
        relatedProjects: ["AfterQuery Quantitative Tasks"],
        iconKey: "cpu",
      },
    ],
  },
  {
    id: "architecture-security",
    title: "Architecture & Security",
    subtitle:
      "Multi-tenant isolation, identity verification, role-based access control, and enterprise workflow state machines.",
    layerTag: "GOVERNANCE & SECURITY CROSS-CUTTING",
    skills: [
      {
        name: "System Design & Microservices",
        explanation:
          "Service boundary decomposition, asynchronous event flows, fault isolation, and scalable data partitioning.",
        relatedProjects: ["Events in Addis", "Skiwai", "Fuel Finder App"],
        iconKey: "layers",
      },
      {
        name: "Multi-Tenant Authentication",
        explanation:
          "Tenant-scoped sessions, workspace isolation, subdomain/organization routing, and secure onboarding.",
        relatedProjects: ["DENT", "Zemen Insurance SaaS Platform", "Headless CMS"],
        iconKey: "shield",
      },
      {
        name: "Better Auth & JWT",
        explanation:
          "Modern session management, token rotation, cryptographic verification, and hardened cookie policies.",
        relatedProjects: ["PTGR Token Platform", "Skiwai"],
        iconKey: "shield",
      },
      {
        name: "RBAC & API Security",
        explanation:
          "Granular permission matrices, threshold-based approval gates, rate limiting, and input sanitization.",
        relatedProjects: ["ERPNext Procurement Workflows", "Mary Joy Ethiopia", "Headless CMS"],
        iconKey: "shield",
      },
      {
        name: "ERPNext / Frappe",
        explanation:
          "Custom DocTypes, multi-stage procurement state machines, server scripts, and institutional reporting.",
        relatedProjects: ["ERPNext Procurement Workflows — JSI"],
        iconKey: "workflow",
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Engineering",
    subtitle:
      "Cross-platform and native mobile applications supporting real-time discovery, SaaS parity, and offline resilience.",
    layerTag: "MOBILE CLIENT LAYER",
    skills: [
      {
        name: "Flutter",
        explanation:
          "Cross-platform iOS and Android applications with clean state management and responsive native UX.",
        relatedProjects: ["MamaCare", "Fuel Finder App", "Zagoal Mobile App"],
        iconKey: "smartphone",
      },
      {
        name: "React Native",
        explanation:
          "Component-driven mobile interfaces sharing TypeScript domain logic with web platforms.",
        relatedProjects: ["Cross-Platform Mobile Modules"],
        iconKey: "smartphone",
      },
      {
        name: "Kotlin & Java",
        explanation:
          "Native Android platform APIs, lifecycle management, and mobile system integration.",
        relatedProjects: ["MamaCare", "Android Engineering Projects"],
        iconKey: "smartphone",
      },
    ],
  },
];
