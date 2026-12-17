import {
  QrCode,
  Sparkles,
  ShieldCheck,
  BarChart3,
  HeartHandshake,
  FileCheck2,
  Building2,
  Fuel,
  Stethoscope,
  FileCode2,
  Compass,
  Baby,
  GitBranch,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectVisualPreviewProps {
  project: Project;
  compact?: boolean;
  className?: string;
}

export function ProjectVisualPreview({
  project,
  compact = false,
  className,
}: ProjectVisualPreviewProps) {
  const firstPanel = project.caseStudy.interfacePreviews[0];

  const getVariantIcon = () => {
    switch (project.visualVariant) {
      case "ticketing":
        return <QrCode className="h-4 w-4 text-accent" />;
      case "ai-network":
        return <Sparkles className="h-4 w-4 text-accent" />;
      case "kyc-fintech":
        return <ShieldCheck className="h-4 w-4 text-accent-cyan" />;
      case "analytics":
        return <BarChart3 className="h-4 w-4 text-accent-cyan" />;
      case "ngo-ledger":
        return <HeartHandshake className="h-4 w-4 text-accent" />;
      case "gov-agreement":
        return <FileCheck2 className="h-4 w-4 text-accent-cyan" />;
      case "property-grid":
        return <Building2 className="h-4 w-4 text-accent" />;
      case "realtime-map":
        return <Fuel className="h-4 w-4 text-accent-cyan" />;
      case "healthcare":
        return <Stethoscope className="h-4 w-4 text-accent-cyan" />;
      case "cms":
        return <FileCode2 className="h-4 w-4 text-accent" />;
      case "tourism":
        return <Compass className="h-4 w-4 text-accent-cyan" />;
      case "mobile-care":
        return <Baby className="h-4 w-4 text-accent" />;
      case "erp-workflow":
        return <GitBranch className="h-4 w-4 text-accent-cyan" />;
    }
  };

  const displayHost = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "")
    : `system.spec/${project.slug}`;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-background-secondary/80",
        className
      )}
    >
      {/* Browser Window Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-border bg-card px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
        </div>
        <div className="truncate rounded border border-border/70 bg-background-secondary px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          {displayHost}
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">
          #{project.number}
        </span>
      </div>

      {/* Schematic System Workspace */}
      <div className={cn("p-4", compact ? "space-y-3" : "space-y-4 sm:p-5")}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-card">
              {getVariantIcon()}
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {firstPanel?.badge || "SYSTEM ARCHITECTURE"}
              </p>
              <p className="text-xs font-semibold text-foreground sm:text-sm">
                {firstPanel?.title || project.title}
              </p>
            </div>
          </div>
          {project.recognition && (
            <span className="hidden rounded border border-accent-cyan/30 bg-accent-cyan/10 px-2 py-0.5 font-mono text-[10px] text-accent-cyan sm:inline-block">
              RECOGNIZED
            </span>
          )}
        </div>

        {/* Structured Subsystem Modules */}
        {firstPanel && (
          <div className="space-y-1.5">
            {firstPanel.elements.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-2 rounded border border-border/80 bg-card/90 px-3 py-2 text-xs"
              >
                <span className="font-mono text-[11px] text-muted-foreground">
                  {item.label}
                </span>
                <span
                  className={cn(
                    "truncate font-mono text-[11px] font-medium",
                    item.status === "active"
                      ? "text-foreground"
                      : item.status === "accent"
                      ? "text-accent"
                      : "text-muted-foreground"
                  )}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Layered Pipeline Bar */}
        {!compact && (
          <div className="grid grid-cols-3 gap-2 pt-1">
            {project.caseStudy.architectureLayers.slice(0, 3).map((layer) => (
              <div
                key={layer.layer}
                className="rounded border border-border/60 bg-background/60 p-2"
              >
                <p className="truncate font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                  {layer.layer}
                </p>
                <p className="mt-0.5 truncate text-[11px] font-medium text-foreground">
                  {layer.components[0]}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
