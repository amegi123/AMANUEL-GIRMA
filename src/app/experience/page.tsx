import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
import { experiences } from "@/data/experience";
import { constructMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = constructMetadata({
  title: "Professional Experience & Career Timeline",
  description:
    "Career timeline of Amanuel Girma Bekele — Co-Founder & CTO at HALINK Technology PLC, Senior Software Engineer, AI Solutions Designer at AfterQuery, and Engineering Team Lead.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div>
      <section className="border-b border-border/70 py-16 md:py-20">
        <div className="container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Experience
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Career Timeline
            </h1>
            <p className="text-base text-muted-foreground">
              Technical leadership, AI solutions engineering, enterprise ERP,
              and remote product delivery across the US and Ethiopia.
            </p>
          </div>

          <Button asChild variant="outline" size="sm">
            <Link href="/resume">
              <FileText className="h-4 w-4" />
              <span>Resume</span>
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container max-w-4xl">
          <div className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="relative rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/40"
              >
                <span className="absolute -left-[1.85rem] top-7 h-2.5 w-2.5 rounded-full bg-accent sm:-left-[2.35rem]" />

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground sm:text-xl">
                      {exp.role}
                    </h2>
                    <p className="text-sm text-accent">
                      {exp.company}{" "}
                      <span className="text-muted-foreground">
                        · {exp.location}
                      </span>
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {exp.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-background-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
