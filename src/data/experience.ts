export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  workMode: "Remote" | "On-site / Hybrid";
  summary: string;
  responsibilities: string[];
  technologies: string[];
  highlightMetric?: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: "zagoal",
    company: "Zagoal PLC",
    role: "Senior Frontend Developer — Contract",
    period: "January 2025 – December 2026",
    location: "Remote — Washington, DC, USA",
    workMode: "Remote",
    summary:
      "Engineered web SaaS interfaces and cross-platform mobile features for an international product team based in Washington, DC.",
    responsibilities: [
      "Developed SaaS frontend features with modular component architecture and predictable state management.",
      "Contributed to Flutter iOS and Android applications for cross-platform mobile parity.",
      "Integrated frontend functionality with NestJS backend services and typed API contracts.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Flutter", "NestJS", "REST APIs"],
  },
  {
    id: "oxelan",
    company: "Oxelan Consulting PLC",
    role: "IT & Software Development Team Member",
    period: "2025 – 2026",
    location: "Addis Ababa, Ethiopia",
    workMode: "On-site / Hybrid",
    summary:
      "Supporting consulting engagements and software engineering projects as part of the IT and software development team.",
    responsibilities: [
      "Supported client consulting engagements across software architecture, implementation, and technical advisory.",
      "Collaborated within the IT and software development team to deliver reliable organizational software solutions.",
      "Aligned technical execution with institutional requirements and operational workflows.",
    ],
    technologies: ["Full-Stack Engineering", "System Integration", "Enterprise Software", "IT Consulting"],
  },
  {
    id: "afterquery",
    company: "AfterQuery",
    role: "Software Developer & AI Solutions Designer",
    period: "March 2026 – November 2026",
    location: "Remote — San Francisco, USA",
    workMode: "Remote",
    summary:
      "Designed long-horizon software engineering benchmarks, multi-step AI agent pipelines, and quantitative evaluation suites.",
    responsibilities: [
      "Designed long-horizon coding tasks and benchmarks for AI coding agent evaluation.",
      "Built multi-step agent pipelines and deterministic verification workflows.",
      "Developed reusable skill packages for autonomous software engineering agents.",
      "Used Python, NumPy, Pandas, and MATLAB for data analysis and evaluation.",
      "Authored prompts and structured AI workflows.",
    ],
    technologies: ["Python", "NumPy", "Pandas", "MATLAB", "AI Agent Evaluation", "LLM Workflows"],
    highlightMetric: "AI Agent Evaluation & Pipelines",
  },
  {
    id: "halink",
    company: "HALINK Technology PLC",
    role: "Co-Founder & Chief Technology Officer",
    period: "March 2024 – October 2026",
    location: "Addis Ababa, Ethiopia",
    workMode: "On-site / Hybrid",
    summary:
      "Co-founded HALINK Technology PLC and directed technical architecture, engineering standards, and multi-team delivery across enterprise, ERP, and SaaS platforms.",
    responsibilities: [
      "Co-founded the technology company and established its technical vision and product delivery architecture.",
      "Led engineering teams of 5–10 engineers across full-stack, mobile, and enterprise engagements.",
      "Shipped 35+ software modules spanning ERP, CRM, ticketing, healthcare, and organizational management.",
      "Built ERP, business management, and workflow automation solutions tailored to institutional operations.",
      "Supported production systems actively used by 500+ users.",
      "Defined engineering standards, code review practices, and delivery processes.",
    ],
    technologies: [
      "Next.js",
      "NestJS",
      "Laravel",
      "PostgreSQL",
      "Docker",
      "System Architecture",
      "Technical Leadership",
    ],
    highlightMetric: "35+ Modules · 500+ Users · 5–10 Engineers Led",
  },
  {
    id: "elisoft",
    company: "Elisoft Solution PLC",
    role: "Senior Software Engineer",
    period: "February 2025 – August 2026",
    location: "Addis Ababa, Ethiopia",
    workMode: "On-site / Hybrid",
    summary:
      "Architected complex enterprise procurement approval engines and insurance SaaS modules for major institutional clients.",
    responsibilities: [
      "Developed ERPNext procurement workflows for JSI Research and Training Institute.",
      "Owned approximately half of five modules in a five-month enterprise delivery project.",
      "Built threshold-based multi-user approval workflows across nine procurement sections.",
      "Developed Zemen Insurance SaaS using Next.js and Laravel.",
      "Delivered additional frontend engineering modules with high reliability.",
    ],
    technologies: ["ERPNext", "Frappe", "Python", "Next.js", "Laravel", "TypeScript", "RBAC"],
    highlightMetric: "9 Procurement Sections · Multi-User Threshold Approvals",
  },
  {
    id: "hamer-ai",
    company: "Hamer AI Ethiopia PLC",
    role: "Software Engineering Team Lead — Skiwai Platform",
    period: "June 2025 – July 2026",
    location: "Addis Ababa, Ethiopia",
    workMode: "On-site / Hybrid",
    summary:
      "Led full-stack engineering, AI retrieval pipelines, and dual-gateway payment integrations for the Skiwai startup ecosystem platform.",
    responsibilities: [
      "Led engineering of Skiwai, connecting startup founders with advisors and investors.",
      "Worked across the core stack with Next.js, NestJS, and PostgreSQL.",
      "Integrated international and local payment gateways using Stripe and Chapa.",
      "Implemented RAG-based semantic search and intelligent information retrieval.",
      "Coordinated engineering delivery and n8n workflow automation.",
    ],
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Stripe", "Chapa", "RAG", "n8n", "AWS", "Cloudflare"],
    highlightMetric: "Engineering Team Lead · RAG + Dual Payment Architecture",
  },
];
