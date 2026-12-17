import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { ProjectGrid } from "@/components/projects/project-grid";
import { EnterpriseHalinkSection } from "@/components/home/enterprise-halink-section";

export const metadata: Metadata = constructMetadata({
  title: "Projects & Engineering Case Studies",
  description:
    "Explore SaaS platforms, AI & RAG applications, fintech identity systems, ERPNext procurement workflows, and enterprise software built by Amanuel Girma Bekele.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border py-16 md:py-20">
        <div
          aria-hidden="true"
          className="engineering-grid pointer-events-none absolute inset-0 opacity-70"
        />
        <div className="container relative max-w-4xl ml-0 space-y-4">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            Engineering Portfolio &amp; Case Studies
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Selected Engineering Work
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Products, platforms, and enterprise systems I&apos;ve helped design,
            engineer, and deliver — documented with system architectures,
            technical decisions, and real-world operational context.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container">
          <ProjectGrid />
        </div>
      </section>

      <EnterpriseHalinkSection />
    </div>
  );
}
