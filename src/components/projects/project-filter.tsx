"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import type { ProjectFilterCategory } from "@/data/projects";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface ProjectFilterProps {
  categories: ProjectFilterCategory[];
  activeCategory: ProjectFilterCategory;
  onCategoryChange: (category: ProjectFilterCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
  filteredCount: number;
}

export function ProjectFilter({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  totalCount,
  filteredCount,
}: ProjectFilterProps) {
  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        {/* Category Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by engineering domain"
          className="flex flex-wrap gap-1.5"
        >
          {categories.map((category) => {
            const isSelected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onCategoryChange(category)}
                className={cn(
                  "rounded-md border px-3 py-1.5 font-mono text-xs transition-colors",
                  isSelected
                    ? "border-accent bg-accent/15 text-foreground font-medium"
                    : "border-border bg-background-secondary/70 text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects, tech (e.g. NestJS, RAG)..."
            aria-label="Search projects by title, description, or technology"
            className="pl-9 pr-9 text-xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border/70 pt-3 font-mono text-[11px] text-muted-foreground">
        <span>
          Showing <strong className="text-foreground">{filteredCount}</strong> of{" "}
          {totalCount} documented engineering systems
        </span>
        {(activeCategory !== "All" || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              onCategoryChange("All");
              onSearchChange("");
            }}
            className="text-accent hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>
    </div>
  );
}
