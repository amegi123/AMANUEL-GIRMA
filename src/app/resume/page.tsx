import * as React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { ResumeActions } from "@/components/resume/resume-actions";

export const metadata: Metadata = constructMetadata({
  title: "Resume / Curriculum Vitae",
  description:
    "Resume of Amanuel Girma Bekele — Full-Stack Developer with 4 years of experience building web, mobile, and enterprise systems.",
  path: "/resume",
});

const technicalSkills = [
  {
    label: "Frontend",
    value:
      "React, Next.js, TypeScript, JavaScript, Tailwind CSS, shadcn/ui, Redux Toolkit, Zustand, Zod",
  },
  {
    label: "Backend",
    value:
      "Node.js, Express.js, NestJS, Laravel, Spring Boot, Django, REST APIs, GraphQL, WebSockets",
  },
  {
    label: "Data & Cloud",
    value:
      "PostgreSQL, MySQL, MongoDB, Redis, Supabase, Prisma, Vector DBs, Docker, Kubernetes, Nginx, GitHub Actions, Jenkins, AWS, Cloudflare, Vercel, Railway, Render, VPS, cPanel",
  },
  {
    label: "AI & Automation",
    value:
      "Python, NumPy, Pandas, MATLAB, RAG pipelines, LLM integration, AI agent evaluation, n8n",
  },
  {
    label: "Architecture & Mobile",
    value:
      "Microservices, System Design, Multi-tenant Auth (Better Auth, JWT), RBAC, API Security, ERPNext/Frappe, Flutter, React Native, Kotlin, Java",
  },
];

const resumeExperiences = [
  {
    role: "IT & Software Development Team Member",
    meta: "Oxelan Consulting PLC · Addis Ababa, Ethiopia",
    period: "Past 1 Year (2025 – 2026)",
    bullets: [
      "Collaborated in the IT and software development team supporting consulting engagements and software delivery.",
    ],
  },
  {
    role: "Software Developer & AI Solutions Designer (Project-Based Contract)",
    meta: "AfterQuery · Remote · San Francisco, US",
    period: "Mar 2026 – Nov 2026",
    bullets: [
      "Designed long-horizon coding tasks and benchmarks to evaluate AI coding agents.",
      "Built a multi-step agent pipeline for technical visual reasoning tasks and reusable skill packages for task creation.",
      "Used Python, NumPy, Pandas, and MATLAB for data analysis, model evaluation, prompts, and AI workflows.",
    ],
  },
  {
    role: "Senior Frontend Developer (Contract)",
    meta: "Zagoal PLC · Remote · Washington, DC, US",
    period: "Jan 2025 – Dec 2026",
    bullets: [
      "Developed SaaS frontend features for a multipurpose platform serving primarily US users.",
      "Contributed to the Zagoal LLC iOS and Android Flutter app, integrating features with the NestJS backend.",
    ],
  },
  {
    role: "Co-Founder & Chief Technology Officer",
    meta: "HaLink Technology PLC · Part-time · Addis Ababa, Ethiopia",
    period: "Mar 2024 – Oct 2026",
    bullets: [
      "Led a team of 5–10 engineers across architecture, development, and deployment; set coding standards and delivery plans.",
      "Shipped 35+ ERP, workflow automation, and client modules used by 500+ users across NGO and private-sector clients.",
    ],
  },
  {
    role: "Senior Software Engineer",
    meta: "Elisoft Solution PLC · Addis Ababa, Ethiopia",
    period: "Feb 2025 – Aug 2026",
    bullets: [
      "Owned half of the five modules in a 5-month ERPNext procurement project for JSI Research and Training Institute, delivering multi-user, threshold-based approval workflows across nine sections.",
      "Built a SaaS platform for Zemen Insurance (Next.js, Laravel) and frontend modules for additional client projects.",
    ],
  },
  {
    role: "Software Engineering Team Lead — Skiwai Platform",
    meta: "Hamer AI Ethiopia PLC · Addis Ababa, Ethiopia",
    period: "Jun 2025 – Jul 2026",
    bullets: [
      "Led engineering of Skiwai (Next.js, NestJS, PostgreSQL) connecting founders, advisors, and investors, integrating Stripe, Chapa, RAG search, and n8n automations.",
    ],
  },
];

