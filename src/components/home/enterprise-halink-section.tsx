import { ArrowUpRight } from "lucide-react";
import { halinkEnterpriseProjects } from "@/data/projects";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function EnterpriseHalinkSection() {
  return (
    <section className="border-b border-border/70 bg-background-secondary/30 py-20">
      <div className="container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                HALINK Technology PLC
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Enterprise &amp; Client Systems
              </h2>
            </div>

            <Button asChild variant="outline" size="sm">
              <a
                href={profile.halinkPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>HALINK Portfolio</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {halinkEnterpriseProjects.map((item) => (
            <a
              key={item.id}
              href={item.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent/50"
            >
              <div className="min-w-0">
                <p className="truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {item.sector}
                </p>
                <h3 className="mt-1 truncate text-base font-semibold text-foreground transition-colors group-hover:text-accent">
                  {item.title}
                </h3>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
