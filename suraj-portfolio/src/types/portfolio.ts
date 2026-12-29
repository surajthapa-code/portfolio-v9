export type ProjectCategory =
  | "Social Growth"
  | "Retail & D2C"
  | "Systems & AI"
  | "Speaking";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  note: string;
}

export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
}

export interface StrategyPillar {
  id: string;
  num: string;
  title: string;
  summary: string;
  points: string[];
  proofTag: string;
}

export interface ProjectCaseStudy {
  slug: string;
  category: ProjectCategory;
  year: string;
  metric: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  tags: string[];
  /** Optional: paste a Reel/YouTube/Drive URL or local /public/proof/... path later */
  mediaUrl?: string;
  externalLink?: string;
}

export interface ShowcaseSlot {
  id: string;
  title: string;
  subtitle: string;
  kind: "video" | "analytics" | "case-study";
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface CapabilityItem {
  title: string;
  description: string;
}
