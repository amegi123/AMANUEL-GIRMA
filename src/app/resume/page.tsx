import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { academicLeadership, education } from "@/data/education";
import { certifications } from "@/data/certifications";
import { constructMetadata } from "@/lib/seo";
import { ResumeActions } from "@/components/resume/resume-actions";

export const metadata: Metadata = constructMetadata({
  title: "Resume / Curriculum Vitae",
  description:
    "Executive Software Engineering Resume of Amanuel Girma Bekele — Full-Stack Software Engineer, Technical Lead, Co-Founder & CTO, and AI Solutions Builder.",
  path: "/resume",
});

function buildMarkdownResume(): string {
  const lines: string[] = [
    `# ${profile.name}`,
    `**${profile.title}**`,
    `${profile.location} | ${profile.email} | ${profile.phone} | ${profile.halinkPortfolioUrl}`,
    "",
    "## Professional Summary",
    profile.hero.description,
    profile.hero.supporting,
    "",
    "## Key Impact Metrics",
    ...profile.stats.map((s) => `- **${s.value}** — ${s.label}`),
    "",
    "## Professional Experience",
    ...experiences.flatMap((exp) => [
      `### ${exp.role} — ${exp.company}`,
      `*${exp.period} | ${exp.location}*`,
      ...exp.responsibilities.map((r) => `- ${r}`),
      "",
    ]),
    "## Selected Software Engineering Projects",
    ...projects.slice(0, 12).map(
      (p) =>
        `- **${p.title}** (${p.category}): ${p.shortDescription}${
          p.liveUrl ? ` — ${p.liveUrl}` : ""
        }`
    ),
    "",
    "## Technical Skills",
    ...skillCategories.map(
      (cat) =>
        `- **${cat.title}:** ${cat.skills.map((s) => s.name).join(", ")}`
    ),
    "",
    "## Education",
    `**${education.degree} (${education.field})** — ${education.institution}, ${education.location} (${education.graduation})`,
    "",
    "## Leadership",
    `**${academicLeadership.role}** — ${academicLeadership.institution}`,
    ...academicLeadership.highlights.map((h) => `- ${h}`),
    "",
    "## Certifications & Training",
    ...certifications.map((c) => `- ${c.title} (${c.issuer})`),
    "",
    "## Languages",
    ...profile.languages.map((l) => `- ${l.language} — ${l.proficiency}`),
  ];

  return lines.join("\n");
}

export default function ResumePage() {
  const markdownResume = buildMarkdownResume();

  return (
    <div className="py-12 md:py-16">
      <div className="container max-w-4xl space-y-6">
        {/* Top Action Toolbar */}
        <div className="no-print flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Curriculum Vitae
            </p>
            <p className="text-xs text-muted-foreground">
              Formatted for screen review and clean A4/Letter PDF export.
            </p>
          </div>
          <React.Suspense fallback={null}>
            <ResumeActions markdownResume={markdownResume} />
          </React.Suspense>
        </div>

        {/* Printable Document Surface */}
        <div className="print-surface space-y-8 rounded-xl border border-border bg-card p-6 sm:p-10">
          {/* Header */}
          <header className="border-b border-border pb-6">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {profile.name}
            </h1>
            <p className="mt-1.5 font-mono text-xs font-medium text-accent sm:text-sm">
              {profile.title}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent-cyan" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-foreground"
              >
                <Mail className="h-3.5 w-3.5 text-accent-cyan" />
                {profile.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-accent-cyan" />
                {profile.phone}
              </span>
              <a
                href={profile.halinkPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-foreground"
              >
                <Globe className="h-3.5 w-3.5 text-accent-cyan" />
                <span>halink.et/portfolio</span>
              </a>
            </div>
          </header>

          {/* Executive Summary & Metrics */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Executive Summary
            </h2>
            <p className="text-sm leading-relaxed text-foreground/90">
              {profile.hero.description} {profile.hero.supporting}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
              {profile.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border border-border bg-background-secondary/60 p-3"
                >
                  <p className="font-mono text-lg font-semibold text-foreground">
                    {s.value}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section className="space-y-5">
            <h2 className="border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Professional Experience
            </h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-foreground">
                        {exp.role}
                      </h3>
                      <p className="text-xs font-medium text-accent">
                        {exp.company} ·{" "}
                        <span className="text-muted-foreground">
                          {exp.location}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-foreground/90 sm:text-sm">
                    {exp.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Engineering Projects */}
          <section className="space-y-4">
            <h2 className="border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Selected Software Engineering Systems
            </h2>
            <div className="grid gap-3.5 sm:grid-cols-2">
              {projects.slice(0, 12).map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-lg border border-border/80 bg-background-secondary/40 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/projects/${proj.slug}`}
                      className="text-sm font-semibold text-foreground hover:text-accent"
                    >
                      {proj.title}
                    </Link>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="no-print inline-flex items-center font-mono text-[10px] text-accent-cyan hover:underline"
                      >
                        Live
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {proj.shortDescription}
                  </p>
                  <p className="mt-2 font-mono text-[10px] text-foreground/80">
                    {proj.technologies.slice(0, 6).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills Matrix */}
          <section className="space-y-3">
            <h2 className="border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Technical Skills
            </h2>
            <div className="space-y-2 text-xs sm:text-sm">
              {skillCategories.map((group) => (
                <div key={group.id} className="grid gap-1 sm:grid-cols-12">
                  <span className="font-semibold text-foreground sm:col-span-4">
                    {group.title}:
                  </span>
                  <span className="text-muted-foreground sm:col-span-8">
                    {group.skills.map((s) => s.name).join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Education, Leadership, Certifications & Languages */}
          <section className="grid gap-6 border-t border-border pt-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Education
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-foreground">
                  {education.degree} ({education.field})
                </p>
                <p className="text-xs text-muted-foreground">
                  {education.institution} — {education.location} (
                  {education.graduation})
                </p>
              </div>

              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Academic Leadership
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-foreground">
                  {academicLeadership.role}
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                  {academicLeadership.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Languages
                </h2>
                <ul className="mt-1.5 space-y-1 text-xs text-foreground">
                  {profile.languages.map((l) => (
                    <li key={l.language}>
                      <strong>{l.language}:</strong>{" "}
                      <span className="text-muted-foreground">
                        {l.proficiency}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Certifications &amp; Training
              </h2>
              <ul className="mt-2 space-y-1.5 text-xs text-foreground/90">
                {certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex items-baseline justify-between gap-2 border-b border-border/50 pb-1"
                  >
                    <span className="font-medium">{cert.title}</span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