const selectedProjectsList = [
  {
    name: "Events in Addis",
    url: "https://eventsinaddis.com",
    urlLabel: "eventsinaddis.com",
    slug: "events-in-addis",
    description:
      "Event ticketing marketplace with online discovery/booking, QR digital tickets, invitations, SMS notifications, organizer management, and gate scanning/ticket validation.",
  },
  {
    name: "Skiwai",
    url: "https://skiwai.com",
    urlLabel: "skiwai.com",
    stack: "[Next.js, NestJS, PostgreSQL, Stripe, Chapa, RAG, n8n, AWS, Cloudflare]",
    slug: "skiwai",
    description:
      "AngelList-style platform for startup founders, advisors, and investors.",
  },
  {
    name: "INSIGHT — MSME Assessment Platform",
    slug: "insight",
    description:
      "Business assessment, advisor management, monitoring, and analytics for MSMEs.",
  },
  {
    name: "Mary Joy Ethiopia — Donation Management System",
    slug: "mary-joy-ethiopia",
    description:
      "Internal system for donation tracking, donor management, and operations.",
  },
  {
    name: "AAHRAMS",
    url: "https://aahrams.onrender.com",
    urlLabel: "aahrams.onrender.com",
    stack: "[React, Node.js, Docker, Zod]",
    slug: "addis-ababa-house-rental-agreement-system",
    description:
      "Sub-city rental agreement digitization with automated PDF generation, tenant audits, and payment tracking; presented to city officials.",
  },
  {
    name: "House Rental Management System",
    url: "https://act.com.et",
    urlLabel: "act.com.et",
    stack: "[React, Next.js, shadcn/ui, Zod, Zustand]",
    slug: "house-rental-management-system",
    description:
      "Property, tenant, and payment management for Amhara Housing Corporation and Hibret Bank.",
  },
  {
    name: "Fuel Finder App",
    url: "https://fuel-finder-frontend.onrender.com",
    urlLabel: "fuel-finder-frontend.onrender.com",
    stack: "[React, Node.js, Express, Redis, Flutter]",
    slug: "fuel-finder-app",
    description:
      "Real-time fuel discovery web/mobile app; 2nd place, Safaricom Talent Cloud hackathon.",
  },
  {
    name: "DENT — Dental Clinic Management System",
    slug: "dent",
    description:
      "Multi-branch dental clinic appointments and financial operations.",
  },
  {
    name: "Headless CMS Platform",
    url: "https://cmc-project-cx9u.vercel.app",
    urlLabel: "cmc-project-cx9u.vercel.app",
    stack: "[React, TypeScript, Next.js]",
    slug: "headless-cms",
    description: "Role-based access and editorial publishing workflows.",
  },
  {
    name: "MamaCare App",
    stack: "[Flutter, Android]",
    slug: "mamacare",
    description:
      "Maternal and early-childhood support app (pregnancy to age 2–3) with nutrition guidance and calendars; recognized by NGO and government stakeholders.",
  },
];

