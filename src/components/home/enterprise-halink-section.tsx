import { ArrowUpRight, Building } from "lucide-react";
import { halinkEnterpriseProjects } from "@/data/projects";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";

export function EnterpriseHalinkSection() {
  return (
    <section className="border-b border-border bg-background-secondary/40 py-20 md:py-24">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent-cyan">
              HALINK Technology PLC · Institutional Delivery
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Enterprise Systems &amp; Digital Transformation
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Engineering digital solutions for organizations, businesses, and
              institutions.
            </p>
          </div>

          <Button asChild variant="default">
            <a
              href={profile.halinkPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Explore HALINK&apos;s Complete Project Portfolio</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {halinkEnterpriseProjects.map((item) => (
            <a
              key={item.id}
              href={item.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-all hover:border-foreground/30"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                    <Building className="h-3.5 w-3.5 text-accent" />
                    <span className="truncate">{item.sector}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>

                <h3 className="mt-3 text-base font-semibold text-foreground group-hover:text-accent">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
                {item.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded border border-border bg-background-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
