import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Database,
  GitMerge,
  Lock,
  Network,
  Target,
  UserCheck,
  Users,
  Wrench,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { constructMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { ProjectGallery } from "@/components/projects/project-gallery";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return constructMetadata({ title: "Project Not Found", path: "/projects" });
  }

  return constructMetadata({
    title: `${project.title} — Engineering Case Study`,
    description: project.shortDescription,
    path: `/projects/${project.slug}`,
    keywords: [project.title, project.category, ...project.technologies],
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const { caseStudy } = project;

  return (
    <article className="divide-y divide-border">
      {/* Header & 1. Overview + 16. Live Link */}
      <section className="relative overflow-hidden py-14 md:py-20">
        <div
          aria-hidden="true"
          className="engineering-grid pointer-events-none absolute inset-0 opacity-65"
        />
        <div className="container relative space-y-8">
          <div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to All Projects</span>
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-accent">
                  CASE STUDY #{project.number}
                </span>
                <Badge variant="muted">{project.category}</Badge>
                {project.recognition && (
                  <Badge variant="cyan" className="gap-1">
                    <Award className="h-3 w-3" />
                    <span>{project.recognition}</span>
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {project.title}
              </h1>

              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {caseStudy.overview}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                {project.liveUrl && (
                  <Button asChild size="lg">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Visit Live Platform</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                )}
                {project.halinkPortfolioLink && (
                  <Button asChild size="lg" variant="outline">
                    <a
                      href={project.halinkPortfolioLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>View on HALINK Portfolio</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                )}
                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">Discuss a Similar System</Link>
                </Button>
              </div>
            </div>

            {/* Metadata Spec Sidebar (4. My Role & 5. Team) */}
            <aside className="lg:col-span-4">
              <div className="rounded-xl border border-border bg-card p-6 space-y-5">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                    <UserCheck className="h-3.5 w-3.5" />
                    <span>My Role</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {project.role}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {caseStudy.myRole}
                  </p>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent-cyan">
                    <Users className="h-3.5 w-3.5" />
                    <span>Team &amp; Collaboration</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {caseStudy.teamCollaboration}
                  </p>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Technology Stack
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-background-secondary px-2 py-0.5 font-mono text-[11px] text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Business Problem, 3. Objectives & 6. Technical Challenges */}
      <section className="py-16">
        <div className="container space-y-10">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Business Problem */}
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                01 · Business &amp; Operational Problem
              </p>
              <h2 className="mt-2 text-xl font-semibold text-foreground">
                Why This System Needed to Exist
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {caseStudy.businessProblem}
              </p>
            </div>

            {/* Project Objectives */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-cyan">
                <Target className="h-4 w-4" />
                <span>02 · Engineering Objectives</span>
              </div>
              <h2 className="mt-2 text-xl font-semibold text-foreground">
                Target Outcomes &amp; Capabilities
              </h2>
              <ul className="mt-3 space-y-2.5">
                {caseStudy.objectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technical Challenges & Delivered Features */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-border bg-card p-6 lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Wrench className="h-4 w-4" />
                <span>03 · Core Technical Challenges</span>
              </div>
              <ul className="mt-4 space-y-3">
                {caseStudy.technicalChallenges.map((challenge, i) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-3 rounded-lg border border-border/70 bg-background-secondary/60 p-3.5 text-sm text-muted-foreground"
                  >
                    <span className="font-mono text-xs font-semibold text-accent">
                      C0{i + 1}
                    </span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-accent-cyan">
                Key Product Capabilities
              </p>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 text-sm text-foreground"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. System Architecture & 8. Technology Selection */}
      <section className="bg-background-secondary/35 py-16">
        <div className="container space-y-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              04 · System Architecture
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Architectural Topology &amp; Technology Rationale
            </h2>
          </div>

          <ArchitectureDiagram
            projectTitle={project.title}
            summary={caseStudy.architectureSummary}
            layers={caseStudy.architectureLayers}
          />

          {/* Technology Selection Rationale */}
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Technology Selection Matrix
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {caseStudy.technologySelection.map((item) => (
                <div
                  key={item.technology}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <p className="font-mono text-xs font-semibold text-accent-cyan">
                    {item.technology}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Database, 10. API Integration, 11. Security, 12. Process & 13. Key Decisions */}
      <section className="py-16">
        <div className="container space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Database className="h-4 w-4" />
                <span>05 · Database Architecture</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {caseStudy.databaseArchitecture}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-cyan">
                <Network className="h-4 w-4" />
                <span>06 · API &amp; Service Integration</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {caseStudy.apiIntegration}
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Security */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Lock className="h-4 w-4" />
                <span>07 · Security Posture</span>
              </div>
              <ul className="mt-3 space-y-2.5">
                {caseStudy.securityConsiderations.map((sec) => (
                  <li
                    key={sec}
                    className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{sec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Engineering Decisions */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-cyan">
                <GitMerge className="h-4 w-4" />
                <span>08 · Key Engineering Decisions</span>
              </div>
              <ul className="mt-3 space-y-2.5">
                {caseStudy.keyDecisions.map((decision) => (
                  <li
                    key={decision}
                    className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Development Process */}
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                09 · Delivery Process
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {caseStudy.developmentProcess}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 15. System Interface Modules & 14. Outcomes & Impact */}
      <section className="bg-background-secondary/35 py-16">
        <div className="container space-y-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">
              10 · System Interface &amp; Workflow Modules
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
              Operational Views &amp; Subsystem Breakdown
            </h2>
            <div className="mt-6">
              <ProjectGallery
                panels={caseStudy.interfacePreviews}
                liveUrl={project.liveUrl}
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              11 · Outcomes &amp; Impact
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">
              Delivered Engineering Results
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {caseStudy.outcomesAndImpact.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 rounded-lg border border-border/70 bg-background-secondary/60 p-4 text-sm text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Previous / Next Case Study Navigation */}
      <section className="py-12">
        <div className="container flex flex-col justify-between gap-4 sm:flex-row">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-1 flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/30"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Case Study
              </span>
              <span className="mt-1.5 text-base font-semibold text-foreground group-hover:text-accent">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div className="hidden flex-1 sm:block" />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-1 flex-col items-end rounded-xl border border-border bg-card p-5 text-right transition-colors hover:border-foreground/30"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                Next Case Study
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1.5 text-base font-semibold text-foreground group-hover:text-accent">
                {nextProject.title}
              </span>
            </Link>
          )}
        </div>
      </section>
    </article>
  );
}
