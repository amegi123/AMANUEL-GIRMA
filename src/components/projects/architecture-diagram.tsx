"use client";

import * as React from "react";
import { ArrowDown, Layers } from "lucide-react";
import type { ArchitectureNode } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ArchitectureDiagramProps {
  projectTitle: string;
  summary: string;
  layers: ArchitectureNode[];
}

export function ArchitectureDiagram({
  projectTitle,
  summary,
  layers,
}: ArchitectureDiagramProps) {
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const activeLayer = layers[selectedIdx] || layers[0];

  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            System Topology — {projectTitle}
          </p>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {summary}
          </p>
        </div>
        <span className="rounded border border-border bg-background-secondary px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
          Select layer to inspect
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Interactive Vertical Pipeline */}
        <div className="space-y-2 lg:col-span-7">
          {layers.map((node, index) => {
            const isSelected = index === selectedIdx;
            return (
              <React.Fragment key={node.layer}>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(index)}
                  aria-pressed={isSelected}
                  className={cn(
                    "w-full rounded-lg border p-4 text-left transition-all",
                    isSelected
                      ? "border-accent bg-background-secondary"
                      : "border-border bg-background/50 hover:border-foreground/30"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan">
                      0{index + 1} · {node.layer}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {node.components.length} modules
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {node.title}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {node.components.map((comp) => (
                      <span
                        key={comp}
                        className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </button>

                {index < layers.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex justify-center py-0.5 text-muted-foreground/60"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Layer Detail Inspector */}
        <div className="lg:col-span-5">
          {activeLayer && (
            <div className="sticky top-24 rounded-lg border border-border bg-background-secondary/80 p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-accent">
                <Layers className="h-4 w-4" />
                <span>{activeLayer.layer}</span>
              </div>
              <h4 className="mt-2 text-base font-semibold text-foreground">
                {activeLayer.title}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {activeLayer.description}
              </p>

              <div className="mt-5 border-t border-border pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Layer Components
                </p>
                <ul className="mt-2.5 space-y-2">
                  {activeLayer.components.map((component) => (
                    <li
                      key={component}
                      className="flex items-center gap-2 font-mono text-xs text-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
                      <span>{component}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
