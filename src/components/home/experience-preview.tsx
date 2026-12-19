import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { experiences } from "@/data/experience";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function ExperiencePreview() {
  return (
    <section className="border-b border-border/70 py-20">
      <div className="container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Experience
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Career Timeline
              </h2>
            </div>

            <Button asChild variant="ghost" size="sm">
              <Link href="/experience">
                <span>Full Timeline</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent/40"
              >
                <span className="font-mono text-[11px] text-accent">
                  {exp.period}
                </span>
                <h3 className="mt-1.5 text-base font-semibold text-foreground">
                  {exp.role}
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {exp.company} · {exp.location}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
