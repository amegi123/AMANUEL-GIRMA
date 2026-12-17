import type { InterfacePreviewPanel } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectGalleryProps {
  panels: InterfacePreviewPanel[];
  liveUrl?: string;
}

export function ProjectGallery({ panels, liveUrl }: ProjectGalleryProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {panels.map((panel, index) => (
        <div
          key={panel.title}
          className="overflow-hidden rounded-xl border border-border bg-card"
        >
          <div className="flex items-center justify-between border-b border-border bg-background-secondary px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-border" />
              <span className="h-2 w-2 rounded-full bg-border" />
              <span className="h-2 w-2 rounded-full bg-accent/70" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {liveUrl
                ? liveUrl.replace(/^https?:\/\//, "")
                : `interface.module.0${index + 1}`}
            </span>
            <span className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-accent-cyan">
              {panel.badge}
            </span>
          </div>

          <div className="space-y-4 p-5">
            <div>
              <h4 className="text-base font-semibold text-foreground">
                {panel.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {panel.summary}
              </p>
            </div>

            <div className="space-y-2">
              {panel.elements.map((el) => (
                <div
                  key={el.label}
                  className="flex items-center justify-between gap-3 rounded-md border border-border/80 bg-background-secondary/70 px-3.5 py-2.5"
                >
                  <span className="font-mono text-xs text-muted-foreground">
                    {el.label}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-xs font-medium",
                      el.status === "active"
                        ? "text-foreground"
                        : el.status === "accent"
                        ? "text-accent"
                        : "text-muted-foreground"
                    )}
                  >
                    {el.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
