import Link from "next/link";
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Terminal,
  Workflow,
} from "lucide-react";
import type { SkillCategoryGroup, SkillItem } from "@/data/skills";
import { projects } from "@/data/projects";

function SkillIcon({ iconKey }: { iconKey: SkillItem["iconKey"] }) {
  const cls = "h-4 w-4 text-accent";
  switch (iconKey) {
    case "code":
      return <Code2 className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "terminal":
      return <Terminal className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "cloud":
      return <Cloud className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
    case "workflow":
      return <Workflow className={cls} />;
    case "globe":
      return <Globe className={cls} />;
  }
}

function findMatchingProjectSlug(label: string): string | null {
  const normalized = label.toLowerCase();
  const match = projects.find(
    (p) =>
      p.title.toLowerCase().includes(normalized) ||
      normalized.includes(p.title.toLowerCase().split(" — ")[0])
  );
  return match ? match.slug : null;
}

export function SkillCategorySection({
  group,
}: {
  group: SkillCategoryGroup;
}) {
  return (
    <section id={group.id} className="scroll-mt-24 space-y-6">
      <div className="flex flex-col justify-between gap-2 border-b border-border pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">
            {group.layerTag}
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
            {group.title}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            {group.subtitle}
          </p>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          {group.skills.length} Technologies
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {group.skills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/25"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background-secondary">
                    <SkillIcon iconKey={skill.iconKey} />
                  </span>
                  <h3 className="text-base font-semibold text-foreground">
                    {skill.name}
                  </h3>
                </div>
                <span className="rounded border border-border/80 bg-background-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  {group.title.split(" ")[0]}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {skill.explanation}
              </p>
            </div>

            <div className="mt-4 border-t border-border/70 pt-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Applied In
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {skill.relatedProjects.map((projName) => {
                  const slug = findMatchingProjectSlug(projName);
                  if (slug) {
                    return (
                      <Link
                        key={projName}
                        href={`/projects/${slug}`}
                        className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-foreground transition-colors hover:border-accent hover:text-accent"
                      >
                        {projName}
                      </Link>
                    );
                  }
                  return (
                    <span
                      key={projName}
                      className="rounded border border-border/70 bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {projName}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
