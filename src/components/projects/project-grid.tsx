"use client";

import * as React from "react";
import {
  projects,
  projectFilterCategories,
  type ProjectFilterCategory,
} from "@/data/projects";
import { ProjectFilter } from "@/components/projects/project-filter";
import { ProjectCard } from "@/components/projects/project-card";

export function ProjectGrid() {
  const [activeCategory, setActiveCategory] =
    React.useState<ProjectFilterCategory>("All");
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredProjects = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.filterCategory === activeCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        project.title,
        project.shortDescription,
        project.category,
        project.role,
        project.mainContribution,
        ...project.technologies,
        ...project.features,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-8">
      <ProjectFilter
        categories={projectFilterCategories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalCount={projects.length}
        filteredCount={filteredProjects.length}
      />

      {filteredProjects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-12 text-center">
          <p className="text-base font-medium text-foreground">
            No matching engineering projects found.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing the search query or selecting a broader category.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} layout="grid" />
          ))}
        </div>
      )}
    </div>
  );
}