export default function ResumePage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container max-w-4xl space-y-6">
        {/* Top Action Bar */}
        <div className="no-print flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Curriculum Vitae
            </p>
            <p className="text-xs text-muted-foreground">
              Download the official PDF resume or print directly.
            </p>
          </div>
          <React.Suspense fallback={null}>
            <ResumeActions />
          </React.Suspense>
        </div>

        {/* Resume Document Surface */}
        <div className="print-surface space-y-7 rounded-2xl border border-border bg-card p-6 sm:p-10">
          {/* Header */}
          <header className="flex flex-col-reverse justify-between gap-6 border-b border-border pb-6 sm:flex-row sm:items-start">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Amanuel Girma Bekele
              </h1>
              <p className="text-base font-semibold text-accent">
                Full-Stack Developer
              </p>
              <div className="space-y-1 pt-1 text-xs text-muted-foreground sm:text-sm">
                <p>
                  Addis Ababa, Ethiopia ·{" "}
                  <a
                    href="tel:0939039519"
                    className="hover:text-foreground"
                  >
                    0939039519
                  </a>{" "}
                  ·{" "}
                  <a
                    href="mailto:amanuelgirmabekele1@gmail.com"
                    className="hover:text-foreground"
                  >
                    amanuelgirmabekele1@gmail.com
                  </a>
                </p>
                <p>
                  GitHub:{" "}
                  <a
                    href="https://github.com/amegi123"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    github.com/amegi123
                  </a>{" "}
                  · Portfolio:{" "}
                  <a
                    href="https://amanuel-girma-7m7p-rho.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    amanuel-girma-7m7p-rho.vercel.app
                  </a>
                </p>
              </div>
            </div>

            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-accent/40 sm:h-28 sm:w-24">
              <Image
                src="/images/amanuel-girma.jpg"
                alt="Amanuel Girma Bekele"
                fill
                sizes="112px"
                className="object-cover object-top"
              />
            </div>
          </header>

          {/* Summary */}
          <p className="text-sm leading-relaxed text-foreground/90">
            Full-stack software engineer with 4 years of experience building web,
            mobile, and enterprise systems for Ethiopian, US, and global clients.
            Proven in leading engineering teams, delivering ERPNext/Frappe
            workflows, multi-tenant SaaS platforms, Stripe/Chapa payment
            integrations, and AI evaluation and RAG pipelines.
          </p>

          {/* Technical Skills */}
          <section className="space-y-3">
            <h2 className="border-b border-border pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Technical Skills
            </h2>
            <div className="space-y-1.5 text-xs leading-relaxed sm:text-sm">
              {technicalSkills.map((item) => (
                <p key={item.label} className="text-muted-foreground">
                  <strong className="font-semibold text-foreground">
                    {item.label}:
                  </strong>{" "}
                  {item.value}
                </p>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="space-y-4">
            <h2 className="border-b border-border pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Experience
            </h2>
            <div className="space-y-4">
              {resumeExperiences.map((exp) => (
                <div key={exp.role} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-foreground sm:text-base">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs italic text-accent">{exp.meta}</p>
                  <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section className="space-y-3">
            <h2 className="border-b border-border pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Selected Projects
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {selectedProjectsList.map((proj) => (
                <li key={proj.name}>
                  <Link
                    href={`/projects/${proj.slug}`}
                    className="font-semibold text-foreground hover:text-accent"
                  >
                    {proj.name}
                  </Link>
                  {proj.url && proj.urlLabel && (
                    <>
                      {" "}
                      (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline"
                      >
                        {proj.urlLabel}
                      </a>
                      )
                    </>
                  )}
                  {proj.stack && (
                    <span className="italic text-foreground/80">
                      {" "}
                      {proj.stack}
                    </span>
                  )}
                  : {proj.description}
                </li>
              ))}
            </ul>
          </section>

          {/* Additional Portfolio & Client Work */}
          <section className="space-y-2.5">
            <h2 className="border-b border-border pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Additional Portfolio &amp; Client Work
            </h2>
            <div className="space-y-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              <p>
                <strong className="font-semibold text-foreground">
                  Portfolio
                </strong>{" "}
                (
                <a
                  href="https://amanuel-girma-7m7p-rho.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  amanuel-girma-7m7p-rho.vercel.app
                </a>
                ): Hotel Management System (booking, rooms, payments) ·
                Enterprise Assessment &amp; Monitoring (offline-first MSME/EGI
                scoring) · Real Estate CRM &amp; ERP Platform · Barber Shop SaaS
                · Gym Management System · Landing Page &amp; CRM · Mercy
                Humanitarian Organization Website · Education &amp; Vocational
                Training Website · Development Organization Website.
              </p>
              <p>
                <strong className="font-semibold text-foreground">
                  Client Websites:
                </strong>{" "}
                <a
                  href="https://halink.et"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  halink.et
                </a>{" "}
                (Next.js) ·{" "}
                <a
                  href="https://yabchemicals.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  yabchemicals.com
                </a>{" "}
                (React, Next.js, Tailwind) ·{" "}
                <a
                  href="https://elisoftsolution.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  elisoftsolution.com
                </a>{" "}
                (Laravel, MySQL) ·{" "}
                <a
                  href="https://zagoal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  zagoal.com
                </a>{" "}
                (SaaS frontend contributions).
              </p>
            </div>
          </section>

          {/* Education, Certificates & Leadership */}
          <section className="space-y-3">
            <h2 className="border-b border-border pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Education, Certificates &amp; Leadership
            </h2>
            <div className="space-y-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <strong className="font-semibold text-foreground">
                    Information and Technology (IT)
                  </strong>
                  <span className="font-mono text-xs">Class of 2025</span>
                </div>
                <p className="italic">
                  Admas University College · Addis Ababa, Ethiopia
                </p>
              </div>

              <div>
                <strong className="font-semibold text-foreground">
                  Information and Technology (IT)
                </strong>
                <p className="italic">
                  Admas University · Addis Ababa, Ethiopia
                </p>
              </div>

              <p>
                <strong className="font-semibold text-foreground">
                  Certificates &amp; Awards:
                </strong>{" "}
                Mary Joy Ethiopia Award and Certificate · Chimp Event and
                Promotion Certificate
              </p>

              <p>
                <strong className="font-semibold text-foreground">
                  Leadership:
                </strong>{" "}
                ICT Club Advisor &amp; Parliament ICT Representative
              </p>

              <p>
                <strong className="font-semibold text-foreground">
                  Languages:
                </strong>{" "}
                Amharic (Native) · English (Professional working proficiency,
                B2/C1)
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
