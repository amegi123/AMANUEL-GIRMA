"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, FileCode2 } from "lucide-react";
import {
  editorialRoadmapTopics,
  journalCategories,
  type JournalCategory,
} from "@/data/journal";
import type { JournalArticleMeta } from "@/lib/journal";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface JournalExplorerProps {
  publishedArticles: JournalArticleMeta[];
}

export function JournalExplorer({ publishedArticles }: JournalExplorerProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<
    "All" | JournalCategory
  >("All");

  const filteredPublished = React.useMemo(() => {
    if (selectedCategory === "All") return publishedArticles;
    return publishedArticles.filter((a) => a.category === selectedCategory);
  }, [publishedArticles, selectedCategory]);

  const filteredRoadmap = React.useMemo(() => {
    if (selectedCategory === "All") return editorialRoadmapTopics;
    return editorialRoadmapTopics.filter(
      (topic) =>
        topic.category === selectedCategory ||
        topic.secondaryCategory === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <div className="space-y-12">
      {/* Category Filter Bar */}
      <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Filter by Technical Discipline
        </p>
        <div
          role="tablist"
          aria-label="Filter journal by category"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={cn(
              "rounded-md border px-3 py-1.5 font-mono text-xs transition-colors",
              selectedCategory === "All"
                ? "border-accent bg-accent/15 text-foreground font-medium"
                : "border-border bg-background-secondary/70 text-muted-foreground hover:text-foreground"
            )}
          >
            All Topics
          </button>
          {journalCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "rounded-md border px-3 py-1.5 font-mono text-xs transition-colors",
                  active
                    ? "border-accent bg-accent/15 text-foreground font-medium"
                    : "border-border bg-background-secondary/70 text-muted-foreground hover:text-foreground"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Published MDX Articles Section (renders live whenever status: "published" MDX files exist) */}
      {publishedArticles.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-2xl font-semibold text-foreground">
              Published Articles
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              {filteredPublished.length} Published
            </span>
          </div>

          {filteredPublished.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No published articles in {selectedCategory} yet.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredPublished.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/30"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-muted-foreground">
                      <Badge variant="accent">{article.category}</Badge>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {article.readingTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-foreground group-hover:text-accent">
                      <Link href={`/journal/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {article.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/journal/${article.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-foreground group-hover:text-accent"
                    >
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Editorial Syllabus & Upcoming Deep-Dive Notes */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-2 border-b border-border pb-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-cyan">
              <BookOpen className="h-4 w-4" />
              <span>MDX Editorial Roadmap</span>
            </div>
            <h2 className="mt-1 text-2xl font-semibold text-foreground">
              Upcoming Engineering Notes &amp; Architecture Syllabi
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Planned long-form technical essays grounded in real production
              systems. Entries appear above once finalized and marked{" "}
              <code className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-xs text-foreground">
                status: &quot;published&quot;
              </code>{" "}
              in MDX frontmatter.
            </p>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {filteredRoadmap.length} Planned Topics
          </span>
        </div>

        {filteredRoadmap.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
            No upcoming topics currently tagged under {selectedCategory}.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredRoadmap.map((topic) => (
              <div
                key={topic.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-6"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-accent">
                        #{topic.number}
                      </span>
                      <Badge variant="muted">{topic.category}</Badge>
                      {topic.secondaryCategory && (
                        <Badge variant="outline">
                          {topic.secondaryCategory}
                        </Badge>
                      )}
                    </div>
                    <span className="rounded border border-border bg-background-secondary px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      In Preparation
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground">
                    {topic.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {topic.abstract}
                  </p>

                  <div className="space-y-1.5 border-t border-border/70 pt-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Planned Technical Scope
                    </p>
                    <ul className="space-y-1.5 text-xs text-foreground/90">
                      {topic.keyOutline.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3 font-mono text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <FileCode2 className="h-3.5 w-3.5 text-accent" />
                    Reference: {topic.referenceSystem}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
