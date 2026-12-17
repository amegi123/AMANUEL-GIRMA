import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homepageFeaturedProjects, projects } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/projects/project-card";

export function FeaturedProjects() {
  const primaryShowcase = homepageFeaturedProjects.filter(
    (p) => p.featuredTier === "primary"
  );
  const secondaryShowcase = homepageFeaturedProjects.filter(
    (p) => p.featuredTier === "secondary"
  );

  return (
    <section className="border-b border-border py-20 md:py-24">
      <div className="container">
        {/* Editorial Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Portfolio & Case Studies
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Selected Engineering Work
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Products, platforms, and enterprise systems I&apos;ve helped design,
              engineer, and deliver.
            </p>
          </div>

          <Button asChild variant="outline">
            <Link href="/projects">
              <span>View All {projects.length} Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Large Asymmetric Featured Projects (01 - 03) */}
        <div className="mt-12 space-y-6">
          {primaryShowcase.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              layout="featured-split"
              reverseSplit={index % 2 === 1}
            />
          ))}
        </div>

        {/* Asymmetric Secondary Grid (04 - 08) */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {secondaryShowcase.map((project) => (
            <ProjectCard key={project.id} project={project} layout="grid" />
          ))}

          {/* Explore Remaining Systems Card */}
          <div className="flex flex-col justify-between rounded-xl border border-dashed border-border bg-background-secondary/50 p-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-wider text-accent-cyan">
                + {projects.length - homepageFeaturedProjects.length} Additional Case Studies
              </span>
              <h3 className="text-xl font-semibold text-foreground">
                Healthcare, ERPNext Procurement, InsurTech & Mobile Systems
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Explore full engineering case studies for DENT, Headless CMS,
                Wedet App, MamaCare, JSI ERPNext Procurement Workflows, Zemen
                Insurance SaaS, and Zagoal.
              </p>
            </div>
            <div className="pt-6">
              <Button asChild variant="default" className="w-full">
                <Link href="/projects">
                  <span>Browse Complete Project Archive</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
