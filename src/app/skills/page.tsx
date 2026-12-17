import type { Metadata } from "next";
import { skillCategories } from "@/data/skills";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Technical Skills & Engineering Ecosystem",
  description:
    "Categorized software engineering capabilities across Next.js, React, TypeScript, NestJS, Laravel, PostgreSQL, Redis, Docker, AWS, RAG pipelines, and AI agent evaluation.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div>
      <section className="border-b border-border/70 py-16 md:py-20">
        <div className="container max-w-3xl ml-0 space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Capabilities
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Technical Skills
          </h1>
          <p className="text-base text-muted-foreground">
            Core technologies applied across production SaaS platforms,
            enterprise ERP systems, and AI workflows.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container space-y-12">
          {skillCategories.map((group) => (
            <div key={group.id} className="space-y-4">
              <div className="border-b border-border pb-2.5">
                <h2 className="text-xl font-semibold text-foreground">
                  {group.title}
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent/40"
                  >
                    <h3 className="font-mono text-sm font-semibold text-accent">
                      {skill.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {skill.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
