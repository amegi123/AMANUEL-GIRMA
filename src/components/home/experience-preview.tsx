import Link from "next/link";
import { ArrowRight, Briefcase, Globe2, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function ExperiencePreview() {
  return (
    <section className="border-b border-border py-20 md:py-24">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Intro */}
          <div className="space-y-4 lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Career & Leadership
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              International &amp; Enterprise Engineering Experience
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Delivering production SaaS systems, AI agent benchmarks, ERP
              workflows, and technical leadership across organizations in the
              United States and Ethiopia.
            </p>
            <div className="pt-2">
              <Button asChild variant="outline">
                <Link href="/experience">
                  <span>Full Career Timeline</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Condensed Timeline */}
          <div className="space-y-4 lg:col-span-8">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/25 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-foreground sm:text-lg">
                        {exp.role}
                      </h3>
                      {exp.workMode === "Remote" && (
                        <Badge variant="cyan" className="gap-1">
                          <Globe2 className="h-3 w-3" />
                          <span>Remote</span>
                        </Badge>
                      )}
                    </div>
                    <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm font-medium text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 text-foreground">
                        <Briefcase className="h-3.5 w-3.5 text-accent" />
                        {exp.company}
                      </span>
                      <span className="text-border">•</span>
                      <span className="inline-flex items-center gap-1 text-xs">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </span>
                    </p>
                  </div>
                  <span className="rounded border border-border bg-background-secondary px-2.5 py-1 font-mono text-xs text-muted-foreground">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {exp.summary}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
