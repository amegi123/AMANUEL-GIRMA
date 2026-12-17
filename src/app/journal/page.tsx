import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import { getPublishedArticles } from "@/lib/journal";
import { JournalExplorer } from "@/components/journal/journal-explorer";
import { CodeBlock } from "@/components/ui/code-block";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = constructMetadata({
  title: "Engineering Journal",
  description:
    "Technical writing, software architecture notes, SaaS engineering patterns, RAG pipelines, and system design insights by Amanuel Girma Bekele.",
  path: "/journal",
});

const MDX_PIPELINE_SAMPLE = `---
title: "Integrating Chapa and Stripe into Modern Applications"
excerpt: "Designing a provider-agnostic payment ledger with idempotent webhooks."
date: "2027-01-15"
category: "Laravel & NestJS"
tags: ["NestJS", "Stripe", "Chapa", "Payments"]
status: "published"
---`;

export default function JournalPage() {
  const publishedArticles = getPublishedArticles();

  return (
    <div className="divide-y divide-border">
      <section className="relative overflow-hidden py-16 md:py-20">
        <div
          aria-hidden="true"
          className="engineering-grid pointer-events-none absolute inset-0 opacity-70"
        />
        <div className="container relative grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Engineering Journal · MDX Publishing Engine
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Systems, Architecture &amp; Applied AI Notes
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Long-form technical writing focused on multi-tenant SaaS
              architecture, RBAC security, Stripe &amp; Chapa payment
              orchestration, RAG pipelines, and enterprise approval engines.
            </p>
            <div className="pt-2">
              <Button asChild variant="outline" size="sm">
                <Link href="/projects">
                  <span>Inspect Production Case Studies Meanwhile</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <CodeBlock
              filename="src/content/journal/_template.mdx"
              language="yaml"
              code={MDX_PIPELINE_SAMPLE}
              className="my-0"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container">
          <JournalExplorer publishedArticles={publishedArticles} />
        </div>
      </section>
    </div>
  );
}
