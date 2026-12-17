export type ProjectFilterCategory =
  | "All"
  | "SaaS & Platforms"
  | "AI & Automation"
  | "Enterprise & ERP"
  | "Fintech & GovTech"
  | "Mobile & Real-Time";

export interface ArchitectureNode {
  layer: string;
  title: string;
  components: string[];
  description: string;
}

export interface TechnologyRationale {
  technology: string;
  reason: string;
}

export interface InterfacePreviewPanel {
  title: string;
  badge: string;
  summary: string;
  elements: { label: string; value: string; status?: "active" | "accent" | "neutral" }[];
}

export interface ProjectCaseStudy {
  overview: string;
  businessProblem: string;
  objectives: string[];
  myRole: string;
  teamCollaboration: string;
  technicalChallenges: string[];
  architectureSummary: string;
  architectureLayers: ArchitectureNode[];
  technologySelection: TechnologyRationale[];
  databaseArchitecture: string;
  apiIntegration: string;
  securityConsiderations: string[];
  developmentProcess: string;
  keyDecisions: string[];
  outcomesAndImpact: string[];
  interfacePreviews: InterfacePreviewPanel[];
}

export interface Project {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  filterCategory: Exclude<ProjectFilterCategory, "All">;
  featuredOnHome: boolean;
  featuredTier?: "primary" | "secondary";
  role: string;
  mainContribution: string;
  technologies: string[];
  features: string[];
  liveUrl?: string;
  halinkPortfolioLink?: string;
  recognition?: string;
  visualVariant:
    | "ticketing"
    | "ai-network"
    | "kyc-fintech"
    | "analytics"
    | "ngo-ledger"
    | "gov-agreement"
    | "property-grid"
    | "realtime-map"
    | "healthcare"
    | "cms"
    | "tourism"
    | "mobile-care"
    | "erp-workflow";
  caseStudy: ProjectCaseStudy;
}

export interface EnterpriseSystemItem {
  id: string;
  title: string;
  sector: string;
  description: string;
  capabilities: string[];
  portfolioUrl: string;
}
