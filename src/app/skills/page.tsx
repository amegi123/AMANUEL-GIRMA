import type { Metadata } from "next";
import { skillCategories } from "@/data/skills";
import { constructMetadata } from "@/lib/seo";
import { SkillCategorySection } from "@/components/skills/skill-category";
import { EcosystemVisualization } from "@/components/skills/ecosystem-visualization";

export const metadata: Metadata = constructMetadata({
  title: "Technical Skills & Engineering Ecosystem",
  description:
    "Categorized software engineering capabilities across Next.js, React, TypeScript, NestJS, Laravel, PostgreSQL, Redis, Docker, AWS, RAG pipelines, and AI agent evaluation.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border py-16 md:py-20">
        <div
          aria-hidden="true"
          className="engineering-grid pointer-events-none absolute inset-0 opacity-70"
        />
        <div className="container relative space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Technical Capabilities
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Production Engineering Stack
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Organized by architectural responsibility and linked directly to
              the production SaaS platforms, enterprise ERP systems, and AI
              pipelines where each technology is applied.
            </p>
          </div>

          {/* Quick Jump Anchors */}
          <div className="flex flex-wrap gap-2 pt-2">
            {skillCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="rounded-md border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
              >
                {cat.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background-secondary/30 py-14">
        <div className="container">
          <EcosystemVisualization />
        </div>
      </section>

      <div className="container space-y-16 py-16 md:py-20">
        {skillCategories.map((group) => (
          <SkillCategorySection key={group.id} group={group} />
        ))}
      </div>
    </div>
  );
}
