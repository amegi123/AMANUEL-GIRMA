import { Project } from "./project-types";

export const featuredProjectsPartB: Project[] = [
  {
    id: "fuel-finder-app",
    number: "08",
    slug: "fuel-finder-app",
    title: "Fuel Finder App",
    shortDescription:
      "A real-time fuel availability and station discovery platform connecting drivers, fuel stations, and regulatory authorities across web and Flutter mobile apps — awarded 2nd Place at the Safaricom Talent Cloud Hackathon.",
    category: "Real-Time Mobility / Web & Mobile",
    filterCategory: "Mobile & Real-Time",
    featuredOnHome: true,
    featuredTier: "secondary",
    role: "Full-Stack & Mobile Engineer",
    mainContribution:
      "Engineered the Node.js/Express backend with Redis real-time station caching, React web portal for stations/authorities, and Flutter mobile client integration.",
    technologies: ["React", "Node.js", "Express.js", "Redis", "Flutter", "REST APIs", "WebSockets"],
    features: [
      "Real-time fuel station availability discovery",
      "Cross-platform Flutter driver mobile app",
      "React web dashboards for station operators & authorities",
      "Low-latency Redis availability caching",
      "Supply telemetry & queue visibility",
    ],
    liveUrl: "https://fuel-finder-frontend.onrender.com",
    recognition: "Second Place — Safaricom Talent Cloud Hackathon",
    visualVariant: "realtime-map",
    caseStudy: {
      overview:
        "Fuel Finder is a real-time civic mobility platform connecting drivers searching for active fuel supply with station operators and transport authorities. Built across both web (React) and mobile (Flutter) backed by Node.js, Express, and Redis, the solution earned Second Place at the Safaricom Talent Cloud Hackathon.",
      businessProblem:
        "Fuel supply fluctuations often forced drivers to spend hours driving between stations or waiting in uncertain queues, while authorities lacked consolidated real-time visibility into station-level availability.",
      objectives: [
        "Provide drivers with instant, accurate station availability and fuel-type status on mobile and web.",
        "Equip fuel station operators with fast status toggle interfaces to broadcast live supply changes.",
        "Give regulatory authorities an aggregated monitoring view across city stations.",
        "Serve high-frequency read traffic with sub-second response times using Redis.",
      ],
      myRole:
        "Full-Stack & Mobile Engineer contributing across the Node.js/Express API, Redis caching architecture, React operator/authority web dashboards, and Flutter mobile experience.",
      teamCollaboration:
        "Built collaboratively under intense hackathon delivery timelines and refined into a working multi-client web and mobile system.",
      technicalChallenges: [
        "Handling bursty read traffic when thousands of drivers query nearby station statuses simultaneously.",
        "Keeping availability states fresh and preventing stale station telemetry across web and mobile clients.",
      ],
      architectureSummary:
        "Multi-client real-time architecture uniting a Flutter driver app and React web dashboards over an Express REST/event backend accelerated by Redis in-memory caching.",
      architectureLayers: [
        {
          layer: "Client Applications",
          title: "Flutter Mobile App & React Web Portal",
          components: ["Flutter Driver App", "React Station Operator UI", "Authority Overview Dashboard"],
          description:
            "Tailored experiences for on-the-go drivers, station attendants updating inventory, and transport authorities.",
        },
        {
          layer: "API & Real-Time Layer",
          title: "Node.js & Express Service",
          components: ["Express REST API", "Station Status Ingestion", "Live Update Broadcaster"],
          description:
            "Processes station status updates and serves filtered availability lookups.",
        },
        {
          layer: "Speed & Storage Layer",
          title: "Redis In-Memory Cache + Primary Store",
          components: ["Redis Availability Cache", "Persistent Station Directory"],
          description:
            "Absorbs high-frequency read requests in memory while persisting station profiles and historical logs.",
        },
      ],
      technologySelection: [
        {
          technology: "Redis",
          reason: "Sub-millisecond key-value reads and TTL expiration for volatile real-time station availability states.",
        },
        {
          technology: "Node.js & Express",
          reason: "Non-blocking event loop ideal for concurrent status lookups and live update broadcasting.",
        },
        {
          technology: "React & Flutter",
          reason: "Dedicated web administration paired with a responsive native-compiled mobile experience for drivers.",
        },
      ],
      databaseArchitecture:
        "Combines a persistent station and operator registry with Redis hot-state structures storing live fuel availability (`petrol`, `diesel`), timestamped last-verified markers, and queue indicators.",
      apiIntegration:
        "Unified REST endpoints consumed simultaneously by the React web frontend and Flutter mobile client.",
      securityConsiderations: [
        "Authenticated station-operator write endpoints so only verified attendants can publish official supply statuses.",
        "Rate limiting on public search endpoints backed by Redis.",
      ],
      developmentProcess:
        "Designed the multi-actor data flow first, implemented the Redis-backed Express API, built parallel React and Flutter interfaces, and pitched the live platform to Safaricom Talent Cloud Hackathon judges.",
      keyDecisions: [
        "Placed Redis directly in front of station discovery queries so frequent driver refreshes never bottlenecked persistent storage.",
      ],
      outcomesAndImpact: [
        "Awarded Second Place at the Safaricom Talent Cloud Hackathon.",
        "Delivered a live web interface alongside a cross-platform Flutter mobile application.",
      ],
      interfacePreviews: [
        {
          title: "Live Station Telemetry & Redis Cache",
          badge: "2ND PLACE · SAFARICOM HACKATHON",
          summary: "Real-time fuel discovery across drivers, station attendants, and authorities.",
          elements: [
            { label: "Hot State Layer", value: "Redis In-Memory Station Cache", status: "active" },
            { label: "Multi-Client", value: "React Web + Flutter Mobile", status: "accent" },
            { label: "Recognition", value: "2nd Place — Safaricom Talent Cloud", status: "neutral" },
          ],
        },
      ],
    },
  },
  {
    id: "dent",
    number: "09",
    slug: "dent",
    title: "DENT — Multi-Branch Dental Clinic Platform",
    shortDescription:
      "A multi-branch healthcare SaaS platform managing patient appointments, clinical records, branch administration, and financial operations for dental practices.",
    category: "Healthcare / Multi-Branch SaaS",
    filterCategory: "SaaS & Platforms",
    featuredOnHome: false,
    role: "Lead Full-Stack Engineer",
    mainContribution:
      "Architected multi-branch tenant isolation, appointment scheduling engines, patient clinical history workflows, and clinic billing/financial reporting.",
    technologies: ["Next.js", "TypeScript", "Laravel", "PostgreSQL", "Tailwind CSS", "shadcn/ui", "RBAC"],
    features: [
      "Multi-branch clinic & practitioner management",
      "Conflict-free patient appointment scheduling",
      "Clinical treatment & visit tracking",
      "Invoicing, billing & branch financial operations",
      "Role-based access for reception, dentists, and admins",
    ],
    halinkPortfolioLink: "https://halink.et/portfolio",
    visualVariant: "healthcare",
    caseStudy: {
      overview:
        "DENT is a multi-branch dental clinic management SaaS engineered to unify patient scheduling, practitioner calendars, clinical visit records, branch administration, and billing workflows under a single secure platform.",
      businessProblem:
        "Multi-branch dental clinics struggled with double-booked practitioner schedules, fragmented patient histories across branches, and manual end-of-day financial reconciliation.",
      objectives: [
        "Provide unified patient profiles accessible securely across authorized clinic branches.",
        "Eliminate scheduling collisions across dentists, treatment chairs, and branch operating hours.",
        "Integrate treatment invoicing, partial/full payment tracking, and branch-level financial summaries.",
      ],
      myRole:
        "Lead Full-Stack Engineer responsible for multi-branch data modeling, appointment conflict detection, RBAC separation between clinical and front-desk roles, and financial dashboards.",
      teamCollaboration:
        "Worked with dental clinic administrators, practitioners, and HALINK engineers to refine chairside usability and reception speed.",
      technicalChallenges: [
        "Enforcing strict branch and clinical-role privacy while supporting cross-branch patient continuity.",
        "Handling concurrent appointment bookings, rescheduling, and walk-in queues cleanly.",
      ],
      architectureSummary:
        "Multi-branch SaaS architecture with branch-scoped relational tenancy, role-specific clinical/front-desk workspaces, and transactional financial ledgers.",
      architectureLayers: [
        {
          layer: "Clinical & Reception UI",
          title: "Role-Tailored Healthcare Portal",
          components: ["Reception Calendar View", "Practitioner Clinical Workspace", "Executive Financial Console"],
          description:
            "Optimizes daily workflows for front-desk schedulers, dentists, and clinic directors.",
        },
        {
          layer: "Domain Services",
          title: "Scheduling, Clinical & Billing Engine",
          components: ["Appointment Slot Resolver", "Patient Record Service", "Billing & Ledger Module"],
          description:
            "Enforces practitioner availability, clinical record permissions, and accurate invoice balances.",
        },
        {
          layer: "Data Layer",
          title: "Branch-Scoped Relational Database",
          components: ["PostgreSQL", "Audit & Access Logs"],
          description:
            "Persists branches, practitioners, patients, appointments, treatment procedures, and payment receipts.",
        },
      ],
      technologySelection: [
        {
          technology: "Next.js & shadcn/ui",
          reason: "Fast, accessible calendar and clinical form interfaces suited for high-paced clinic reception desks.",
        },
        {
          technology: "Laravel / PostgreSQL",
          reason: "Strong relational integrity and fine-grained policy authorization for sensitive healthcare and billing records.",
        },
      ],
      databaseArchitecture:
        "Branch-scoped schema linking clinic locations, staff roles, patient records, time-slot bookings, procedure catalogs, invoices, and payment installments.",
      apiIntegration:
        "REST endpoints supporting calendar range queries, patient lookup, treatment billing, and branch financial aggregation.",
      securityConsiderations: [
        "Strict RBAC separating clinical notes (dentists) from billing/scheduling views (reception) and executive financials.",
        "Audit logging on clinical and financial record modifications.",
      ],
      developmentProcess:
        "Mapped clinic patient journeys from reception check-in to treatment and billing, then shipped scheduling, clinical history, and financial modules.",
      keyDecisions: [
        "Designed central patient identities with branch-tagged visit and financial records so patients visiting a sister branch retain clinical continuity while branch revenues stay strictly separated.",
      ],
      outcomesAndImpact: [
        "Unified multi-branch appointment scheduling, clinic administration, and financial tracking in one healthcare SaaS.",
        "Reduced front-desk scheduling friction and improved daily branch revenue visibility.",
      ],
      interfacePreviews: [
        {
          title: "Multi-Branch Scheduling & Clinical Ledger",
          badge: "HEALTHCARE SAAS",
          summary: "Practitioner calendars, patient records, and branch financial operations.",
          elements: [
            { label: "Tenancy", value: "Multi-Branch Clinic Isolation", status: "active" },
            { label: "Operations", value: "Appointments · Clinical · Billing", status: "accent" },
            { label: "Security", value: "Role-Scoped Healthcare RBAC", status: "neutral" },
          ],
        },
      ],
    },
  },
  {
    id: "headless-cms",
    number: "10",
    slug: "headless-cms",
    title: "Headless CMS Platform",
    shortDescription:
      "A modern headless content management platform featuring role-based access control, structured content schemas, and multi-stage editorial publishing workflows.",
    category: "Developer Tools / Content SaaS",
    filterCategory: "SaaS & Platforms",
    featuredOnHome: false,
    role: "Full-Stack Software Engineer",
    mainContribution:
      "Built the Next.js and TypeScript editorial studio, RBAC permission matrices, draft-to-published workflow states, and content delivery APIs.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "RBAC", "REST / GraphQL APIs"],
    features: [
      "Structured headless content modeling",
      "Granular role-based access control (Author, Editor, Admin)",
      "Multi-stage editorial review & publishing workflows",
      "API-first content delivery for downstream frontends",
    ],
    liveUrl: "https://cmc-project-cx9u.vercel.app",
    visualVariant: "cms",
    caseStudy: {
      overview:
        "A lightweight, API-first headless content management platform built with Next.js, React, and TypeScript to give editorial and engineering teams structured content authoring, role-based publishing gates, and clean API delivery.",
      businessProblem:
        "Coupled monolithic CMS setups often slow down modern frontend teams or lack clean editorial governance between content authors and approving editors.",
      objectives: [
        "Decouple content authoring and governance from downstream presentation frontends.",
        "Enforce role-based permissions across authors, editors, and administrators.",
        "Support predictable draft, review, scheduled, and published lifecycle states.",
      ],
      myRole:
        "Full-Stack Software Engineer designing the TypeScript content studio, RBAC enforcement, editorial state transitions, and Vercel deployment.",
      teamCollaboration:
        "Engineered with modular TypeScript patterns focused on clean editorial UX and developer-friendly API schemas.",
      technicalChallenges: [
        "Ensuring authors can edit drafts freely without mutating live published API payloads until an authorized editor approves publication.",
      ],
      architectureSummary:
        "Next.js App Router editorial studio paired with typed API endpoints and role-guarded publishing state transitions.",
      architectureLayers: [
        {
          layer: "Editorial Studio",
          title: "Next.js & React Authoring Workspace",
          components: ["Content Editor", "Workflow Queue", "Role Management UI"],
          description:
            "Clean authoring environment with live status badges and revision controls.",
        },
        {
          layer: "Governance & Delivery",
          title: "RBAC & Headless Content API",
          components: ["Permission Guards", "Publication State Machine", "JSON Content API"],
          description:
            "Validates user permissions on state transitions and serves published content to external consumers.",
        },
      ],
      technologySelection: [
        {
          technology: "Next.js & TypeScript",
          reason: "Unified type safety across editorial UI components, API route handlers, and content schemas.",
        },
      ],
      databaseArchitecture:
        "Separates draft revisions from published content snapshots alongside user roles, content collections, and editorial activity logs.",
      apiIntegration:
        "Headless JSON content endpoints supporting slug lookups, collection queries, and preview tokens.",
      securityConsiderations: [
        "Server-enforced RBAC checks preventing unauthorized publication or schema modification.",
      ],
      developmentProcess:
        "Modeled RBAC roles and publication states first, built the editorial workspace next, and deployed to Vercel.",
      keyDecisions: [
        "Isolated draft revisions from live published snapshots so ongoing edits never disrupt live API consumers.",
      ],
      outcomesAndImpact: [
        "Shipped a responsive headless CMS deployed on Vercel with complete RBAC and editorial workflows.",
      ],
      interfacePreviews: [
        {
          title: "Editorial Workflow & RBAC Studio",
          badge: "HEADLESS CMS",
          summary: "Draft-review-publish governance with structured API content delivery.",
          elements: [
            { label: "Access Control", value: "Author · Editor · Admin RBAC", status: "active" },
            { label: "Lifecycle", value: "Draft → Review → Published", status: "accent" },
          ],
        },
      ],
    },
  },
  {
    id: "wedet-app",
    number: "11",
    slug: "wedet-app",
    title: "Wedet App",
    shortDescription:
      "An Ethiopian tourism discovery and booking platform featuring curated tour listings, reservation workflows, and authenticated traveler accounts.",
    category: "Travel & Hospitality / Marketplace",
    filterCategory: "SaaS & Platforms",
    featuredOnHome: false,
    role: "Full-Stack Software Engineer",
    mainContribution:
      "Built the Next.js discovery and reservation platform, Supabase authentication and relational backend integration, and Dockerized local/CI environment.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Docker", "Tailwind CSS"],
    features: [
      "Curated Ethiopian destination & tour listings",
      "Online tour reservation & itinerary booking",
      "Traveler authentication & account dashboards",
      "Containerized development & deployment setup",
    ],
    liveUrl: "https://wedet-fe.vercel.app",
    visualVariant: "tourism",
    caseStudy: {
      overview:
        "Wedet App is a digital tourism booking platform showcasing Ethiopian destinations and guided tours with seamless online discovery, traveler accounts, and reservation management.",
      businessProblem:
        "Domestic and international travelers exploring Ethiopian destinations often face fragmented tour information and informal booking inquiries lacking centralized reservation tracking.",
      objectives: [
        "Present tour packages, itineraries, and pricing in a fast, SEO-friendly web experience.",
        "Provide authenticated traveler accounts to manage reservations and saved destinations.",
        "Ensure consistent engineering environments with Docker and managed Supabase PostgreSQL.",
      ],
      myRole:
        "Full-Stack Software Engineer building the Next.js frontend, Supabase auth/database policies, reservation flows, and Docker container configuration.",
      teamCollaboration:
        "Coordinated product UX, database schema policies, and Vercel/Docker delivery workflows.",
      technicalChallenges: [
        "Balancing fast static/cached destination discovery pages with dynamic availability and user-specific booking states.",
      ],
      architectureSummary:
        "Next.js App Router frontend backed by Supabase Auth, PostgreSQL with Row-Level Security (RLS), and Dockerized service tooling.",
      architectureLayers: [
        {
          layer: "Discovery & Booking UI",
          title: "Next.js Traveler Marketplace",
          components: ["SSR Destination Pages", "Booking Checkout Flow", "Traveler Account Portal"],
          description:
            "Delivers fast tour browsing, search filtering, and authenticated booking tracking.",
        },
        {
          layer: "Backend-as-a-Service",
          title: "Supabase Auth & PostgreSQL",
          components: ["Supabase Auth", "PostgreSQL + RLS Policies", "Media Storage"],
          description:
            "Enforces row-level data isolation on user reservations while serving public tour catalogs.",
        },
      ],
      technologySelection: [
        {
          technology: "Next.js",
          reason: "Strong SEO metadata and server rendering for public tour and destination pages.",
        },
        {
          technology: "Supabase (PostgreSQL)",
          reason: "Integrated authentication, relational booking tables, and database-level Row-Level Security.",
        },
        {
          technology: "Docker",
          reason: "Standardized local runtime and reproducible builds across contributors.",
        },
      ],
      databaseArchitecture:
        "PostgreSQL tables covering destinations, tour packages, scheduled departures, traveler profiles, and reservation records protected by RLS policies.",
      apiIntegration:
        "Typed Supabase client queries and server actions validating seat availability and booking creation.",
      securityConsiderations: [
        "PostgreSQL Row-Level Security ensuring travelers can read and modify only their own reservations.",
      ],
      developmentProcess:
        "Structured destination schemas and RLS policies first, then engineered responsive discovery pages and booking flows deployed on Vercel.",
      keyDecisions: [
        "Leveraged Server Components for public tour pages to maximize initial load speed and search discoverability.",
      ],
      outcomesAndImpact: [
        "Launched a live Ethiopian tourism discovery and reservation web application on Vercel.",
      ],
      interfacePreviews: [
        {
          title: "Destination Discovery & Reservation Flow",
          badge: "TOURISM PLATFORM",
          summary: "Curated Ethiopian tour listings with Supabase-authenticated booking management.",
          elements: [
            { label: "Frontend", value: "Next.js SSR Tour Catalog", status: "active" },
            { label: "Data & Auth", value: "Supabase PostgreSQL + RLS", status: "accent" },
          ],
        },
      ],
    },
  },
  {
    id: "mamacare",
    number: "12",
    slug: "mamacare",
    title: "MamaCare",
    shortDescription:
      "A maternal and early-childhood mobile health companion supporting pregnancy through early childhood with nutrition guidance, milestone calendars, and personalized suggestions — presented to NGO and government stakeholders with formal recognition.",
    category: "Mobile Health (mHealth) / Social Impact",
    filterCategory: "Mobile & Real-Time",
    featuredOnHome: false,
    role: "Mobile Software Engineer",
    mainContribution:
      "Engineered the Flutter Android application covering stage-aware pregnancy and early-childhood calendars, nutrition guidance modules, and personalized care recommendations.",
    technologies: ["Flutter", "Dart", "Android", "Local Persistence", "Health Stage Engine"],
    features: [
      "Pregnancy-to-early-childhood milestone tracking",
      "Stage-specific maternal & child nutrition guidance",
      "Interactive care & checkup calendars",
      "Personalized stage-based health suggestions",
      "Offline-accessible guidance for low-connectivity users",
    ],
    recognition: "Presented to NGO and government health stakeholders and received formal recognition",
    visualVariant: "mobile-care",
    caseStudy: {
      overview:
        "MamaCare is an Android mobile health application built with Flutter to support expectant and new mothers from pregnancy through early childhood. It delivers stage-appropriate nutrition guidance, antenatal/immunization calendars, and personalized care suggestions, and received recognition when presented to NGO and government stakeholders.",
      businessProblem:
        "Expectant and new mothers often lack accessible, stage-tailored guidance on maternal nutrition, checkup timelines, and early-childhood milestones in an easy-to-navigate mobile format that works reliably even with intermittent internet access.",
      objectives: [
        "Provide clear, week-by-week and month-by-month tracking from pregnancy through early childhood.",
        "Deliver practical nutrition guidance and care reminders tailored to the mother's or child's current stage.",
        "Ensure core educational content and milestone calendars remain accessible offline on Android devices.",
      ],
      myRole:
        "Mobile Software Engineer designing and building the Flutter Android application, timeline calculation engine, local storage layer, and accessible user interface.",
      teamCollaboration:
        "Developed with health-domain input and presented directly to NGO representatives and government stakeholders.",
      technicalChallenges: [
        "Translating clinical/nutritional timeline milestones into simple, reassuring, and low-friction mobile interactions.",
        "Keeping app bundle size lean and responsive across entry-level Android smartphones.",
      ],
      architectureSummary:
        "Offline-capable Flutter Android architecture combining a local stage-calculation engine, structured guidance repository, and interactive calendar reminders.",
      architectureLayers: [
        {
          layer: "Mobile UI",
          title: "Flutter Android Interface",
          components: ["Stage Dashboard", "Interactive Care Calendar", "Nutrition Guide Cards"],
          description:
            "Clear visual hierarchy optimized for readability and one-handed mobile navigation.",
        },
        {
          layer: "Domain Logic",
          title: "Lifecycle & Recommendation Engine",
          components: ["Gestational / Child Age Calculator", "Personalized Suggestion Resolver"],
          description:
            "Computes current developmental stage and surfaces relevant nutrition and checkup guidance.",
        },
        {
          layer: "Device Persistence",
          title: "On-Device Storage",
          components: ["Local Profile & Calendar Store", "Bundled Nutrition Knowledge Base"],
          description:
            "Guarantees uninterrupted access to essential maternal and child guidance without constant connectivity.",
        },
      ],
      technologySelection: [
        {
          technology: "Flutter & Android",
          reason: "Smooth 60fps UI rendering, expressive custom calendar widgets, and reliable performance across diverse Android devices.",
        },
      ],
      databaseArchitecture:
        "Structured local data store managing user stage profiles, scheduled checkup milestones, and indexed nutrition/care guidance modules.",
      apiIntegration:
        "Self-contained offline-capable mobile architecture designed for reliability in variable connectivity environments.",
      securityConsiderations: [
        "Privacy-conscious on-device storage of sensitive maternal timeline data.",
      ],
      developmentProcess:
        "Prototyped maternal journey flows, engineered the Flutter timeline and nutrition modules, tested on physical Android devices, and demonstrated the solution to institutional health stakeholders.",
      keyDecisions: [
        "Prioritized offline availability for nutrition and calendar modules so mothers never lose access to critical guidance when offline.",
      ],
      outcomesAndImpact: [
        "Presented MamaCare to NGO and government stakeholders, receiving formal recognition for social and public-health relevance.",
      ],
      interfacePreviews: [
        {
          title: "Maternal & Early-Childhood Companion",
          badge: "STAKEHOLDER RECOGNIZED",
          summary: "Stage-aware calendars, nutrition guidance, and personalized care suggestions on Android.",
          elements: [
            { label: "Platform", value: "Flutter & Android Mobile App", status: "active" },
            { label: "Lifecycle", value: "Pregnancy → Early Childhood", status: "accent" },
            { label: "Recognition", value: "NGO & Government Stakeholder Presentation", status: "neutral" },
          ],
        },
      ],
    },
  },
  {
    id: "erpnext-procurement-jsi",
    number: "13",
    slug: "erpnext-procurement-jsi",
    title: "ERPNext Procurement Workflows — JSI",
    shortDescription:
      "Enterprise ERPNext procurement automation built for JSI Research and Training Institute featuring threshold-based multi-user approval workflows across nine procurement sections.",
    category: "Enterprise ERP / Procurement Automation",
    filterCategory: "Enterprise & ERP",
    featuredOnHome: false,
    role: "Senior Software Engineer (Elisoft Solution PLC)",
    mainContribution:
      "Owned approximately half of five core modules over a five-month engagement, engineering threshold-based multi-user approval state machines across nine procurement sections.",
    technologies: ["ERPNext", "Frappe Framework", "Python", "JavaScript", "MySQL / MariaDB", "RBAC"],
    features: [
      "Threshold-based multi-user approval state machines",
      "End-to-end coverage across 9 procurement sections",
      "Role-enforced institutional compliance checks",
      "Audit-ready requisition-to-purchase workflows",
    ],
    visualVariant: "erp-workflow",
    caseStudy: {
      overview:
        "Engineered at Elisoft Solution PLC for JSI Research and Training Institute, this enterprise ERP initiative customized ERPNext/Frappe to automate complex institutional procurement lifecycles spanning nine distinct procurement sections and multi-tier financial approval thresholds.",
      businessProblem:
        "Large research and development institutions enforce strict donor and organizational procurement rules where approval chains vary dynamically by monetary threshold, department, and procurement stage—rules that off-the-shelf ERP defaults cannot satisfy without deep workflow customization.",
      objectives: [
        "Automate multi-stage procurement approvals across nine specialized procurement sections.",
        "Route approvals dynamically based on financial thresholds and multi-user signatory matrices.",
        "Maintain airtight audit trails and role isolation for institutional compliance.",
      ],
      myRole:
        "Senior Software Engineer owning approximately half of five modules across the five-month project lifecycle, designing and implementing server/client workflow customizations in ERPNext.",
      teamCollaboration:
        "Collaborated within the Elisoft enterprise engineering team alongside JSI procurement and compliance stakeholders.",
      technicalChallenges: [
        "Encoding multi-dimensional financial threshold rules and multi-user sign-off requirements cleanly without brittle hardcoding.",
        "Preventing unauthorized state transitions or document edits once a procurement stage locks for review.",
      ],
      architectureSummary:
        "Customized ERPNext/Frappe enterprise architecture combining Python server hooks, configurable threshold matrices, client workflow scripts, and MariaDB/MySQL relational persistence.",
      architectureLayers: [
        {
          layer: "ERP Interface",
          title: "Frappe Desk & Custom Procurement Forms",
          components: ["9 Procurement Section Views", "Dynamic Approval Action Bars", "Compliance Audit Panels"],
          description:
            "Presents context-aware form fields and approval actions tailored to each reviewer's role.",
        },
        {
          layer: "Workflow Engine",
          title: "Python Server Scripts & Threshold Resolver",
          components: ["Frappe Document Hooks", "Threshold Routing Matrix", "Multi-User Sign-Off Guard"],
          description:
            "Evaluates procurement value thresholds and enforces mandatory multi-user approvals server-side.",
        },
        {
          layer: "Persistence",
          title: "Transactional ERP Database",
          components: ["MariaDB / MySQL", "Immutable Approval Ledger"],
          description:
            "Stores custom DocTypes, approval signatures, timestamps, and compliance attachments.",
        },
      ],
      technologySelection: [
        {
          technology: "ERPNext & Frappe (Python / JS)",
          reason: "Extensible enterprise ERP foundation with native DocType metadata, permissions, and transactional accounting hooks.",
        },
      ],
      databaseArchitecture:
        "Custom and extended Frappe DocTypes representing nine procurement sections, configurable monetary threshold brackets, required approver roles, and timestamped sign-off logs.",
      apiIntegration:
        "Frappe whitelisted Python RPC methods and document lifecycle hooks (`validate`, `on_submit`, `on_update_after_submit`).",
      securityConsiderations: [
        "Server-side permission verification on every state transition so client UI manipulation cannot bypass threshold sign-offs.",
        "Field-level immutability after threshold review initiation.",
      ],
      developmentProcess:
        "Executed over a structured five-month enterprise delivery cycle with iterative stakeholder UAT across all five modules.",
      keyDecisions: [
        "Data-drove threshold brackets and approver roles via configuration DocTypes rather than hardcoded conditionals so administrators can update monetary limits safely.",
      ],
      outcomesAndImpact: [
        "Successfully delivered threshold-based multi-user procurement workflows across nine procurement sections for JSI Research and Training Institute.",
      ],
      interfacePreviews: [
        {
          title: "9-Section Threshold Approval Engine",
          badge: "ERPNEXT · JSI",
          summary: "Dynamic financial-threshold routing and multi-user institutional sign-offs.",
          elements: [
            { label: "Scope", value: "9 Procurement Sections · ~50% of 5 Modules", status: "active" },
            { label: "Governance", value: "Threshold-Based Multi-User Approvals", status: "accent" },
          ],
        },
      ],
    },
  },
  {
    id: "zemen-insurance-saas",
    number: "14",
    slug: "zemen-insurance-saas",
    title: "Zemen Insurance SaaS Platform",
    shortDescription:
      "An enterprise insurance operations SaaS platform built with Next.js and Laravel to digitize policy administration, customer workflows, and internal underwriting processes.",
    category: "InsurTech / Enterprise SaaS",
    filterCategory: "SaaS & Platforms",
    featuredOnHome: false,
    role: "Senior Software Engineer (Elisoft Solution PLC)",
    mainContribution:
      "Engineered Next.js frontend modules and Laravel backend services powering digital insurance administration and customer/staff portals.",
    technologies: ["Next.js", "TypeScript", "Laravel", "MySQL", "Tailwind CSS", "REST APIs"],
    features: [
      "Digital insurance policy & customer workflows",
      "Decoupled Next.js operator & client interfaces",
      "Transactional Laravel domain & API services",
      "Role-based underwriting & administrative controls",
    ],
    visualVariant: "kyc-fintech",
    caseStudy: {
      overview:
        "Developed during tenure as Senior Software Engineer at Elisoft Solution PLC, the Zemen Insurance SaaS Platform pairs a modern Next.js frontend with a Laravel relational backend to streamline insurance policy administration and service workflows.",
      businessProblem:
        "Insurance operations involve multi-step policy records, strict validation rules, and coordinated customer-to-underwriter workflows that benefit from modern web responsiveness and transactional backend reliability.",
      objectives: [
        "Deliver a fast, typed Next.js web interface for insurance staff and digital workflows.",
        "Enforce business rules, role permissions, and relational integrity in a dedicated Laravel API.",
      ],
      myRole:
        "Senior Software Engineer contributing across Next.js frontend architecture and Laravel API development.",
      teamCollaboration:
        "Worked within the Elisoft engineering team alongside domain analysts and QA specialists.",
      technicalChallenges: [
        "Maintaining strict contract alignment between complex insurance form payloads in Next.js and validation rules in Laravel.",
      ],
      architectureSummary:
        "Decoupled Next.js TypeScript frontend communicating over authenticated REST contracts with a modular Laravel and MySQL backend.",
      architectureLayers: [
        {
          layer: "Web Frontend",
          title: "Next.js & TypeScript Application",
          components: ["Policy & Customer Dashboards", "Multi-Step Validated Forms"],
          description: "Responsive interface for policy administration and service tracking.",
        },
        {
          layer: "Backend Core",
          title: "Laravel Domain API",
          components: ["Laravel Controllers & FormRequests", "RBAC Policies", "MySQL Persistence"],
          description: "Executes transactional policy workflows, validation, and audit logging.",
        },
      ],
      technologySelection: [
        {
          technology: "Next.js & Laravel",
          reason: "Combines React/TypeScript UI agility with Laravel's mature enterprise domain tooling, queues, and authorization policies.",
        },
      ],
      databaseArchitecture:
        "Relational MySQL schema structuring policyholders, coverage products, policy lifecycles, approvals, and audit records.",
      apiIntegration:
        "Authenticated REST endpoints with structured validation responses and pagination.",
      securityConsiderations: [
        "Token/session security, Laravel policy guards, and strict server-side FormRequest validation.",
      ],
      developmentProcess:
        "Iterative sprint delivery coordinating API contracts and modular Next.js views.",
      keyDecisions: [
        "Standardized API response envelopes and field validation schemas between Laravel and TypeScript to accelerate multi-step form engineering.",
      ],
      outcomesAndImpact: [
        "Delivered modern Next.js and Laravel SaaS modules digitizing core insurance workflows.",
      ],
      interfacePreviews: [
        {
          title: "Policy & Underwriting Workspace",
          badge: "INSURTECH SAAS",
          summary: "Next.js operator workflows backed by transactional Laravel services.",
          elements: [
            { label: "Frontend", value: "Next.js + TypeScript UI", status: "active" },
            { label: "Backend", value: "Laravel + MySQL Domain API", status: "accent" },
          ],
        },
      ],
    },
  },
  {
    id: "zagoal-saas-platform",
    number: "15",
    slug: "zagoal-saas-platform",
    title: "Zagoal SaaS & Mobile Platform",
    shortDescription:
      "A cross-platform web SaaS and Flutter iOS/Android ecosystem integrated with modular NestJS backend services for a Washington, DC product organization.",
    category: "Cross-Platform SaaS / Web & Mobile",
    filterCategory: "Mobile & Real-Time",
    featuredOnHome: false,
    role: "Senior Frontend Developer — Contract",
    mainContribution:
      "Engineered modular SaaS web features, contributed to Flutter iOS and Android applications, and integrated client workflows with NestJS backend APIs.",
    technologies: ["React", "Next.js", "TypeScript", "Flutter", "NestJS", "REST APIs"],
    features: [
      "Responsive web SaaS feature modules",
      "Cross-platform Flutter iOS & Android experiences",
      "Typed integration with NestJS backend services",
      "Distributed international remote engineering workflow",
    ],
    visualVariant: "ai-network",
    caseStudy: {
      overview:
        "Engineered on contract with Zagoal PLC (Washington, DC, USA), delivering web SaaS frontend capabilities and Flutter mobile application features backed by NestJS services.",
      businessProblem:
        "Modern SaaS products serving both desktop and mobile users require feature parity, consistent UX patterns, and reliable API integration across web browsers, iOS, and Android.",
      objectives: [
        "Ship maintainable, high-craft SaaS frontend modules.",
        "Extend cross-platform mobile capabilities across iOS and Android using Flutter.",
        "Integrate cleanly with NestJS backend contracts in a remote international team setting.",
      ],
      myRole:
        "Senior Frontend Developer building web UI modules, contributing Flutter mobile features, and integrating NestJS APIs.",
      teamCollaboration:
        "Collaborated asynchronously and synchronously with a distributed US-based product and backend team.",
      technicalChallenges: [
        "Keeping state transitions, validation behavior, and API error handling consistent across both web and Flutter mobile clients.",
      ],
      architectureSummary:
        "Multi-client web (React/Next.js) and mobile (Flutter) frontend architecture consuming shared NestJS REST services.",
      architectureLayers: [
        {
          layer: "Multi-Client UI",
          title: "Web SaaS & Flutter iOS/Android",
          components: ["React / Next.js Web Client", "Flutter iOS & Android App"],
          description: "Delivers cohesive user workflows across desktop and mobile devices.",
        },
        {
          layer: "Service Backend",
          title: "NestJS API Layer",
          components: ["NestJS Controllers", "Auth & Domain Modules"],
          description: "Provides typed REST endpoints powering both web and mobile clients.",
        },
      ],
      technologySelection: [
        {
          technology: "React / Next.js & Flutter",
          reason: "High-velocity web engineering paired with single-codebase native performance on iOS and Android.",
        },
        {
          technology: "NestJS",
          reason: "Structured backend contracts cleanly consumed across TypeScript and Dart clients.",
        },
      ],
      databaseArchitecture:
        "Backed by NestJS relational domain services managing accounts, workspaces, and feature workflows.",
      apiIntegration:
        "Typed client adapters in TypeScript and Dart communicating with NestJS endpoints.",
      securityConsiderations: [
        "Secure token lifecycle management across browser sessions and mobile secure storage.",
      ],
      developmentProcess:
        "Remote agile delivery with PR reviews, shared API specifications, and cross-device testing.",
      keyDecisions: [
        "Aligned client data models closely with NestJS DTOs to minimize serialization edge cases across web and Flutter.",
      ],
      outcomesAndImpact: [
        "Delivered production SaaS web modules and Flutter iOS/Android features across a multi-year international contract.",
      ],
      interfacePreviews: [
        {
          title: "Cross-Platform SaaS & Mobile Delivery",
          badge: "WEB + FLUTTER + NESTJS",
          summary: "Unified feature delivery across web browsers, iOS, and Android.",
          elements: [
            { label: "Web Client", value: "React / Next.js + TypeScript", status: "active" },
            { label: "Mobile Client", value: "Flutter (iOS & Android)", status: "accent" },
            { label: "Backend Integration", value: "NestJS Modular APIs", status: "neutral" },
          ],
        },
      ],
    },
  },
];
