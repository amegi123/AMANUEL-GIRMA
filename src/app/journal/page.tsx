import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { getPublishedArticles } from "@/lib/journal";
import { JournalExplorer } from "@/components/journal/journal-explorer";

export const metadata: Metadata = constructMetadata({
  title: "Engineering Journal",
  description:
    "Technical writing, software architecture notes, SaaS engineering patterns, RAG pipelines, and system design insights by Amanuel Girma Bekele.",
  path: "/journal",
});

export default function JournalPage() {
  const publishedArticles = getPublishedArticles();

  return (
    <div>
      <section className="border-b border-border/70 py-16 md:py-20">
        <div className="container max-w-3xl ml-0 space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Engineering Journal
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Systems &amp; Architecture Notes
          </h1>
          <p className="text-base text-muted-foreground">
            Technical writing on multi-tenant SaaS, RBAC security, payment
            orchestration, RAG pipelines, and enterprise workflows.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <JournalExplorer publishedArticles={publishedArticles} />
        </div>
      </section>
    </div>
  );
}
