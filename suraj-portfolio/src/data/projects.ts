import type { ProjectCaseStudy, ProjectCategory, ShowcaseSlot } from "@/types/portfolio";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Social Growth",
  "Retail & D2C",
  "Systems & AI",
  "Speaking",
] as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "local-retail-zero-to-sales",
    category: "Retail & D2C",
    year: "2026",
    metric: "100K+ Impressions · 0 → 600 Followers & Sales",
    title: "Local Retail Brand Launch from Zero Online Presence",
    summary:
      "Launched a retail B2C business's Instagram presence from scratch, turning organic short-form reach into engaged followers and real sales within 3 weeks.",
    challenge:
      "The business started with zero online presence, no existing content library, and needed local awareness that translated into real store inquiries and sales rather than passive views.",
    approach:
      "Mapped local buyer personas, engineered high-relatability short-form hooks, owned end-to-end shooting/editing assembly, and ran weekly analytics iterations on saves, shares, and profile visits.",
    outcome:
      "Generated 100,000+ organic impressions in the first 2 weeks, scaled from 0 to 600+ engaged followers, and drove actual customer sales inside 3 weeks.",
    deliverables: [
      "Audience Persona Mapping",
      "Short-Form Scripting & Hooks",
      "End-to-End Video Assembly",
      "Weekly Performance Iteration",
    ],
    tags: ["Instagram Growth", "Short-Form Scripting", "B2C Conversion"],
  },
  {
    slug: "youtube-45k-growth",
    category: "Social Growth",
    year: "2021–2025",
    metric: "45,000+ Subscribers",
    title: "YouTube Channel Growth & Retention Engineering",
    summary:
      "Scaled a YouTube channel to 45K+ subscribers by studying retention graphs, thumbnail psychology, and repeatable storytelling formats.",
    challenge:
      "Standing out in a crowded algorithmic feed while sustaining click-through rates and audience watch time without paid ad spend.",
    approach:
      "Treated every upload as a structured experiment—tracking CTR, first-30-second retention drop-offs, and viewer comments to sharpen topics, titles, and pacing.",
    outcome:
      "Built a 45,000+ subscriber community and developed first-principles fluency in long-form and short-form viewer psychology.",
    deliverables: [
      "Topic & Angle Research",
      "Retention-Focused Scripting",
      "CTR & Watch-Time Analytics",
    ],
    tags: ["YouTube Strategy", "Retention Analytics", "Storytelling"],
  },
  {
    slug: "instagram-1-5m-reels",
    category: "Social Growth",
    year: "2025–2026",
    metric: "1.5M+ Organic Views",
    title: "Short-Form Reels Engine & Hook Testing",
    summary:
      "Engineered 1.5M+ organic Instagram views through deliberate hook writing, rhythmic CapCut/Canva editing, and data-backed creative iteration.",
    challenge:
      "Breaking out of low-reach plateaus where generic educational or trend-chasing posts stall under a few thousand impressions.",
    approach:
      "Built a disciplined testing loop around opening visual hooks, tight subtitle pacing, and shareable commentary angles tailored to viewer intent.",
    outcome:
      "Crossed 1.5M+ organic views and established a repeatable short-form playbook now powering @socialsuraj_me.",
    deliverables: [
      "Hook Matrix & Scripting",
      "CapCut & Canva Editing",
      "Reels Retention Audits",
    ],
    tags: ["Reels", "Hook Writing", "CapCut & Canva"],
  },
  {
    slug: "multi-brand-content-systems",
    category: "Retail & D2C",
    year: "2026",
    metric: "9–10 Brands Supported",
    title: "Multi-Brand Content Strategy & Performance Systems",
    summary:
      "Designed brand briefs, weekly content calendars, editor briefs, and performance trackers across 9–10 D2C consumer and founder personal brands.",
    challenge:
      "Managing multiple creator and D2C accounts simultaneously often breaks down into scattered docs, vague editor briefs, and untracked creative experiments.",
    approach:
      "Standardized a lean 2-file operating system per client—pairing a Brand Positioning Brief with a unified Strategy, Content Calendar, and Performance Tracker.",
    outcome:
      "Streamlined creative production across 9–10 active brands (~70% founder personal brands, ~30% D2C brands) spanning wellness, consumer, and lifestyle categories.",
    deliverables: [
      "Brand Positioning Briefs",
      "Editor Production Briefs",
      "Strategy & KPI Trackers",
    ],
    tags: ["Creative Strategy", "Editor Briefs", "D2C & Founders"],
  },
  {
    slug: "ai-raw-footage-pipeline",
    category: "Systems & AI",
    year: "2026",
    metric: "Automated Pre-Edit Pipeline",
    title: "Python & AI Raw-Footage Cleanup Pipeline",
    summary:
      "Built a cloud-based Python workflow on Google Colab using faster-whisper (Silero VAD) and FFmpeg to automatically strip silences and retakes from raw talking-head shoots.",
    challenge:
      "Manual rough-cutting of talking-head shoots drains creative hours before actual pacing, hook tightening, and storytelling edits even start.",
    approach:
      "Connected Google Drive raw footage folders to a Colab script that detects speech segments, removes dead air and 'retake' segments, and exports clean clips.",
    outcome:
      "Cut down pre-editing turnaround time for personal brand talking-head Reels while running completely on free-tier cloud GPUs.",
    deliverables: [
      "Google Colab Python Pipeline",
      "faster-whisper + Silero VAD Integration",
      "Automated FFmpeg Export",
    ],
    tags: ["AI Workflows", "FFmpeg", "Python / Colab"],
  },
  {
    slug: "public-speaking-upplast",
    category: "Speaking",
    year: "Ongoing",
    metric: "20+ Public Speeches · Upplast",
    title: "Public Speaking, On-Camera Authority & Building Upplast",
    summary:
      "Delivered 20+ public speeches and currently building Upplast, a creative marketing studio backed by flagship personal brand @socialsuraj_me.",
    challenge:
      "Translating nuanced marketing strategy into clear, persuasive spoken communication both on stage and on camera.",
    approach:
      "Focused on direct, fluff-free English communication aimed at founders, pairing talking-head authority content with real proof-of-work teardowns.",
    outcome:
      "20+ speeches delivered with complete on-camera comfort, anchoring personal brand authority and studio client acquisition.",
    deliverables: [
      "20+ Stage & On-Camera Talks",
      "Personal Brand Positioning (@socialsuraj_me)",
      "Upplast Studio Funnel",
    ],
    tags: ["Public Speaking", "Personal Branding", "Upplast Studio"],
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
