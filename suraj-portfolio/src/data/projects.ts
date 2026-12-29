import type { ProjectCaseStudy, ProjectCategory, ShowcaseSlot } from "@/types/portfolio";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Growth",
  "Scripting",
  "Engineering",
] as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "local-retail-zero-to-sales",
    category: "Growth",
    year: "2026",
    metric: "0 → 600+ followers · Real sales in 3 weeks",
    title: "Retail B2C Launch",
    summary:
      "Zero online presence to 600+ followers and actual sales in 3 weeks via organic buyer-question content.",
    challenge:
      "The business started with zero online presence, no existing content library, and needed local awareness that converted into actual inquiries and sales rather than passive views.",
    approach:
      "Turned real buyer questions into direct, relatable short-form videos, handled scripting and assembly end-to-end, and refined each week based on saves, shares, and profile visits.",
    outcome:
      "Grew from 0 to 600+ followers and generated real customer sales within 3 weeks through organic buyer-question content.",
    deliverables: [
      "Buyer-Question Topic Research",
      "Short-Form Scripting & Hooks",
      "End-to-End Video Assembly",
      "Weekly Performance Iteration",
    ],
    tags: ["Organic Growth", "Retail B2C", "Buyer Questions"],
  },
  {
    slug: "youtube-45k-growth",
    category: "Scripting",
    year: "2021–2026",
    metric: "45K+ YouTube subscribers · 1.5M+ Instagram views",
    title: "YouTube & Instagram Organic Reach",
    summary:
      "45K+ YouTube subscribers and 1.5M+ organic Instagram views using assumption-challenge hooks and tight spoken pacing.",
    challenge:
      "Generic educational clips and trend-chasing posts lose attention in the first two seconds and plateau without sustained watch time.",
    approach:
      "Opened videos by challenging what viewers already believe, scripted in short spoken beats, cut dead air tightly, and iterated using retention drop-off data.",
    outcome:
      "Scaled to 45K+ YouTube subscribers and 1.5M+ organic Instagram views with repeatable short-form and long-form formats.",
    deliverables: [
      "Assumption-Challenge Hooks",
      "Spoken-Beat Scripting",
      "Retention & Drop-Off Audits",
    ],
    tags: ["YouTube", "Instagram Reels", "Retention Scripting"],
  },
  {
    slug: "full-stack-and-hackathons",
    category: "Engineering",
    year: "2024–2026",
    metric: "2× 1st-prize hackathon wins",
    title: "Full-Stack Web Builds & 2× Hackathon Wins",
    summary:
      "Built full-stack websites and won first prize in two college hackathons — the technical foundation behind how I think, build, and ship fast.",
    challenge:
      "Shipping usable web products under tight hackathon deadlines leaves no room for over-theorizing — everything has to work end to end.",
    approach:
      "Grew fast through coding as a full-stack web developer, building interfaces, backend logic, and working demos under pressure across real web builds and college hackathons.",
    outcome:
      "Built full-stack websites and won first place in two college hackathons — the engineering roots behind how I approach content, products, and distribution.",
    deliverables: [
      "Full-Stack Web Applications",
      "2× First-Prize Hackathon Demos",
      "End-to-End Product Thinking",
    ],
    tags: ["Full-Stack", "Web Development", "Hackathons"],
  },
];

export const SHOWCASE_SLOTS: ShowcaseSlot[] = [
  {
    id: "slot-reel",
    title: "Featured Reel / Video Proof Slot",
    subtitle:
      "Add an embedded Instagram Reel, YouTube Short, or client video breakdown by updating src/data/projects.ts.",
    kind: "video",
  },
  {
    id: "slot-analytics",
    title: "Analytics Screenshot / Result Slot",
    subtitle:
      "Drop Instagram Insights, YouTube retention graphs, or sales proof screenshots into public/proof/.",
    kind: "analytics",
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
