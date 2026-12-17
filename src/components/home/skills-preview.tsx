import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { Button } from "@/components/ui/button";

export function SkillsPreview() {
  return (
    <section className="border-b border-border bg-background-secondary/30 py-20 md:py-24">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent-cyan">
              Capabilities & Ecosystem
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Full-Lifecycle Engineering Stack
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Structured across frontend, backend services, relational &amp;
              vector data stores, cloud infrastructure, AI pipelines, and system
              security.
            </p>
          </div>

          <Button asChild variant="outline">
            <Link href="/skills">
              <span>Explore Technical Ecosystem</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group) => (
            <div
              key={group.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-5"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  {group.layerTag}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-foreground">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {group.subtitle}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded border border-border bg-background-secondary px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
