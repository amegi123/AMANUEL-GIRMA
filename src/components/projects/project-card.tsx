import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/50">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-accent">
            {project.number} · {project.category}
          </span>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit live website for ${project.title}`}
              className="text-muted-foreground transition-colors hover:text-accent"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors group-hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.shortDescription}
        </p>

        {project.recognition && (
          <p className="font-mono text-[11px] text-accent">
            ★ {project.recognition}
          </p>
        )}
      </div>

      <div className="mt-6 space-y-4 border-t border-border/60 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded border border-border bg-background-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:text-accent"
          >
            <span>Case Study</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
            >
              <span>Live</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ) : project.halinkPortfolioLink ? (
            <a
              href={project.halinkPortfolioLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
            >
              <span>HALINK</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
