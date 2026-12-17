import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  GraduationCap,
  Languages,
  Users,
} from "lucide-react";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";
import { academicLeadership, education } from "@/data/education";
import { certifications } from "@/data/certifications";
import { constructMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = constructMetadata({
  title: "About — Beyond Writing Code",
  description:
    "Learn about Amanuel Girma Bekele — Full-Stack Software Engineer, Co-Founder & CTO, Technical Lead, and AI Solutions Builder based in Addis Ababa, Ethiopia.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="divide-y divide-border">
      {/* Editorial Intro */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div
          aria-hidden="true"
          className="engineering-grid pointer-events-none absolute inset-0 opacity-70"
        />
        <div className="container relative">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                About · {profile.name}
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {profile.about.title}
              </h1>

              <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {profile.about.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild>
                  <Link href="/projects">
                    <span>Explore Engineering Case Studies</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/resume">View Resume</Link>
                </Button>
              </div>
            </div>

            {/* Identity Summary Card */}
            <aside className="lg:col-span-4">
              <div className="rounded-xl border border-border bg-card p-6 space-y-5">
                <div className="border-b border-border pb-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Engineering Profile
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-foreground">
                    {profile.name}
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {profile.title}
                  </p>
                </div>

                <dl className="space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <dt className="font-mono text-muted-foreground">Base</dt>
                    <dd className="font-medium text-foreground">
                      {profile.location}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-mono text-muted-foreground">
                      Collaboration
                    </dt>
                    <dd className="font-medium text-foreground">
                      Global Remote &amp; On-site
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-mono text-muted-foreground">
                      Degree
                    </dt>
                    <dd className="font-medium text-foreground">
                      {education.degree} ({education.graduation})
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-mono text-muted-foreground">
                      Leadership
                    </dt>
                    <dd className="font-medium text-foreground">
                      5–10 Engineers Led · 80+ Mentored
                    </dd>
                  </div>
                </dl>

                <div className="border-t border-border pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Languages
                  </p>
                  <div className="mt-2.5 space-y-2">
                    {profile.languages.map((item) => (
                      <div
                        key={item.language}
                        className="flex items-center justify-between rounded border border-border/70 bg-background-secondary px-3 py-1.5 text-xs"
                      >
                        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                          <Languages className="h-3.5 w-3.5 text-accent-cyan" />
                          {item.language}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {item.proficiency}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* What I Build & Engineering Philosophy */}
      <section className="py-16 md:py-20">
        <div className="container grid gap-12 lg:grid-cols-2">
          {/* Engineering Philosophy */}
          <div className="space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                01 · Engineering Philosophy
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Principles That Guide My Architecture
              </h2>
            </div>

            <div className="space-y-4">
              {profile.about.philosophy.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* What I Build */}
          <div className="space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">
                02 · Core Domains
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                What I Build
              </h2>
            </div>

            <div className="space-y-4">
              {profile.about.whatIBuild.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How I Work & Technical Interests */}
      <section className="bg-background-secondary/40 py-16 md:py-20">
        <div className="container space-y-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              03 · Execution Methodology
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              How I Work Across the Software Lifecycle
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {profile.about.howIWork.map((phase) => (
                <div
                  key={phase.step}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <span className="font-mono text-xs font-semibold text-accent-cyan">
                    PHASE {phase.step}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-foreground">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership & Technical Interests */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-border bg-card p-6 lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Users className="h-4 w-4" />
                <span>Leadership &amp; Collaboration</span>
              </div>
              <h3 className="mt-2 text-xl font-semibold text-foreground">
                Leading Teams &amp; Cross-Border Delivery
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {profile.about.leadership}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-cyan">
                <Cpu className="h-4 w-4" />
                <span>Technical Interests</span>
              </div>
              <ul className="mt-4 space-y-2.5">
                {profile.about.technicalInterests.map((interest) => (
                  <li
                    key={interest}
                    className="flex items-start gap-2 text-sm text-foreground"
                  >
                    <Compass className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Journey Timeline Snapshot */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                04 · Professional Journey
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Career Milestones Timeline
              </h2>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/experience">
                <span>Detailed Experience View</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 relative border-l border-border pl-6 space-y-6">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative">
                <span className="absolute -left-[1.85rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {exp.role} ·{" "}
                    <span className="text-accent">{exp.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {exp.location}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {exp.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education, Academic Leadership & Certifications */}
      <section className="bg-background-secondary/30 py-16 md:py-20">
        <div className="container space-y-12">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Education */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <GraduationCap className="h-4 w-4" />
                <span>Academic Background</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-foreground">
                {education.degree} ({education.field})
              </h2>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {education.institution} — {education.location}
              </p>
              <Badge variant="muted" className="mt-3">
                {education.graduation}
              </Badge>
            </div>

            {/* University Leadership */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-cyan">
                <BookOpen className="h-4 w-4" />
                <span>Academic &amp; Community Leadership</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-foreground">
                {academicLeadership.role}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {academicLeadership.institution}
              </p>
              <ul className="mt-4 space-y-2">
                {academicLeadership.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
              <Award className="h-4 w-4" />
              <span>Certifications &amp; Specialized Training</span>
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
