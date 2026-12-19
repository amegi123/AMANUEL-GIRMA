import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function SkillsPreview() {
  return (
    <section className="border-b border-border/70 bg-background-secondary/30 py-20">
      <div className="container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Capabilities
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Core Technologies
              </h2>
            </div>

            <Button asChild variant="ghost" size="sm">
              <Link href="/skills">
                <span>All Skills</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skillCategories.slice(0, 4).map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-border bg-card p-5"
              >
                <h3 className="text-sm font-semibold text-foreground">
                  {group.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.skills.slice(0, 6).map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded border border-border bg-background-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
