"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Database,
  Globe,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ArchNode {
  id: string;
  code: string;
  stage: string;
  title: string;
  tech: string[];
  snippetTitle: string;
  snippet: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ARCH_NODES: ArchNode[] = [
  {
    id: "client",
    code: "01",
    stage: "CLIENT & PRESENTATION",
    title: "Web & Cross-Platform UI",
    tech: ["Next.js", "React", "TypeScript", "Flutter"],
    snippetTitle: "app/projects/[slug]/page.tsx",
    snippet: `const caseStudy = await resolveSystemSpec(slug);
return <ArchitectureView spec={caseStudy} ssr />;`,
    icon: Globe,
  },
  {
    id: "gateway",
    code: "02",
    stage: "AUTH & VALIDATION GATEWAY",
    title: "Identity, Schemas & RBAC",
    tech: ["Better Auth", "Zod", "JWT", "Didit KYC"],
    snippetTitle: "security/threshold-guard.ts",
    snippet: `const payload = LeaseContractSchema.parse(req.body);
await assertRoleQuorum(actor, "PROCUREMENT_TIER_3");`,
    icon: ShieldCheck,
  },
  {
    id: "services",
    code: "03",
    stage: "DOMAIN & AI ORCHESTRATION",
    title: "Backend, RAG & Payments",
    tech: ["NestJS", "Laravel", "RAG", "Stripe · Chapa", "n8n"],
    snippetTitle: "services/rag-payment.service.ts",
    snippet: `const matches = await ragIndex.retrieveScoped(query, tenantId);
await billingAdapter.settle({ provider, idempotencyKey });`,
    icon: Cpu,
  },
  {
    id: "data",
    code: "04",
    stage: "DATA & CLOUD INFRASTRUCTURE",
    title: "Persistence, Cache & Edge",
    tech: ["PostgreSQL", "Redis", "Docker", "AWS · Cloudflare"],
    snippetTitle: "infra/ledger-transaction.sql",
    snippet: `SELECT * FROM issued_tickets WHERE token_hash = $1
FOR UPDATE NOWAIT; -- atomic single-scan gate lock`,
    icon: Database,
  },
];

export function EngineeringVisual() {
  const [activeId, setActiveId] = React.useState<string>("services");
  const activeNode =
    ARCH_NODES.find((node) => node.id === activeId) || ARCH_NODES[2];

  return (
    <div
      className="relative rounded-xl border border-border bg-card/95 p-4 shadow-sm sm:p-6"
      aria-label="Interactive software system architecture diagram"
    >
      {/* Top window bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
          </div>
          <span className="font-mono text-[11px] tracking-wider text-muted-foreground">
            AG // PRODUCTION SYSTEM TOPOLOGY
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded border border-border bg-background-secondary px-2 py-0.5 font-mono text-[10px] text-accent-cyan">
          <Workflow className="h-3 w-3" />
          INTERACTIVE NODES
        </span>
      </div>

      {/* Connected Architecture Flow */}
      <div className="relative mt-4 space-y-2.5">
        {/* Vertical data spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-[1.35rem] top-6 w-px bg-border"
        >
          <motion.div
            className="h-8 w-px bg-gradient-to-b from-transparent via-accent to-accent-cyan"
            animate={{ y: [0, 210, 0] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {ARCH_NODES.map((node) => {
          const Icon = node.icon;
          const isSelected = node.id === activeId;

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              onMouseEnter={() => setActiveId(node.id)}
              aria-pressed={isSelected}
              className={cn(
                "group relative flex w-full items-start gap-3.5 rounded-lg border p-3 text-left transition-all duration-150",
                isSelected
                  ? "border-accent/50 bg-background-secondary/95"
                  : "border-border/70 bg-background/40 hover:border-border hover:bg-background-secondary/50"
              )}
            >
              <div
                className={cn(
                  "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border font-mono text-xs transition-colors",
                  isSelected
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-border bg-card text-muted-foreground group-hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                    {node.code} · {node.stage}
                  </span>
                  {isSelected && (
                    <span className="font-mono text-[10px] text-accent-cyan">
                      ACTIVE LAYER
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm font-medium text-foreground">
                  {node.title}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {node.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border/80 bg-card px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Floating Live Code Inspection Panel */}
      <div className="mt-4 overflow-hidden rounded-lg border border-border bg-[#0C0C10] text-zinc-200">
        <div className="flex items-center justify-between border-b border-zinc-800/90 bg-[#121218] px-3 py-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
            <Layers className="h-3 w-3 text-accent" />
            {activeNode.snippetTitle}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            TypeScript / SQL
          </span>
        </div>
        <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-zinc-300">
          <code>{activeNode.snippet}</code>
        </pre>
      </div>
    </div>
  );
}
