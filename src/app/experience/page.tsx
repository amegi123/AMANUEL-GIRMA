import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  Briefcase,
  CheckCircle2,
  FileText,
  Globe2,
  GraduationCap,
  Languages,
  MapPin,
  Users,
} from "lucide-react";
import { experiences } from "@/data/experience";
import { academicLeadership, education } from "@/data/education";
import { certifications } from "@/data/certifications";
import { profile } from "@/data/profile";
import { constructMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = constructMetadata({
  title: "Professional Experience & Career Timeline",
  description:
    "Career timeline of Amanuel Girma Bekele — Co-Founder & CTO at HALINK Technology PLC, Senior Software Engineer, AI Solutions Designer at AfterQuery, and Engineering Team Lead.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="divide-y divide-border">
      {/* Header */}
      <section className="relative overflow-hidden py-16 md:py-20">
        <div
          aria-hidden="true"
          className="engineering-grid pointer-events-none absolute inset-0 opacity-70"
        />
        <div className="container relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Professional Experience
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Engineering Leadership &amp; Delivery Timeline
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Reverse-chronological record of technical leadership, AI
              solutions engineering, enterprise ERP customization, and remote
              product development across organizations in the United States and
              Ethiopia.
            </p>
          </div>

          <Button asChild variant="outline">
            <Link href="/resume">
              <FileText className="h-4 w-4" />
              <span>Printable Resume</span>
            </Link>
          </Button>
        </div>
      </section>

      {/* Modern Vertical Career Timeline */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="relative space-y-8 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-border md:before:left-8">
            {experiences.map((exp, idx) => (
              <article
                key={exp.id}
                className="relative pl-12 md:pl-20"
              >
                {/* Timeline Node Marker */}
                <div className="absolute left-1.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border border-accent bg-card font-mono text-[10px] text-accent md:left-5 md:h-6 md:w-6">
                  {idx + 1}
                </div>

                <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/25 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/80 pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
                          {exp.role}
                        </h2>
                        {exp.workMode === "Remote" ? (
                          <Badge variant="cyan" className="gap-1">
                            <Globe2 className="h-3 w-3" />
                            <span>Remote</span>
                          </Badge>
                        ) : (
                          <Badge variant="muted">{exp.workMode}</Badge>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="inline-flex items-center gap-1.5 font-medium text-accent">
                          <Briefcase className="h-4 w-4" />
                          {exp.company}
                        </span>
                        <span className="text-border">•</span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 sm:items-end">
                      <span className="rounded-md border border-border bg-background-secondary px-3 py-1 font-mono text-xs font-medium text-foreground">
                        {exp.period}
                      </span>
                      {exp.highlightMetric && (
                        <span className="font-mono text-[11px] text-accent-cyan">
                          {exp.highlightMetric}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {exp.summary}
                  </p>

                  {/* Responsibilities */}
                  <ul className="mt-4 space-y-2.5">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-background px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education, Leadership, Certifications & Languages */}
      <section className="bg-background-secondary/35 py-16 md:py-20">
        <div className="container space-y-12">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Education */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>
              <h2 className="mt-3 text-lg font-semibold text-foreground">
                {education.degree}
              </h2>
              <p className="text-sm text-muted-foreground">
                ({education.field})
              </p>
              <p className="mt-3 text-sm font-medium text-foreground">
                {education.institution}
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                {education.location} · {education.graduation}
              </p>
            </div>

            {/* Academic Leadership */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-cyan">
                <Users className="h-4 w-4" />
                <span>Leadership</span>
              </div>
              <h2 className="mt-3 text-lg font-semibold text-foreground">
                {academicLeadership.role}
              </h2>
              <p className="text-xs text-muted-foreground">
                {academicLeadership.institution}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                {academicLeadership.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Languages className="h-4 w-4" />
                <span>Languages</span>
              </div>
              <div className="mt-4 space-y-3">
                {profile.languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="rounded-lg border border-border bg-background-secondary p-3.5"
                  >
                    <p className="text-sm font-semibold text-foreground">
                      {lang.language}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {lang.proficiency}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
              <Award className="h-4 w-4" />
              <span>Certifications &amp; Training</span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <p className="font-mono text-[11px] text-accent-cyan">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-foreground">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {cert.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
