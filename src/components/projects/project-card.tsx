import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, UserCheck } from "lucide-react";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectVisualPreview } from "@/components/projects/project-visual-preview";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  layout?: "featured-split" | "grid";
  reverseSplit?: boolean;
}

export function ProjectCard({
  project,
  layout = "grid",
  reverseSplit = false,
}: ProjectCardProps) {
  if (layout === "featured-split") {
    return (
      <article className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/25 sm:p-7 lg:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Content Column */}
          <div
            className={cn(
              "space-y-5 lg:col-span-7",
              reverseSplit && "lg:order-2"
            )}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-accent">
                {project.number}
              </span>
              <span className="text-border">/</span>
              <Badge variant="muted">{project.category}</Badge>
              {project.recognition && (
                <Badge variant="cyan" className="gap-1">
                  <Award className="h-3 w-3" />
                  <span>{project.recognition}</span>
                </Badge>
              )}
            </div>

            <div className="space-y-2.5">
              <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.shortDescription}
              </p>
            </div>

            <div className="rounded-lg border border-border/80 bg-background-secondary/60 p-3.5 text-xs">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-foreground">
                <UserCheck className="h-3.5 w-3.5 text-accent-cyan" />
                <span>{project.role}</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">
                {project.mainContribution}
              </p>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild variant="default" size="sm">
                <Link href={`/projects/${project.slug}`}>
                  <span>Engineering Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>

              {project.liveUrl && (
                <Button asChild variant="outline" size="sm">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Live Product</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
              )}

              {!project.liveUrl && project.halinkPortfolioLink && (
                <Button asChild variant="outline" size="sm">
                  <a
                    href={project.halinkPortfolioLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>HALINK Portfolio</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Visual Mockup Column */}
          <div
            className={cn(
              "lg:col-span-5",
              reverseSplit && "lg:order-1"
            )}
          >
            <ProjectVisualPreview project={project} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/25 sm:p-6">
      <div className="space-y-4">
        <ProjectVisualPreview project={project} compact />

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <Badge variant="muted">{project.category}</Badge>
          <span className="font-mono text-xs text-muted-foreground">
            #{project.number}
          </span>
        </div>

        <div>
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-accent"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {project.shortDescription}
          </p>
        </div>

        {project.recognition && (
          <div className="flex items-start gap-2 rounded-md border border-accent-cyan/30 bg-accent-cyan/10 px-3 py-2 text-xs text-accent-cyan">
            <Award className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{project.recognition}</span>
          </div>
        )}

        <div className="border-t border-border/70 pt-3 text-xs">
          <p className="font-mono text-[11px] font-medium text-foreground">
            Role: {project.role}
          </p>
          <p className="mt-1 line-clamp-2 text-muted-foreground">
            {project.mainContribution}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
              +{project.technologies.length - 6}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
          <Button asChild variant="default" size="sm" className="flex-1">
            <Link href={`/projects/${project.slug}`}>
              <span>Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>

          {project.liveUrl && (
            <Button asChild variant="outline" size="sm">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit live website for ${project.title}`}
              >
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Button>
          )}

          {!project.liveUrl && project.halinkPortfolioLink && (
            <Button asChild variant="outline" size="sm">
              <a
                href={project.halinkPortfolioLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>HALINK</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
