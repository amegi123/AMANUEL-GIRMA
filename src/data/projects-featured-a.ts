import { Project } from "./project-types";

export const featuredProjectsPartA: Project[] = [
  {
    id: "events-in-addis",
    number: "01",
    slug: "events-in-addis",
    title: "Events in Addis",
    shortDescription:
      "A comprehensive event ticketing and marketplace platform enabling users to discover events, book tickets, receive digital QR tickets, and validate entry at live venues.",
    category: "Event Technology / Ticketing SaaS",
    filterCategory: "SaaS & Platforms",
    featuredOnHome: true,
    featuredTier: "primary",
    role: "Full-Stack Software Engineer & Technical Architect",
    mainContribution:
      "Architected end-to-end event marketplace workflows, QR digital ticket issuance and gate validation, organizer dashboards, bulk SMS/invitation delivery, and payment integration.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Payment Gateways",
      "SMS API",
    ],
    features: [
      "Event discovery & categorized marketplace",
      "Online ticket booking & checkout",
      "QR-based digital ticketing",
      "Real-time gate scanning & ticket validation",
      "Event organizer analytics dashboards",
      "Bulk invitations & attendee lists",
      "Automated SMS notifications",
      "Local payment gateway integration",
    ],
    liveUrl: "https://eventsinaddis.com",
    visualVariant: "ticketing",
    caseStudy: {
      overview:
        "Events in Addis is a full-lifecycle event marketplace and digital ticketing SaaS built for event organizers and attendees. It unifies public event discovery, multi-tier ticket purchasing, cryptographic QR ticket generation, bulk invitation campaigns, SMS delivery, and gate-level validation into a single operational platform.",
      businessProblem:
        "Event organizers frequently relied on fragmented manual reservation spreadsheets, paper tickets vulnerable to duplication, and disconnected payment collection channels, causing gate congestion, reconciliation delays, and limited visibility into real-time attendance.",
      objectives: [
        "Deliver a fast, mobile-first public event discovery and ticket booking experience.",
        "Generate tamper-resistant QR digital tickets delivered reliably via web and SMS notifications.",
        "Provide organizers with self-service dashboards for ticket tiers, bulk invitations, and live check-in tracking.",
        "Ensure atomic gate scanning so no single ticket QR payload can be redeemed more than once.",
      ],
      myRole:
        "Full-Stack Software Engineer & Technical Architect responsible for domain modeling, ticketing lifecycle logic, payment/SMS service integration, organizer dashboard engineering, and gate scanning validation flows.",
      teamCollaboration:
        "Collaborated closely with product stakeholders, UI designers, payment/telecom integration partners, and engineering team members to align checkout reliability with real venue entry operations.",
      technicalChallenges: [
        "Preventing race conditions during peak ticket checkout windows and concurrent gate QR scans.",
        "Coordinating asynchronous payment webhook confirmations with instant ticket generation and SMS dispatch.",
        "Designing organizer bulk invitation pipelines capable of dispatching personalized ticket codes without blocking interactive API threads.",
      ],
      architectureSummary:
        "Layered web and API architecture pairing a server-rendered event discovery frontend with transactional booking services, queued SMS/invitation dispatchers, and low-latency gate validation endpoints.",
      architectureLayers: [
        {
          layer: "Client Layer",
          title: "Marketplace, Organizer Portal & Gate Scanner UI",
          components: ["Next.js / React Web App", "Organizer Dashboard", "Mobile Gate Scanner Interface"],
          description:
            "Responsive attendee marketplace for discovery and checkout alongside protected organizer management and venue check-in views.",
        },
        {
          layer: "API & Domain Layer",
          title: "Booking, Ticketing & Validation Services",
          components: ["REST API Layer", "Reservation State Machine", "QR Signing & Verification Engine"],
          description:
            "Enforces inventory holds, idempotent payment callbacks, signed QR token creation, and atomic single-redemption check-in updates.",
        },
        {
          layer: "Data & Queue Layer",
          title: "Transactional Ledger & Dispatch Queue",
          components: ["PostgreSQL", "Redis Cache & Job Queue"],
          description:
            "ACID relational storage for orders, tickets, and check-in logs paired with background queues for bulk invitations and SMS notifications.",
        },
        {
          layer: "External Integrations",
          title: "Payments & Messaging Infrastructure",
          components: ["Payment Gateway Webhooks", "SMS Notification Provider", "Cloudflare Edge"],
          description:
            "Handles payment settlement verification, attendee SMS ticket links, and edge traffic protection.",
        },
      ],
      technologySelection: [
        {
          technology: "Next.js & React",
          reason: "Server-side rendering for indexable public event pages combined with rich interactive organizer dashboards.",
        },
        {
          technology: "TypeScript",
          reason: "Strict compile-time safety across booking states, ticket tiers, and webhook payload contracts.",
        },
        {
          technology: "PostgreSQL",
          reason: "Row-level transactional guarantees critical for ticket inventory counts and gate scan atomicity.",
        },
        {
          technology: "Redis",
          reason: "Fast lookup caching and asynchronous job queuing for bulk invitations and SMS bursts.",
        },
      ],
      databaseArchitecture:
        "Normalized relational schema separating organizations, events, ticket tiers, orders, individual issued tickets, invitation batches, and immutable gate scan audit records. Row-level locking and unique constraints prevent overselling and duplicate QR redemption.",
      apiIntegration:
        "Integrated payment gateway checkout sessions with signed webhook callbacks for asynchronous order confirmation, alongside telecom SMS gateway APIs for immediate ticket link delivery and bulk invitation dispatch.",
      securityConsiderations: [
        "Cryptographically signed, non-guessable QR ticket tokens rather than sequential numeric IDs.",
        "Webhook signature verification and idempotency keys on all payment confirmation endpoints.",
        "Role-scoped authorization separating attendees, gate scanning staff, and event organizers.",
      ],
      developmentProcess:
        "Engineered iteratively around the attendee-to-venue lifecycle: public marketplace and tier configuration first, followed by payment checkout, QR issuance/SMS delivery, bulk organizer invitations, and live venue gate validation.",
      keyDecisions: [
        "Decoupled SMS and bulk invitation dispatch from synchronous HTTP booking transactions via background queues.",
        "Designed gate validation endpoints with lightweight payloads and clear visual status feedback for rapid line throughput under varying venue mobile connectivity.",
      ],
      outcomesAndImpact: [
        "Launched a production event discovery and ticketing marketplace at eventsinaddis.com.",
        "Streamlined the full organizer workflow from event publishing and bulk invitations to QR gate entry validation.",
        "Eliminated manual spreadsheet reconciliation through unified order, payment, and check-in dashboards.",
      ],
      interfacePreviews: [
        {
          title: "Event Marketplace & Checkout Flow",
          badge: "PUBLIC PLATFORM",
          summary: "Categorized event listings, tier selection, and instant digital ticket reservation.",
          elements: [
            { label: "Event Discovery", value: "Search, Category & Date Filters", status: "active" },
            { label: "Ticket Issuance", value: "Signed QR Payload + SMS Link", status: "accent" },
            { label: "Payment Verification", value: "Idempotent Webhook Settlement", status: "neutral" },
          ],
        },
        {
          title: "Organizer & Gate Validation Console",
          badge: "OPERATIONS",
          summary: "Real-time check-in telemetry, bulk invitation dispatch, and single-scan QR verification.",
          elements: [
            { label: "Gate Scan Check", value: "Atomic Redemption Guard", status: "active" },
            { label: "Bulk Outreach", value: "Queued SMS & Invite Batches", status: "accent" },
            { label: "Role Isolation", value: "Organizer vs. Scanner Permissions", status: "neutral" },
          ],
        },
      ],
    },
  },
  {
    id: "skiwai",
    number: "02",
    slug: "skiwai",
    title: "Skiwai",
    shortDescription:
      "An AI-enabled startup ecosystem SaaS platform connecting founders with advisors and investors through RAG-powered discovery, dual payment gateways, and automated workflows.",
    category: "Startup Ecosystem / SaaS / AI",
    filterCategory: "AI & Automation",
    featuredOnHome: true,
    featuredTier: "primary",
    role: "Software Engineering Team Lead",
    mainContribution:
      "Led full-stack engineering delivery, architected Next.js and NestJS service modules, implemented RAG-based semantic search, integrated Stripe and Chapa payments, and orchestrated n8n automations.",
    technologies: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Stripe",
      "Chapa",
      "RAG",
      "n8n",
      "AWS",
      "Cloudflare",
    ],
    features: [
      "Structured startup & founder profiles",
      "Advisor discovery & domain matching",
      "Investor connection workflows",
      "Dual payment processing (Stripe & Chapa)",
      "AI-powered natural-language discovery",
      "RAG-based ecosystem information retrieval",
      "n8n event-driven workflow automation",
    ],
    liveUrl: "https://skiwai.com",
    visualVariant: "ai-network",
    caseStudy: {
      overview:
        "Skiwai is a SaaS and AI ecosystem platform engineered at Hamer AI Ethiopia PLC to connect startup founders with domain advisors and investors. It combines structured ecosystem profiles, dual regional/international billing, retrieval-augmented semantic search, and automated operational workflows.",
      businessProblem:
        "Early-stage founders struggled to identify relevant domain advisors and investors across fragmented networks, while cross-border ecosystems required seamless support for both international card payments and local Ethiopian payment rails.",
      objectives: [
        "Build a multi-role SaaS platform serving startup founders, advisors, and investors with tailored onboarding.",
        "Enable intelligent natural-language matching and ecosystem Q&A powered by Retrieval-Augmented Generation (RAG).",
        "Unify international (Stripe) and local (Chapa) payment processing behind a single billing abstraction.",
        "Automate onboarding notifications, matching triggers, and operational tasks via n8n.",
      ],
      myRole:
        "Software Engineering Team Lead directing technical architecture, code review standards, core Next.js/NestJS engineering, payment gateway orchestration, RAG pipeline integration, and AWS/Cloudflare deployment.",
      teamCollaboration:
        "Coordinated an engineering squad across frontend, backend, AI retrieval, and QA workflows while aligning sprint milestones with product leadership at Hamer AI Ethiopia PLC.",
      technicalChallenges: [
        "Normalizing subscription and transaction lifecycles across two distinct payment providers (Stripe and Chapa) with different webhook semantics and currencies.",
        "Keeping vector embeddings synchronized with evolving startup, advisor, and investor profile updates while enforcing visibility permissions in RAG responses.",
        "Maintaining low latency on AI search queries while preventing ungrounded LLM hallucinations.",
      ],
      architectureSummary:
        "Modular full-stack architecture with a Next.js App Router frontend, a NestJS domain API, PostgreSQL + vector retrieval pipeline, dual payment adapters, and n8n automation webhooks behind Cloudflare and AWS.",
      architectureLayers: [
        {
          layer: "Edge & Frontend",
          title: "Cloudflare Edge + Next.js SaaS Application",
          components: ["Cloudflare CDN/WAF", "Next.js App Router", "Role-Based Founder/Advisor/Investor Portals"],
          description:
            "Delivers protected workspace dashboards, AI discovery interfaces, and localized/international checkout flows.",
        },
        {
          layer: "Backend Core",
          title: "NestJS Modular API",
          components: ["Auth & RBAC Module", "Profile & Matching Engine", "Unified Payment Adapter"],
          description:
            "Encapsulates business logic, role permissions, webhook verification, and clean provider abstractions.",
        },
        {
          layer: "AI & Automation",
          title: "RAG Retrieval & n8n Orchestration",
          components: ["Embedding & Vector Index", "RAG Context Assembler", "n8n Workflow Engine"],
          description:
            "Executes permission-filtered semantic retrieval for AI search and triggers asynchronous n8n workflows on domain events.",
        },
        {
          layer: "Persistence & Cloud",
          title: "PostgreSQL & AWS Infrastructure",
          components: ["PostgreSQL", "AWS Compute & Storage", "Stripe & Chapa Gateways"],
          description:
            "Stores relational entities, payment ledgers, and media assets with automated backups and environment isolation.",
        },
      ],
      technologySelection: [
        {
          technology: "Next.js & NestJS",
          reason: "End-to-end TypeScript synergy combining Server Components on the client with structured dependency injection on the backend.",
        },
        {
          technology: "PostgreSQL",
          reason: "Strong relational integrity across multi-role user profiles, connection requests, and dual-currency billing records.",
        },
        {
          technology: "Stripe & Chapa",
          reason: "Supports both global founders/investors via Stripe and local ecosystem participants via Chapa.",
        },
        {
          technology: "RAG + n8n",
          reason: "Grounds AI discovery in real platform profiles while offloading multi-step notifications and CRM automations to visual n8n pipelines.",
        },
      ],
      databaseArchitecture:
        "Relational PostgreSQL schema modeling users, role-specific profiles (startup ventures, advisor expertise, investor theses), connection states, unified payment transactions, webhook event logs, and indexed document chunks for RAG retrieval.",
      apiIntegration:
        "Implemented provider-agnostic payment service interfaces adapting Stripe Checkout/Webhooks and Chapa transaction verification APIs, alongside LLM embedding/completion endpoints and signed webhooks into n8n workflows.",
      securityConsiderations: [
        "Permission-aware RAG pre-filtering so private investor or founder fields are never injected into unauthorized retrieval contexts.",
        "Cryptographic verification of Stripe and Chapa webhook signatures with idempotent ledger writes.",
        "Cloudflare WAF protection, strict CORS policies, and role-guarded NestJS controllers.",
      ],
      developmentProcess:
        "Led sprint planning, architectural RFCs, PR reviews, and staged deployments across development and production AWS environments.",
      keyDecisions: [
        "Designed a unified internal billing ledger so downstream features remain agnostic to whether a payment cleared through Stripe or Chapa.",
        "Used n8n for post-transaction and onboarding automations so operational workflows could evolve rapidly without coupling core NestJS services.",
      ],
      outcomesAndImpact: [
        "Delivered and launched the production Skiwai platform at skiwai.com.",
        "Enabled seamless cross-border and domestic participation through unified Stripe and Chapa billing.",
        "Elevated discovery precision for founders, advisors, and investors via grounded RAG semantic search.",
      ],
      interfacePreviews: [
        {
          title: "AI Ecosystem Search & RAG Matching",
          badge: "AI & RAG ENGINE",
          summary: "Natural-language search across verified founders, domain advisors, and investor theses.",
          elements: [
            { label: "Semantic Retrieval", value: "Permission-Scoped RAG Pipeline", status: "active" },
            { label: "Profile Graph", value: "Startups · Advisors · Investors", status: "accent" },
            { label: "Workflow Trigger", value: "n8n Connection Automation", status: "neutral" },
          ],
        },
        {
          title: "Unified Dual-Gateway Billing",
          badge: "STRIPE + CHAPA",
          summary: "Provider-abstracted payment orchestration supporting global and local settlement.",
          elements: [
            { label: "Global Rail", value: "Stripe Checkout & Webhooks", status: "active" },
            { label: "Regional Rail", value: "Chapa Verification Pipeline", status: "accent" },
            { label: "Infrastructure", value: "AWS + Cloudflare Edge", status: "neutral" },
          ],
        },
      ],
    },
  },
  {
    id: "ptgr-token-platform",
    number: "03",
    slug: "ptgr-token-platform",
    title: "PTGR Token Platform",
    shortDescription:
      "A secure token-holder onboarding and identity verification platform serving investors across more than 40 countries with Better Auth, Zod, and Didit KYC.",
    category: "Fintech / Identity Verification",
    filterCategory: "Fintech & GovTech",
    featuredOnHome: true,
    featuredTier: "primary",
    role: "Full-Stack Software Engineer",
    mainContribution:
      "Engineered hardened multi-step investor onboarding, Better Auth session security, strict Zod validation schemas, and automated Didit KYC identity verification flows.",
    technologies: ["Next.js", "NestJS", "TypeScript", "Better Auth", "Zod", "Didit KYC", "PostgreSQL"],
    features: [
      "Multi-jurisdiction investor onboarding (40+ countries)",
      "Automated Didit KYC identity verification",
      "Hardened authentication with Better Auth",
      "End-to-end Zod form and payload validation",
      "Compliance status tracking & investor portal",
    ],
    liveUrl: "https://ptgr-front-end.onrender.com",
    visualVariant: "kyc-fintech",
    caseStudy: {
      overview:
        "The PTGR Token Platform is a fintech investor portal built to manage secure token-holder registration, compliance data collection, and automated KYC verification for participants across more than 40 countries.",
      businessProblem:
        "Cross-border investor onboarding requires strict identity verification, jurisdiction-aware form validation, and tamper-proof authentication states without creating high drop-off friction for legitimate international users.",
      objectives: [
        "Support compliant investor onboarding across 40+ international jurisdictions.",
        "Integrate automated document and biometric KYC verification via Didit KYC.",
        "Enforce zero-trust input validation across both client forms and NestJS API boundaries.",
        "Provide transparent onboarding progress and verification status feedback to token holders.",
      ],
      myRole:
        "Full-Stack Software Engineer responsible for authentication integration, multi-step onboarding UX, shared validation schemas, KYC verification lifecycle handling, and investor dashboard workflows.",
      teamCollaboration:
        "Worked alongside compliance stakeholders and backend/frontend engineers to align KYC state transitions with regulatory onboarding checklists.",
      technicalChallenges: [
        "Handling country-specific identity attributes and format validation cleanly across 40+ countries.",
        "Synchronizing asynchronous Didit KYC verification callbacks with investor session permissions.",
        "Maintaining resumable multi-step onboarding progress without exposing sensitive PII in client storage.",
      ],
      architectureSummary:
        "Security-first Next.js and NestJS architecture combining Better Auth session management, shared Zod validation contracts, and asynchronous Didit KYC webhook processing.",
      architectureLayers: [
        {
          layer: "Investor Portal",
          title: "Next.js Onboarding & Holder Interface",
          components: ["Next.js App Router", "Multi-Step Validated Forms", "Verification Status Dashboard"],
          description:
            "Guides international investors through registration, jurisdiction disclosures, and KYC handoff.",
        },
        {
          layer: "Auth & Validation",
          title: "Better Auth + Shared Zod Contracts",
          components: ["Better Auth Session Layer", "Zod Schema Validation", "Route Guards"],
          description:
            "Enforces authenticated session integrity and strict schema checks on every client and server transition.",
        },
        {
          layer: "Backend API",
          title: "NestJS Compliance & Onboarding Service",
          components: ["NestJS Controllers", "KYC State Machine", "Webhook Signature Verifier"],
          description:
            "Orchestrates KYC session creation, processes signed verification callbacks, and gates token-holder features.",
        },
        {
          layer: "External KYC & Data",
          title: "Didit KYC & Relational Storage",
          components: ["Didit KYC API", "Encrypted Compliance Records"],
          description:
            "Executes identity document verification and persists minimal verification state references.",
        },
      ],
      technologySelection: [
        {
          technology: "Next.js & NestJS",
          reason: "Structured full-stack TypeScript foundation ideal for regulated fintech workflows.",
        },
        {
          technology: "Better Auth",
          reason: "Modern, extensible authentication primitives with secure session lifecycle controls.",
        },
        {
          technology: "Zod",
          reason: "Composable schema rules capable of validating complex international investor payloads consistently.",
        },
        {
          technology: "Didit KYC",
          reason: "Global document and identity verification coverage across 40+ countries.",
        },
      ],
      databaseArchitecture:
        "Structured around investor accounts, authentication sessions, onboarding step checkpoints, KYC verification references, and immutable compliance state transition logs.",
      apiIntegration:
        "Integrated Didit KYC session initialization and signed webhook status callbacks (`pending`, `approved`, `resubmission_required`, `rejected`) into the NestJS compliance state engine.",
      securityConsiderations: [
        "Minimized PII retention by delegating raw identity document custody to Didit KYC and storing signed verification metadata.",
        "Server-side Zod re-validation on every NestJS endpoint regardless of frontend validation.",
        "Strict session validation via Better Auth before granting access to verified investor views.",
      ],
      developmentProcess:
        "Built compliance state diagrams first, implemented shared Zod schemas and NestJS KYC adapters next, and refined the responsive multi-step investor portal with clear status feedback.",
      keyDecisions: [
        "Modeled KYC verification as an explicit finite state machine so retries and manual review states never corrupt investor access levels.",
        "Kept multi-step onboarding progress persisted server-side per authenticated session rather than in browser localStorage.",
      ],
      outcomesAndImpact: [
        "Delivered a production fintech onboarding portal supporting investors across more than 40 countries.",
        "Automated identity verification workflows through seamless Didit KYC integration.",
        "Hardened onboarding reliability with Better Auth and end-to-end Zod schema enforcement.",
      ],
      interfacePreviews: [
        {
          title: "Multi-Jurisdiction Onboarding Pipeline",
          badge: "40+ COUNTRIES",
          summary: "Stepwise investor registration with dynamic Zod schema validation and session persistence.",
          elements: [
            { label: "Authentication", value: "Better Auth Hardened Sessions", status: "active" },
            { label: "Input Integrity", value: "Client + NestJS Zod Schemas", status: "accent" },
            { label: "Global Coverage", value: "40+ Supported Jurisdictions", status: "neutral" },
          ],
        },
        {
          title: "Didit KYC Compliance Engine",
          badge: "IDENTITY VERIFICATION",
          summary: "Automated identity check handoff and webhook-driven verification status gating.",
          elements: [
            { label: "KYC Provider", value: "Didit KYC Webhook Lifecycle", status: "active" },
            { label: "Access Control", value: "Verification-Gated Portal", status: "accent" },
            { label: "PII Posture", value: "Minimal Metadata Persistence", status: "neutral" },
          ],
        },
      ],
    },
  },
  {
    id: "insight",
    number: "04",
    slug: "insight",
    title: "INSIGHT",
    shortDescription:
      "An enterprise business assessment, advisor management, monitoring, and analytics platform engineered with offline-first workflows to support micro, small, and medium enterprises (MSMEs).",
    category: "Enterprise / MSME Technology",
    filterCategory: "Enterprise & ERP",
    featuredOnHome: true,
    featuredTier: "secondary",
    role: "Lead Full-Stack Engineer & System Architect",
    mainContribution:
      "Designed structured MSME diagnostic assessment engines, advisor assignment workflows, offline-first field data capture with synchronization, and longitudinal performance analytics.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "shadcn/ui",
      "PostgreSQL",
      "Offline-First Sync",
      "Analytics Engine",
      "RBAC",
    ],
    features: [
      "Structured MSME diagnostic assessments",
      "Advisor assignment & intervention tracking",
      "Longitudinal business performance monitoring",
      "Cohort & program analytics dashboards",
      "Offline-first field data capture & sync",
    ],
    halinkPortfolioLink: "https://halink.et/portfolio",
    visualVariant: "analytics",
    caseStudy: {
      overview:
        "INSIGHT is an enterprise monitoring, advisory, and diagnostic platform built to support micro, small, and medium enterprise (MSME) development programs. It equips field advisors and program administrators with structured assessments, action plans, offline-capable data collection, and real-time analytics.",
      businessProblem:
        "Enterprise support programs operating across diverse regions faced inconsistent paper/spreadsheet assessments, intermittent field connectivity during on-site MSME visits, and delayed visibility into advisor interventions and business growth trajectories.",
      objectives: [
        "Standardize multi-dimensional MSME business health assessments and scoring rubrics.",
        "Enable field advisors to capture assessment responses reliably in low- or zero-connectivity environments.",
        "Centralize advisor-to-enterprise assignments, follow-up milestones, and monitoring logs.",
        "Surface program-wide KPIs and longitudinal enterprise progress through visual analytics.",
      ],
      myRole:
        "Lead Full-Stack Engineer & System Architect guiding assessment schema design, offline synchronization mechanics, advisor management workflows, and administrative analytics.",
      teamCollaboration:
        "Partnered with enterprise development specialists, program managers, and engineering teammates to translate MSME evaluation frameworks into intuitive digital workflows.",
      technicalChallenges: [
        "Designing versioned dynamic assessment questionnaires so rubric updates do not invalidate historical MSME baselines.",
        "Resolving offline-to-online synchronization conflicts cleanly when advisors submit field assessments upon reconnecting.",
        "Aggregating multi-period assessment indicators into fast analytical comparisons without heavy query bottlenecks.",
      ],
      architectureSummary:
        "Offline-resilient web application backed by local indexed persistence, idempotent sync endpoints, a relational assessment engine, and pre-aggregated analytics views.",
      architectureLayers: [
        {
          layer: "Field & Admin UI",
          title: "Responsive Assessment & Analytics Portal",
          components: ["Next.js / React Client", "Local Offline Draft Store", "Program Analytics Views"],
          description:
            "Allows advisors to execute assessments offline in the field while giving program directors live dashboards.",
        },
        {
          layer: "Sync & Domain API",
          title: "Assessment Scoring & Advisory Services",
          components: ["Idempotent Sync Queue API", "Rubric Scoring Engine", "Advisor Assignment Service"],
          description:
            "Validates queued field submissions, computes dimension scores, and manages advisory workflows.",
        },
        {
          layer: "Data Layer",
          title: "Versioned Assessment & Reporting Store",
          components: ["PostgreSQL", "Materialized Reporting Views"],
          description:
            "Stores versioned rubrics, MSME profiles, baseline vs. follow-up snapshots, and audit trails.",
        },
      ],
      technologySelection: [
        {
          technology: "React / Next.js & TypeScript",
          reason: "Type-safe form orchestration and offline queue serialization across complex multi-section questionnaires.",
        },
        {
          technology: "shadcn/ui",
          reason: "Clean, accessible data tables, filters, and diagnostic score breakdowns for enterprise administrators.",
        },
        {
          technology: "PostgreSQL",
          reason: "Relational integrity across cohorts, advisors, enterprises, and multi-cycle assessment histories.",
        },
      ],
      databaseArchitecture:
        "Models MSME entities, advisor rosters, versioned assessment templates, weighted dimension rubrics, submission snapshots, intervention plans, and sync idempotency tokens.",
      apiIntegration:
        "Batch synchronization endpoints accepting client-generated UUIDs and timestamps to guarantee idempotent replay over unstable mobile connections, plus export endpoints for institutional reporting.",
      securityConsiderations: [
        "Role-based access scoping so advisors only access assigned MSME cohorts while program admins view aggregate portfolios.",
        "Audit trails recording every score submission and advisory status update.",
      ],
      developmentProcess:
        "Co-designed rubric structures with domain specialists, engineered the offline draft and sync layer, and built cohort analytics dashboards.",
      keyDecisions: [
        "Immutable assessment template versioning ensured baseline vs. endline comparisons remain mathematically valid across program cycles.",
        "Client-side offline persistence with explicit sync status indicators gave field advisors confidence when working in low-connectivity areas.",
      ],
      outcomesAndImpact: [
        "Replaced fragmented field spreadsheets with a unified MSME assessment and advisory platform.",
        "Enabled uninterrupted on-site enterprise diagnostics via offline-first workflows.",
        "Provided program administrators with structured visibility into advisor workloads and MSME progress.",
      ],
      interfacePreviews: [
        {
          title: "MSME Diagnostic & Offline Sync",
          badge: "OFFLINE-FIRST",
          summary: "Field-ready multi-section enterprise evaluation with queued synchronization.",
          elements: [
            { label: "Field Capture", value: "Local Persistence + Idempotent Sync", status: "active" },
            { label: "Rubric Engine", value: "Versioned Multi-Dimension Scoring", status: "accent" },
            { label: "Advisory Flow", value: "Assigned Intervention Milestones", status: "neutral" },
          ],
        },
        {
          title: "Cohort Monitoring & Analytics",
          badge: "ENTERPRISE BI",
          summary: "Baseline-to-follow-up progress tracking across MSME cohorts and advisors.",
          elements: [
            { label: "Monitoring", value: "Longitudinal Enterprise Snapshots", status: "active" },
            { label: "Governance", value: "Cohort-Scoped RBAC", status: "accent" },
            { label: "Reporting", value: "Institutional Export Views", status: "neutral" },
          ],
        },
      ],
    },
  },
  {
    id: "mary-joy-ethiopia",
    number: "05",
    slug: "mary-joy-ethiopia",
    title: "Mary Joy Ethiopia — Donation Management System",
    shortDescription:
      "An internal enterprise donation management platform supporting donor records, contribution tracking, financial visibility, role-based access, and administrative reporting.",
    category: "NGO / Enterprise Management",
    filterCategory: "Enterprise & ERP",
    featuredOnHome: true,
    featuredTier: "secondary",
    role: "Full-Stack Software Engineer",
    mainContribution:
      "Engineered structured donor lifecycle records, contribution ledgers, multi-role administrative permissions, and financial reporting workflows.",
    technologies: ["Next.js", "Laravel", "TypeScript", "MySQL", "Tailwind CSS", "RBAC"],
    features: [
      "End-to-end donation & pledge tracking",
      "Centralized donor CRM records",
      "Internal administrative & approval workflows",
      "Program-level financial visibility & reporting",
      "Granular role-based access control (RBAC)",
    ],
    halinkPortfolioLink: "https://halink.et/portfolio",
    visualVariant: "ngo-ledger",
    caseStudy: {
      overview:
        "Built for Mary Joy Ethiopia, one of Ethiopia's prominent development NGOs, this internal enterprise platform centralizes donor management, contribution tracking, administrative verification, and financial reporting across organizational departments.",
      businessProblem:
        "Managing recurring and one-time donor contributions across multiple humanitarian programs via disconnected records created reconciliation overhead, delayed financial summaries, and made fine-grained access control difficult.",
      objectives: [
        "Consolidate donor profiles, contact histories, and recurring or one-time contributions in one secure ledger.",
        "Provide finance and leadership teams with accurate, filterable visibility into incoming donations by program.",
        "Enforce strict role-based permissions across data entry staff, finance reviewers, and executive leadership.",
        "Standardize receipting, verification, and periodic donor reporting workflows.",
      ],
      myRole:
        "Full-Stack Software Engineer responsible for relational donor/ledger modeling, RBAC permission enforcement, administrative workflow interfaces, and reporting exports.",
      teamCollaboration:
        "Collaborated directly with organizational finance officers, program coordinators, and the HALINK engineering team to reflect institutional accounting workflows.",
      technicalChallenges: [
        "Modeling diverse contribution types (recurring sponsorships, designated program grants, in-kind vs. monetary records) cleanly within a unified reporting ledger.",
        "Ensuring non-destructive auditability so financial corrections preserve full historical traceability.",
      ],
      architectureSummary:
        "Role-guarded web application paired with a transactional relational backend enforcing audit logs, financial verification stages, and structured report generation.",
      architectureLayers: [
        {
          layer: "Staff Interface",
          title: "Internal Donor & Finance Workspace",
          components: ["Role-Aware Web Portal", "Donor Directory", "Financial Reporting Views"],
          description:
            "Tailors navigation and actions dynamically for donor relations officers, finance auditors, and leadership.",
        },
        {
          layer: "Application Layer",
          title: "Ledger, Workflow & RBAC Engine",
          components: ["Laravel / REST Services", "RBAC Policy Guards", "Verification Workflow"],
          description:
            "Enforces permission boundaries, contribution verification rules, and report aggregation.",
        },
        {
          layer: "Persistence Layer",
          title: "Relational Ledger & Audit Log",
          components: ["MySQL Relational Database", "Immutable Activity Audit Table"],
          description:
            "Maintains referential integrity across donors, programs, receipts, and financial adjustments.",
        },
      ],
      technologySelection: [
        {
          technology: "Laravel & MySQL",
          reason: "Battle-tested transactional integrity, policy-based authorization, and expressive relational reporting queries.",
        },
        {
          technology: "Next.js / TypeScript & Tailwind CSS",
          reason: "Clean, fast internal operator interfaces with strong form validation and filterable tables.",
        },
      ],
      databaseArchitecture:
        "Normalized tables covering donor entities, sponsorship categories, program allocations, donation transactions, verification statuses, and user-attributed audit logs.",
      apiIntegration:
        "Internal REST endpoints powering filtered financial summaries, donor lookup, receipt generation, and structured CSV/PDF reporting exports.",
      securityConsiderations: [
        "Strict RBAC policies restricting sensitive donor contact details and financial approval actions by staff role.",
        "Immutable audit logging on all financial record creations, status transitions, and adjustments.",
      ],
      developmentProcess:
        "Conducted workflow mapping with NGO operations and finance teams, delivered iterative modules for donor records and transaction verification, and validated reporting accuracy.",
      keyDecisions: [
        "Separated recorded pledges/receipts from verified financial postings via an explicit finance review state to match internal accounting controls.",
      ],
      outcomesAndImpact: [
        "Centralized donor and contribution operations into a single role-secured institutional system.",
        "Improved financial visibility and reporting turnaround across humanitarian programs.",
        "Strengthened internal governance with traceable audit histories and departmental RBAC.",
      ],
      interfacePreviews: [
        {
          title: "Donor & Contribution Ledger",
          badge: "NGO OPERATIONS",
          summary: "Unified donor records, program designations, and verified contribution histories.",
          elements: [
            { label: "Donor CRM", value: "Individual & Institutional Profiles", status: "active" },
            { label: "Financial Control", value: "Two-Step Finance Verification", status: "accent" },
            { label: "Auditability", value: "Immutable Transaction Logs", status: "neutral" },
          ],
        },
        {
          title: "Role-Based Reporting Workspace",
          badge: "GOVERNANCE",
          summary: "Department-scoped financial summaries and exportable program reports.",
          elements: [
            { label: "Access Model", value: "Granular Staff & Finance RBAC", status: "active" },
            { label: "Visibility", value: "Program & Period Aggregations", status: "accent" },
          ],
        },
      ],
    },
  },
  {
    id: "addis-ababa-house-rental-agreement-system",
    number: "06",
    slug: "addis-ababa-house-rental-agreement-system",
    title: "Addis Ababa House Rental Agreement System",
    shortDescription:
      "A senior capstone civic-tech platform built to digitize sub-city residential rental agreements, automated PDF contract generation, tenant auditing, and payment tracking — presented to city officials for adoption.",
    category: "GovTech / Civic Digitalization",
    filterCategory: "Fintech & GovTech",
    featuredOnHome: true,
    featuredTier: "secondary",
    role: "Lead Full-Stack Engineer",
    mainContribution:
      "Architected digital sub-city contract workflows, Zod-validated agreement schemas, automated official PDF generation, tenant auditing, and containerized Docker deployment.",
    technologies: ["React", "Node.js", "Express.js", "Docker", "Zod", "PostgreSQL", "PDF Generation"],
    features: [
      "Digital sub-city rental agreement registration",
      "Automated standardized PDF contract generation",
      "Tenant & landlord record auditing",
      "Rental payment & renewal tracking",
      "Sub-city administrative review workflows",
    ],
    liveUrl: "https://aahrams.onrender.com",
    recognition: "Presented to Addis Ababa city officials for institutional adoption",
    visualVariant: "gov-agreement",
    caseStudy: {
      overview:
        "The Addis Ababa House Rental Agreement System (AAHRAMS) is a civic-technology platform developed as a senior capstone project to modernize paper-bound sub-city rental contract registration, verification, document issuance, and compliance auditing. Following completion, the system was formally presented to city officials for adoption consideration.",
      businessProblem:
        "Sub-city rental contract registration traditionally required manual paper forms, in-person queue bottlenecks, inconsistent contract clauses, and difficult manual retrieval when auditing rent changes or resolving landlord-tenant disputes.",
      objectives: [
        "Digitize landlord, tenant, property, and lease term registration into a structured sub-city workflow.",
        "Automatically generate standardized, print-ready official PDF rental agreements upon administrative approval.",
        "Enable transparent tenant auditing, payment tracking, and contract amendment history.",
        "Package the application in reproducible Docker containers for straightforward municipal deployment.",
      ],
      myRole:
        "Lead Full-Stack Engineer responsible for workflow architecture, Zod contract validation, Node.js backend services, automated PDF rendering, React administrative/citizen interfaces, and Dockerization.",
      teamCollaboration:
        "Worked within the senior capstone engineering team, engaging local administrative stakeholders and presenting the working system directly to city officials.",
      technicalChallenges: [
        "Ensuring legal/administrative agreement fields satisfy strict validation rules before an official contract document can be generated.",
        "Rendering deterministic, cleanly formatted PDF lease agreements containing dynamic clauses, party metadata, and verification identifiers.",
        "Designing clear audit trails for contract renewals, terminations, and payment records.",
      ],
      architectureSummary:
        "Containerized React and Node.js web architecture featuring shared Zod validation, an administrative review state machine, and server-side PDF contract generation.",
      architectureLayers: [
        {
          layer: "Web Portal",
          title: "React Citizen & Sub-City Officer UI",
          components: ["React SPA", "Multi-Party Lease Form", "Sub-City Review Queue"],
          description:
            "Provides guided contract submission for landlords/tenants and structured verification views for municipal officers.",
        },
        {
          layer: "Backend API",
          title: "Node.js Agreement & Document Engine",
          components: ["Node.js / Express API", "Zod Validation Middleware", "Automated PDF Generator"],
          description:
            "Validates lease terms, transitions approval states, logs audit events, and compiles standardized PDF contracts.",
        },
        {
          layer: "Runtime & Storage",
          title: "Dockerized Deployment & Relational Store",
          components: ["Docker Containers", "Relational Database"],
          description:
            "Ensures consistent execution across local testing, cloud hosting, and on-premise municipal infrastructure.",
        },
      ],
      technologySelection: [
        {
          technology: "React & Node.js",
          reason: "Fast, modular full-stack JavaScript workflow enabling shared validation logic and rapid UI feedback.",
        },
        {
          technology: "Zod",
          reason: "Strict schema enforcement over national ID fields, lease durations, rent amounts, and property details.",
        },
        {
          technology: "Docker",
          reason: "Eliminates environment drift, including system fonts and dependencies required by server-side PDF rendering.",
        },
      ],
      databaseArchitecture:
        "Relational entities linking landlords, tenants, verified property parcels, versioned lease agreements, sub-city officer approvals, payment logs, and audit events.",
      apiIntegration:
        "REST endpoints managing draft creation, party confirmation, officer review, PDF stream generation, and compliance lookup.",
      securityConsiderations: [
        "Role separation between landlords, tenants, and sub-city approving officers.",
        "Locked agreement snapshots once approved so issued PDF contracts match immutable database records.",
        "Server-side Zod validation preventing malformed or tampered agreement payloads.",
      ],
      developmentProcess:
        "Researched real sub-city rental registration requirements, engineered the core state machine and PDF generator inside Docker, deployed a live cloud instance, and demonstrated the system to city officials.",
      keyDecisions: [
        "Generated PDFs deterministically on the server from approved database snapshots rather than client-side HTML screenshots to guarantee document integrity.",
      ],
      outcomesAndImpact: [
        "Delivered a complete, live civic rental agreement platform accessible at aahrams.onrender.com.",
        "Successfully presented the platform to Addis Ababa city officials for adoption evaluation.",
        "Demonstrated end-to-end digitization of contract creation, PDF issuance, and tenant auditing.",
      ],
      interfacePreviews: [
        {
          title: "Sub-City Lease Registration & Audit",
          badge: "GOVTECH WORKFLOW",
          summary: "Structured landlord-tenant contract workflow with officer review and tenant auditing.",
          elements: [
            { label: "Contract Validation", value: "End-to-End Zod Lease Schemas", status: "active" },
            { label: "Document Output", value: "Automated Official PDF Generation", status: "accent" },
            { label: "Stakeholder Milestone", value: "Presented to City Officials", status: "neutral" },
          ],
        },
      ],
    },
  },
  {
    id: "house-rental-management-system",
    number: "07",
    slug: "house-rental-management-system",
    title: "House Rental Management System",
    shortDescription:
      "An institutional property and tenant management platform supporting housing operations for the Amhara Housing Corporation and Hibret Bank.",
    category: "Enterprise Real Estate / FinOps",
    filterCategory: "Enterprise & ERP",
    featuredOnHome: true,
    featuredTier: "secondary",
    role: "Senior Frontend & Full-Stack Engineer",
    mainContribution:
      "Engineered responsive property inventory, tenant lifecycle, payment tracking, and administrative workflow modules using Next.js, shadcn/ui, Zod, and Zustand.",
    technologies: ["Next.js", "React", "TypeScript", "shadcn/ui", "Zod", "Zustand", "REST APIs"],
    features: [
      "Multi-site property & unit inventory management",
      "Tenant onboarding & lease lifecycle tracking",
      "Rent collection & bank payment reconciliation",
      "Institutional administrative workflows",
    ],
    liveUrl: "https://act.com.et",
    visualVariant: "property-grid",
    caseStudy: {
      overview:
        "An enterprise property and tenant management platform built to streamline large-scale residential and commercial unit administration, tenant records, and payment tracking in partnership contexts supporting the Amhara Housing Corporation and Hibret Bank.",
      businessProblem:
        "Managing high volumes of housing units, lease renewals, arrears tracking, and bank-linked payment records manually introduced delays in occupancy visibility and financial reconciliation.",
      objectives: [
        "Centralize property portfolios, unit occupancy states, and tenant lease records in an institutional interface.",
        "Track rent schedules, payment statuses, and reconciliation workflows accurately.",
        "Provide fast, keyboard-friendly administrative tables, filters, and validated multi-step forms.",
      ],
      myRole:
        "Senior Frontend & Full-Stack Engineer architecting the Next.js application layer, Zustand state stores, Zod form validation pipelines, and backend API integrations.",
      teamCollaboration:
        "Collaborated with backend API engineers, banking/housing domain analysts, and QA engineers to satisfy institutional operational requirements.",
      technicalChallenges: [
        "Managing complex multi-filter data grids across hundreds of property units, lease statuses, and billing periods without sluggish re-renders.",
        "Ensuring complex lease creation and payment adjustment forms enforce strict business validation rules.",
      ],
      architectureSummary:
        "Modular Next.js frontend architecture utilizing shadcn/ui accessible primitives, scoped Zustand state stores, and strict Zod schema validation backed by enterprise REST services.",
      architectureLayers: [
        {
          layer: "Presentation Layer",
          title: "Next.js & shadcn/ui Institutional Portal",
          components: ["Next.js App Router", "shadcn/ui Data Grids", "Administrative Dashboards"],
          description:
            "High-density operational views optimized for housing administrators and finance staff.",
        },
        {
          layer: "State & Validation",
          title: "Zustand Stores + Zod Form Contracts",
          components: ["Zustand Reactive Stores", "Zod Runtime Schemas"],
          description:
            "Coordinates multi-step unit/tenant workflows, table filter state, and deterministic input validation.",
        },
        {
          layer: "Integration Layer",
          title: "Property, Lease & Payment APIs",
          components: ["Typed REST Client", "Reconciliation Endpoints"],
          description:
            "Connects UI operations with backend property ledgers and bank payment tracking records.",
        },
      ],
      technologySelection: [
        {
          technology: "Next.js & React",
          reason: "Fast route transitions, modular layouts, and clean server/client boundary control.",
        },
        {
          technology: "shadcn/ui",
          reason: "Consistent, accessible enterprise form controls, dialogs, and dense tabular views.",
        },
        {
          technology: "Zustand & Zod",
          reason: "Predictable client state with minimal boilerplate paired with strict schema validation.",
        },
      ],
      databaseArchitecture:
        "Consumes normalized domain entities spanning housing complexes, individual units, tenant accounts, active/historical leases, billing cycles, and payment receipts.",
      apiIntegration:
        "Typed REST API client layer handling paginated inventory queries, lease state updates, and payment reconciliation records.",
      securityConsiderations: [
        "Role-based UI and API guards separating property officers, finance reconcilers, and system administrators.",
        "Strict client and API validation preventing inconsistent lease dates or financial entries.",
      ],
      developmentProcess:
        "Built reusable data-table and form primitives first, then delivered property inventory, tenant lifecycle, and payment tracking modules iteratively.",
      keyDecisions: [
        "Used scoped Zustand stores for complex multi-step lease wizards while keeping server state synchronized via typed fetchers.",
      ],
      outcomesAndImpact: [
        "Delivered an institutional property and tenant operations platform supporting Amhara Housing Corporation and Hibret Bank workflows.",
        "Streamlined unit occupancy visibility, tenant administration, and payment tracking.",
      ],
      interfacePreviews: [
        {
          title: "Institutional Property & Lease Console",
          badge: "ENTERPRISE HOUSING",
          summary: "Unit occupancy grids, tenant contracts, and payment reconciliation workflows.",
          elements: [
            { label: "Stakeholders", value: "Amhara Housing Corp · Hibret Bank", status: "active" },
            { label: "State & Forms", value: "Zustand + Zod + shadcn/ui", status: "accent" },
            { label: "Operations", value: "Property, Tenant & Payment Tracking", status: "neutral" },
          ],
        },
      ],
    },
  },
];
