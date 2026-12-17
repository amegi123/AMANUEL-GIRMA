import {
  Project,
  ProjectFilterCategory,
  EnterpriseSystemItem,
} from "./project-types";
import { featuredProjectsPartA } from "./projects-featured-a";
import { featuredProjectsPartB } from "./projects-featured-b";
import { enterpriseSystems } from "./projects-enterprise";

export * from "./project-types";

export const projects: Project[] = [
  ...featuredProjectsPartA,
  ...featuredProjectsPartB,
];

export const homepageFeaturedProjects: Project[] = projects.filter(
  (project) => project.featuredOnHome
);

export const projectFilterCategories: ProjectFilterCategory[] = [
  "All",
  "SaaS & Platforms",
  "AI & Automation",
  "Enterprise & ERP",
  "Fintech & GovTech",
  "Mobile & Real-Time",
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const halinkEnterpriseProjects: EnterpriseSystemItem[] = enterpriseSystems;
