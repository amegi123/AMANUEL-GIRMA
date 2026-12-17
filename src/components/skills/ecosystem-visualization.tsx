"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface EcosystemStage {
  id: string;
  title: string;
  summary: string;
  nodes: string[];
  connectionNote: string;
}

const ECOSYSTEM_STAGES: EcosystemStage[] = [
  {
    id: "clients",
    title: "1. Web & Mobile Clients",
    summary:
      "Server-rendered Next.js web applications, interactive React dashboards, and cross-platform Flutter iOS/Android interfaces.",
    nodes: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Flutter"],
    connectionNote:
      "Dispatches Zod-validated requests with Better Auth / JWT credentials over HTTPS & WebSockets.",
  },
  {
    id: "security-gateway",
    title: "2. Security, Auth & Validation",
    summary:
      "Multi-tenant isolation, role-based access control, threshold approval guards, and runtime payload validation.",
    nodes: ["Better Auth", "JWT", "RBAC", "Zod", "Didit KYC", "Cloudflare WAF"],
    connectionNote:
      "Forwards verified, tenant-scoped commands into modular backend domain services.",
  },
  {
    id: "backend-ai",
    title: "3. Backend Domain & AI Services",
    summary:
      "Transactional business logic, ERPNext workflows, RAG semantic search, dual payment adapters, and n8n automation.",
    nodes: ["NestJS", "Laravel", "Node.js", "Django", "ERPNext", "RAG Pipelines", "n8n"],
    connectionNote:
      "Executes ACID transactions, vector similarity queries, and idempotent webhook processing.",
  },
  {
    id: "persistence",
    title: "4. Persistence, Cache & Vector Stores",
    summary:
      "Normalized relational schemas, sub-millisecond Redis hot caches, and vector embeddings for grounded AI retrieval.",
    nodes: ["PostgreSQL", "MySQL", "Redis", "Supabase", "Prisma", "Vector Databases"],
    connectionNote:
      "Containerized, backed up, and deployed continuously across cloud environments.",
  },
  {
    id: "cloud-devops",
    title: "5. Cloud Infrastructure & CI/CD",
    summary:
      "Reproducible Docker builds, automated GitHub Actions/Jenkins pipelines, Nginx reverse proxies, and edge hosting.",
    nodes: ["Docker", "GitHub Actions", "AWS", "Cloudflare", "Vercel", "Nginx"],
    connectionNote:
      "Completes the production feedback loop with zero-downtime deployments and edge delivery.",
  },
];

export function EcosystemVisualization() {
  const [activeStage, setActiveStage] = React.useState<string>("backend-ai");
  const selected =
    ECOSYSTEM_STAGES.find((s) => s.id === activeStage) || ECOSYSTEM_STAGES[2];

  return (
    <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Interactive Application Architecture Map
          </p>
          <h2 className="mt-1 text-xl font-semibold text-foreground sm:text-2xl">
            How the Technology Ecosystem Connects in Production
          </h2>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          Click any architectural tier
        </span>
      </div>

      {/* Horizontal / Responsive Pipeline Selector */}
      <div className="mt-6 grid gap-3 lg:grid-cols-5">
        {ECOSYSTEM_STAGES.map((stage, index) => {
          const isActive = stage.id === activeStage;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStage(stage.id)}
              aria-pressed={isActive}
              className={cn(
                "flex flex-col justify-between rounded-lg border p-4 text-left transition-all",
                isActive
                  ? "border-accent bg-background-secondary"
                  : "border-border bg-background/50 hover:border-foreground/30"
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-accent-cyan">
                    TIER 0{index + 1}
                  </span>
                  {index < ECOSYSTEM_STAGES.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-muted-foreground lg:block" />
                  )}
                </div>
                <p className="mt-1.5 text-xs font-semibold text-foreground sm:text-sm">
                  {stage.title.replace(/^\d+\.\s*/, "")}
                </p>
              </div>
              <p className="mt-3 font-mono text-[10px] text-muted-foreground">
                {stage.nodes.slice(0, 3).join(" · ")}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Tier Details */}
      <div className="mt-5 rounded-lg border border-border bg-background-secondary/80 p-5">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-2 lg:col-span-7">
            <h3 className="text-base font-semibold text-foreground">
              {selected.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {selected.summary}
            </p>
            <p className="pt-1 font-mono text-xs text-accent-cyan">
              Data Flow → {selected.connectionNote}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
            {selected.nodes.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-card px-3 py-1.5 font-mono text-xs font-medium text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
