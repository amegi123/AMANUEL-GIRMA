export const journalCategories = [
  "Software Architecture",
  "Next.js & React",
  "Backend Engineering",
  "Laravel & NestJS",
  "SaaS Development",
  "AI Engineering",
  "RAG & AI Agents",
  "DevOps & Cloud",
  "System Security",
  "Engineering Leadership",
] as const;

export type JournalCategory = (typeof journalCategories)[number];

export interface UpcomingTopicBrief {
  id: string;
  number: string;
  title: string;
  category: JournalCategory;
  secondaryCategory?: JournalCategory;
  referenceSystem: string;
  abstract: string;
  keyOutline: string[];
}

export const editorialRoadmapTopics: UpcomingTopicBrief[] = [
  {
    id: "multi-tenant-saas",
    number: "01",
    title: "Building Scalable Multi-Tenant SaaS Applications",
    category: "SaaS Development",
    secondaryCategory: "Software Architecture",
    referenceSystem: "DENT · Zemen Insurance SaaS · Headless CMS",
    abstract:
      "Architectural trade-offs between shared-schema tenant scoping, PostgreSQL Row-Level Security, and branch-isolated operational boundaries in enterprise SaaS products.",
    keyOutline: [
      "Tenant context propagation across Next.js App Router and NestJS/Laravel APIs",
      "Composite indexing and query performance on shared multi-tenant tables",
      "Preventing cross-tenant data leakage through policy guards and automated tests",
    ],
  },
  {
    id: "secure-auth-rbac",
    number: "02",
    title: "Designing Secure Authentication and RBAC Systems",
    category: "System Security",
    secondaryCategory: "Backend Engineering",
    referenceSystem: "PTGR Token Platform · Mary Joy Ethiopia · Headless CMS",
    abstract:
      "Implementing hardened session management with Better Auth, hierarchical permission matrices, and verification-gated onboarding across regulated applications.",
    keyOutline: [
      "Session lifecycle hardening vs. stateless JWT trade-offs",
      "Modeling fine-grained resource permissions beyond flat user roles",
      "Integrating KYC verification state machines into authorization guards",
    ],
  },
  {
    id: "chapa-stripe-integration",
    number: "03",
    title: "Integrating Chapa and Stripe into Modern Applications",
    category: "Laravel & NestJS",
    secondaryCategory: "Backend Engineering",
    referenceSystem: "Skiwai Platform",
    abstract:
      "Designing a unified provider-agnostic billing adapter in NestJS that supports both global card payments via Stripe and Ethiopian payment rails via Chapa.",
    keyOutline: [
      "Abstracting checkout initialization across multi-currency gateways",
      "Cryptographic webhook verification and idempotent ledger settlement",
      "Reconciling asynchronous payment states and subscription renewals",
    ],
  },
  {
    id: "ai-search-with-rag",
    number: "04",
    title: "Building AI-Powered Search with RAG",
    category: "RAG & AI Agents",
    secondaryCategory: "AI Engineering",
    referenceSystem: "Skiwai · AfterQuery Pipelines",
    abstract:
      "Engineering grounded Retrieval-Augmented Generation pipelines that combine semantic vector retrieval, relational permission filtering, and deterministic fallbacks.",
    keyOutline: [
      "Chunking structured domain profiles vs. unstructured documents",
      "Pre-filtering vector similarity queries by user visibility permissions",
      "Evaluating retrieval precision and eliminating ungrounded hallucinations",
    ],
  },
  {
    id: "enterprise-approval-workflows",
    number: "05",
    title: "Designing Enterprise Approval Workflows",
    category: "Software Architecture",
    secondaryCategory: "Engineering Leadership",
    referenceSystem: "ERPNext Procurement Workflows — JSI",
    abstract:
      "Modeling data-driven, threshold-based multi-user approval state machines across complex institutional procurement departments.",
    keyOutline: [
      "Separating monetary threshold rules from hardcoded application logic",
      "Enforcing multi-signatory quorum gates and document immutability",
      "Designing audit logs that satisfy institutional compliance reviews",
    ],
  },
  {
    id: "nextjs-performance",
    number: "06",
    title: "Optimizing Next.js Application Performance",
    category: "Next.js & React",
    secondaryCategory: "DevOps & Cloud",
    referenceSystem: "Events in Addis · House Rental Management System",
    abstract:
      "Practical patterns for minimizing client JavaScript payloads, structuring Server/Client component boundaries, and tuning data-dense dashboards.",
    keyOutline: [
      "Keeping heavy interactive modules isolated with dynamic imports",
      "Preventing layout shift and optimizing Core Web Vitals on content-rich pages",
      "State architecture for high-density administrative data tables",
    ],
  },
  {
    id: "event-ticketing-lessons",
    number: "07",
    title: "Lessons from Building an Event Ticketing Platform",
    category: "SaaS Development",
    secondaryCategory: "Backend Engineering",
    referenceSystem: "Events in Addis",
    abstract:
      "Handling peak reservation concurrency, signed QR ticket generation, queued SMS delivery, and atomic single-scan venue gate validation.",
    keyOutline: [
      "Inventory locking strategies during high-demand ticket drops",
      "Decoupling bulk invitations and SMS notifications with Redis queues",
      "Designing tamper-resistant QR payloads for rapid gate scanning",
    ],
  },
  {
    id: "reliable-payment-integrations",
    number: "08",
    title: "Engineering Reliable Payment Integrations",
    category: "Backend Engineering",
    secondaryCategory: "System Security",
    referenceSystem: "Events in Addis · Skiwai",
    abstract:
      "Patterns for idempotency keys, out-of-order webhook handling, double-entry transaction records, and graceful failure recovery in production payment flows.",
    keyOutline: [
      "Why client-side redirect callbacks must never be trusted as proof of payment",
      "Database locking and idempotency keys for duplicate webhook deliveries",
      "Automated reconciliation and operational alerting",
    ],
  },
];
