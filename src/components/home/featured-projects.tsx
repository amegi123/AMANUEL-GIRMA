import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function FeaturedProjects() {
  const featured = projects.slice(0, 4);

  return (
    <section className="border-b border-border/70 py-20">
      <div className="container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Selected Work
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Featured Projects
              </h2>
            </div>

            <Button asChild variant="ghost" size="sm">
              <Link href="/projects">
                <span>All Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.07}>
              <article
                className="group flex h-full flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/50"
              >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-accent">
                    {project.category}
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} live`}
                      className="text-muted-foreground transition-colors hover:text-accent"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors group-hover:text-accent"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                <span className="font-mono text-[11px] text-muted-foreground">
                  {project.technologies.slice(0, 3).join(" · ")}
                </span>

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-foreground transition-colors hover:text-accent"
                >
                  <span>Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
