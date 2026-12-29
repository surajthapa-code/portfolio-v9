import type { MetricItem, NavItem, SocialLink, StrategyPillar } from "@/types/portfolio";

export const SITE_CONFIG = {
  brandName: "Suraj",
  monogram: "S",
  role: "Creative Strategist & Growth Marketer",
  headline: "Creative strategy backed by proof, not theory.",
  tagline:
    "People see social media as time-pass. I study why content holds attention and turns into measurable growth.",
  availabilityText: "Available for Creative Strategy, Growth & Studio Collaborations",
  location: "Punjab, India",
  workScope: "Remote Worldwide & India",
  studioName: "Upplast",
  email: "surajthapa7787@gmail.com",
  introVideoUrl: "https://lnkd.in/p/eV8xwx79",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Instagram",
    handle: "@socialsuraj_me",
    url: "https://www.instagram.com/socialsuraj_me",
    note: "Flagship personal brand & content breakdowns",
  },
  {
    label: "LinkedIn",
    handle: "in/suraj-thapa-",
    url: "https://www.linkedin.com/in/suraj-thapa-/",
    note: "Strategy notes & founder conversations",
  },
  {
    label: "Intro Video",
    handle: "60-sec on camera",
    url: "https://lnkd.in/p/eV8xwx79",
    note: "Quick introduction to how I think",
  },
  {
    label: "Facebook",
    handle: "Socialsuraj",
    url: "https://www.facebook.com",
    note: "Cross-posted short-form video page",
  },
];

export const VERIFIED_METRICS: MetricItem[] = [
  {
    id: "yt-subs",
    value: 45,
    suffix: "K+",
    label: "YouTube Subscribers",
    detail: "Grown organically through retention-focused scripting & analytics.",
  },
  {
    id: "ig-views",
    value: 1.5,
    suffix: "M+",
    decimals: 1,
    label: "Organic Instagram Views",
    detail: "Engineered via hook testing, pacing, and CapCut/Canva editing.",
  },
  {
    id: "retail-launch",
    value: 600,
    suffix: "+",
    label: "0 → Sales in 3 Weeks",
    detail: "100K+ organic impressions in 2 weeks for a local retail B2C launch.",
  },
  {
    id: "speeches",
    value: 20,
    suffix: "+",
    label: "Public Speeches",
    detail: "Zero camera shyness; fluent English & Hindi stage and video delivery.",
  },
];

export const STRATEGY_PILLARS: StrategyPillar[] = [
  {
    id: "hooks",
    num: "01",
    title: "Hooks & First 3 Seconds",
    summary:
      "Most videos lose 70% of viewers before the core idea even starts. I dissect scroll-stopping openers, pattern interrupts, and visual framing before writing a single body line.",
    points: [
      "Audit top-performing Reels & Shorts for structural hook patterns rather than copying trends blindly.",
      "Write 3–5 opening angles per concept to test curiosity vs. direct contrarian framing.",
      "Align frame-1 visual movement with the spoken opener so muted scrollers still stop.",
    ],
    proofTag: "1.5M+ organic Instagram views",
  },
  {
    id: "psychology",
    num: "02",
    title: "Retention & Human Psychology",
    summary:
      "Views without intent are noise. Every script is paced around curiosity loops, emotional clarity, and audience persona mapping so viewers stay, save, and buy.",
    points: [
      "Map viewer objections and buying triggers before planning a weekly content calendar.",
      "Use tight beat-by-beat pacing in CapCut to eliminate dead air and drop-off valleys.",
      "Bridge top-of-funnel reach into profile trust and real business conversions.",
    ],
    proofTag: "45K+ YouTube subs · Retail 0 → sales in 3 weeks",
  },
  {
    id: "systems",
    num: "03",
    title: "Repeatable Systems & AI",
    summary:
      "Combining a Computer Science background with creative strategy means cleaner tracking, faster editing pipelines, and zero guesswork across weekly iterations.",
    points: [
      "Standardized a lean 2-file operating system (Brand Brief + Strategy & Performance Tracker) across 9–10 D2C & founder brands.",
      "Built a Python/Colab workflow (faster-whisper + FFmpeg) to auto-strip silences and retakes from raw shoots.",
      "Use AI for rough research and angle expansion, then layer original human storytelling on top.",
    ],
    proofTag: "CS + Marketing hybrid · 9–10 brands supported",
  },
];
