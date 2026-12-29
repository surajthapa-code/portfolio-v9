import type { ProjectCaseStudy, ProjectCategory, ShowcaseSlot } from "@/types/portfolio";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Growth",
  "Scripting",
  "Systems",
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
    slug: "ai-raw-footage-pipeline",
    category: "Systems",
    year: "2026",
    metric: "Zero local GPU cost",
    title: "Automated Raw-Shoot Cleanup Pipeline",
    summary:
      "Python pipeline on Google Colab using faster-whisper (Silero VAD) and FFmpeg to strip silences and retakes automatically at zero local GPU cost.",
    challenge:
      "Manual rough-cutting of talking-head shoots drains creative hours before pacing, hook tightening, and storytelling edits even start.",
    approach:
      "Built a Python workflow on Google Colab pairing faster-whisper (Silero VAD) speech detection with FFmpeg to automatically strip silences and retakes from raw footage.",
    outcome:
      "Automated pre-edit cleanup completely on free-tier cloud GPUs, keeping execution fast at zero local hardware cost.",
    deliverables: [
      "Python / Google Colab Pipeline",
      "faster-whisper + Silero VAD",
      "Automated FFmpeg Trimming",
    ],
    tags: ["Python", "faster-whisper", "FFmpeg"],
  },
  {
    slug: "public-speeches-20-plus",
    category: "Scripting",
    year: "Ongoing",
    metric: "20+ public speeches",
    title: "20+ Public Speeches",
    summary:
      "Live stage speaking that directly shapes how I pace short-form hooks and prevent audience drop-off.",
    challenge:
      "Holding a live room demands immediate clarity, rhythmic pauses, and zero fluff — the exact same skills required to stop someone from scrolling.",
    approach:
      "Delivered 20+ live speeches focusing on crisp openings, spoken cadence, and reading audience energy to tighten weak transitions in real time.",
    outcome:
      "Built direct on-stage and on-camera fluency that shapes how every short-form hook and spoken script is paced.",
    deliverables: [
      "20+ Live Stage Talks",
      "Spoken Cadence & Delivery",
      "Hook Pacing Frameworks",
    ],
    tags: ["Public Speaking", "Pacing", "Storytelling"],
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
      "Drop Instagram Insights, YouTube Studio retention graphs, or sales proof screenshots into public/proof/.",
    kind: "analytics",
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
