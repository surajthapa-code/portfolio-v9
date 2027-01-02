"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bookmark,
  Clapperboard,
  Grid3X3,
  Instagram,
  Linkedin,
  Pin,
  Play,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { REELS_SLOTS } from "@/data/reels";
import type { ProjectCaseStudy } from "@/types/portfolio";

type ProfileTab = "saved" | "posts" | "reels";

interface PinnedPostDisplay {
  slug: string;
  title: string;
  stat: string;
  subtitle: string;
  label: string;
}

const PINNED_POSTS: PinnedPostDisplay[] = [
  {
    slug: "local-retail-zero-to-sales",
    label: "01 · Growth",
    stat: "0 → 600+",
    title: "Retail B2C Launch",
    subtitle: "0 → 600+ followers & real sales in 3 weeks",
  },
  {
    slug: "youtube-45k-growth",
    label: "02 · Reach",
    stat: "45K+ / 1.5M+",
    title: "YouTube & Instagram Organic Reach",
    subtitle: "45K+ YouTube subscribers · 1.5M+ IG views",
  },
  {
    slug: "full-stack-and-hackathons",
    label: "03 · Builder",
    stat: "2× 1st Prize",
    title: "Full-Stack Web & 2× Hackathon Wins",
    subtitle:
      "Built full-stack websites & won 1st prize in 2 college hackathons",
  },
];

const SAVED_LINKS = [
  {
    id: "linkedin",
    title: "LinkedIn",
    handle: "linkedin.com/in/suraj-thapa-",
    subtitle: "Career updates, work & strategy notes",
    href: "https://www.linkedin.com/in/suraj-thapa-/",
    Icon: Linkedin,
  },
  {
    id: "instagram",
    title: "Instagram",
    handle: "@socialsuraj_me",
    subtitle: "Short-form content & experiments",
    href: "https://www.instagram.com/socialsuraj_me",
    Icon: Instagram,
  },
] as const;

const TABS: {
  id: ProfileTab;
  label: string;
  Icon: typeof Grid3X3;
}[] = [
  { id: "posts", label: "Posts", Icon: Grid3X3 },
  { id: "reels", label: "Reels", Icon: Clapperboard },
  { id: "saved", label: "Saved", Icon: Bookmark },
];

const CLI_LINES: { prompt?: string; text: string; tone: "default" | "accent" | "coral" }[] = [
  { prompt: ">", text: "bun run build", tone: "default" },
  { text: "compiling app router...", tone: "default" },
  { text: 'const hackathons = "2x 1st";', tone: "accent" },
  { prompt: "✓", text: "zero type errors", tone: "accent" },
  { text: "ship(fullStackApp);", tone: "default" },
  { text: "WARN: sleep_not_found", tone: "coral" },
  { prompt: ">", text: "git push origin main", tone: "default" },
  { text: "bundle: 84.2 kB gzipped", tone: "default" },
  { text: "status: 200 OK", tone: "accent" },
  { text: "const stack = ['next','ts'];", tone: "default" },
  { prompt: "✓", text: "lighthouse: 99 perf", tone: "accent" },
  { text: "deploy -> edge: ready", tone: "default" },
  { text: "refactor: -340 dead lines", tone: "coral" },
  { prompt: ">", text: "next_idea.init()", tone: "accent" },
];

const REST_BAR_HEIGHTS = [30, 44, 36, 62, 48, 76, 56, 40, 66] as const;

function ProofCardGraphic({
  slug,
  isHovered = false,
}: {
  slug: string;
  isHovered?: boolean;
}) {
  const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null);
  const [cliHistory, setCliHistory] = useState<{ id: number; line: (typeof CLI_LINES)[number] }[]>([]);

  // Reset active bar cleanly when hover ends
  useEffect(() => {
    if (!isHovered) {
      setActiveBarIndex(null);
    }
  }, [isHovered]);

  // Continuous live CLI line stream while hovering the Builder card
  useEffect(() => {
    if (slug !== "full-stack-and-hackathons") return;
    if (!isHovered) {
      setCliHistory([]);
      return;
    }

    let index = 0;
    let id = 1;

    // Seed first two lines immediately for instant feedback
    setCliHistory([
      { id: id++, line: CLI_LINES[0] },
      { id: id++, line: CLI_LINES[1] },
    ]);
    index = 2;

    const timer = window.setInterval(() => {
      const nextLine = CLI_LINES[index % CLI_LINES.length];
      index += 1;
      const nextId = id++;
      setCliHistory((prev) => [...prev.slice(-4), { id: nextId, line: nextLine }]);
    }, 320);

    return () => {
      window.clearInterval(timer);
    };
  }, [slug, isHovered]);

  if (slug === "local-retail-zero-to-sales") {
    // 3-beat growth curve: rise slightly -> brief Coral-Orange dip -> Cerulean breakout surge
    const restPath = "M12 58 L46 50 L82 54 L122 44 L164 34";
    const hoverPath = "M12 58 L46 44 L82 58 L122 24 L164 8";

    const dipRestPath = "M46 50 L82 54";
    const dipHoverPath = "M46 44 L82 58";

    const nodes = [
      { cx: 46, restCy: 50, hoverCy: 44, r: 2.9, kind: "normal" as const, delay: 0.03 },
      { cx: 82, restCy: 54, hoverCy: 58, r: 3.4, kind: "dip" as const, delay: 0.08 },
      { cx: 122, restCy: 44, hoverCy: 24, r: 3.2, kind: "peak" as const, delay: 0.14 },
      { cx: 164, restCy: 34, hoverCy: 8, r: 3.5, kind: "peak" as const, delay: 0.2 },
    ];

    return (
      <div className="relative flex h-16 w-full items-center justify-center overflow-visible">
        <svg
          viewBox="0 0 180 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none h-full w-full select-none overflow-visible"
        >
          <line
            x1="8"
            y1="68"
            x2="172"
            y2="68"
            className="stroke-[#D4D4D4] dark:stroke-[#2A2A2A]"
            strokeWidth="1"
          />
          <line
            x1="8"
            y1="44"
            x2="172"
            y2="44"
            className="stroke-[#E0E0E0] dark:stroke-[#222222]"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Soft cerulean area fill under the breakout curve */}
          <motion.path
            initial={false}
            animate={{
              d: isHovered
                ? `${hoverPath} L164 68 L12 68 Z`
                : `${restPath} L164 68 L12 68 Z`,
              opacity: isHovered ? 0.16 : 0.04,
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            fill="#1DACD6"
          />

          {/* Main Cerulean / monochrome growth line */}
          <motion.path
            initial={false}
            animate={{
              d: isHovered ? hoverPath : restPath,
              stroke: isHovered ? "#1DACD6" : "#737373",
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            strokeWidth={isHovered ? 2.2 : 1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Brief Warm Coral-Orange dip segment highlight */}
          <motion.path
            initial={false}
            animate={{
              d: isHovered ? dipHoverPath : dipRestPath,
              opacity: isHovered ? 1 : 0.45,
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            stroke="#E76F51"
            strokeWidth={isHovered ? 2.5 : 1.6}
            strokeLinecap="round"
          />

          {/* Glowing coral halo around the brief dip node */}
          {isHovered ? (
            <circle
              cx={82}
              cy={58}
              r="7.5"
              fill="#E76F51"
              className="opacity-25"
            />
          ) : null}

          {/* Data nodes */}
          {nodes.map((node) => (
            <motion.circle
              key={node.cx}
              cx={node.cx}
              r={node.r}
              initial={false}
              animate={{
                cy: isHovered ? node.hoverCy : node.restCy,
              }}
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 20,
                delay: isHovered ? node.delay : 0,
              }}
              fill={
                node.kind === "dip"
                  ? "#E76F51"
                  : node.kind === "peak" || isHovered
                    ? "#1DACD6"
                    : undefined
              }
              className={
                node.kind === "normal" && !isHovered
                  ? "fill-[#FFFFFF] stroke-[#0A0A0A] dark:fill-[#0A0A0A] dark:stroke-[#E5E5E5]"
                  : ""
              }
              strokeWidth={node.kind === "normal" && !isHovered ? 1.5 : 0}
            />
          ))}

          {/* Cerulean pulse ring around the breakout peak node */}
          {isHovered ? (
            <circle
              cx={164}
              cy={8}
              r="5.2"
              stroke="#1DACD6"
              strokeWidth="1.5"
              fill="none"
              className="growth-peak-pulse"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
          ) : null}
        </svg>
      </div>
    );
  }

  if (slug === "youtube-45k-growth") {
    const outerOffsets = [28, 36, 24, 34, 26, 38, 28, 32, 26];

    return (
      <div
        aria-hidden="true"
        onMouseLeave={() => setActiveBarIndex(null)}
        className="flex h-16 w-full select-none flex-col justify-end px-1"
      >
        <div className="flex h-[56px] w-full items-end justify-between gap-1.5">
          {REST_BAR_HEIGHTS.map((restH, index) => {
            const hasActive = activeBarIndex !== null;
            const distance =
              activeBarIndex === null ? 99 : Math.abs(index - activeBarIndex);

            let heightPct: number = restH;
            let barColor =
              index === 5 || index === 8
                ? "bg-[#1DACD6]"
                : "bg-[#CFCFCF] dark:bg-[#2C2C2C]";

            if (hasActive) {
              if (distance === 0) {
                heightPct = 96;
                barColor = "bg-[#1DACD6]";
              } else if (distance === 1) {
                heightPct = 72;
                barColor = "bg-[#47C2E6]";
              } else if (distance === 2) {
                heightPct = 52;
                barColor = "bg-[#47C2E6]/80";
              } else {
                heightPct = outerOffsets[index];
                // Tint the lowest dip bar(s) subtly in complementary Warm Coral-Orange
                barColor =
                  heightPct <= 26
                    ? "bg-[#E76F51]"
                    : "bg-[#CFCFCF]/90 dark:bg-[#333333]";
              }
            }

            return (
              <div
                key={index}
                onMouseEnter={() => setActiveBarIndex(index)}
                className="flex h-full flex-1 items-end justify-center"
              >
                <div
                  className={`w-full max-w-[10px] rounded-full transition-all duration-200 ease-out ${barColor}`}
                  style={{ height: `${heightPct}%` }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-1 h-[1px] w-full bg-[#D4D4D4] dark:bg-[#2A2A2A]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex h-16 w-full select-none items-center justify-center overflow-hidden rounded-lg px-2"
    >
      {/* Subtle architectural gridlines */}
      <div
        className="absolute inset-0 opacity-35 dark:opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(128,128,128,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(128,128,128,0.22) 1px, transparent 1px)",
          backgroundSize: "24px 20px",
        }}
      />

      {/* Code brackets dramatically expanding outside frame on hover */}
      <div className="relative z-10 flex items-center justify-center font-mono text-2xl font-medium">
        <motion.span
          initial={false}
          animate={
            isHovered
              ? { x: -140, scale: 1.4, opacity: 0 }
              : { x: 0, scale: 1, opacity: 0.92 }
          }
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="text-[#0A0A0A] dark:text-[#FAFAFA]"
        >
          &lt;
        </motion.span>
        <motion.span
          initial={false}
          animate={
            isHovered
              ? { scale: 0.4, opacity: 0 }
              : { scale: 1, opacity: 0.92 }
          }
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="mx-1 text-[#1DACD6]"
        >
          /
        </motion.span>
        <motion.span
          initial={false}
          animate={
            isHovered
              ? { x: 140, scale: 1.4, opacity: 0 }
              : { x: 0, scale: 1, opacity: 0.92 }
          }
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="text-[#0A0A0A] dark:text-[#FAFAFA]"
        >
          &gt;
        </motion.span>
      </div>

      {/* Continuous live CLI stream filling the stage while hovered */}
      <motion.div
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.18 }}
        className="absolute inset-0 z-20 flex flex-col justify-end gap-[1.5px] overflow-hidden px-2 py-1 font-mono text-[9.5px] leading-[1.22]"
      >
        {cliHistory.map((item, idx) => {
          const isLatest = idx === cliHistory.length - 1;
          const colorClass =
            item.line.tone === "accent"
              ? "text-[#007BA7] dark:text-[#47C2E6]"
              : item.line.tone === "coral"
                ? "text-[#C44929] dark:text-[#E76F51]"
                : "text-[#0A0A0A] dark:text-[#E5E5E5]";

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className={`flex items-center gap-1 truncate font-medium ${colorClass}`}
            >
              {item.line.prompt ? (
                <span className="shrink-0 font-semibold text-[#1DACD6]">
                  {item.line.prompt}
                </span>
              ) : null}
              <span className="truncate">{item.line.text}</span>
              {isLatest ? (
                <span className="terminal-cursor-blink ml-0.5 inline-block h-[9px] w-[5px] shrink-0 bg-[#1DACD6]" />
              ) : null}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export interface ProfileTabsGridProps {
  skyGlass?: boolean;
}

export default function ProfileTabsGrid({
  skyGlass = false,
}: ProfileTabsGridProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>("posts");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const activeReels = REELS_SLOTS.filter((reel) => Boolean(reel.videoUrl.trim()));

  useEffect(() => {
    setMounted(true);
  }, []);

  const selectedPost = selectedSlug
    ? PINNED_POSTS.find((p) => p.slug === selectedSlug) ?? null
    : null;
  const selectedProject: ProjectCaseStudy | undefined = selectedSlug
    ? PROJECTS.find((p) => p.slug === selectedSlug)
    : undefined;

  useEffect(() => {
    if (!selectedSlug) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedSlug(null);
      }
    };

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("lenis:stop"));
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      window.dispatchEvent(new CustomEvent("lenis:start"));
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedSlug]);

  return (
    <section
      aria-label="Portfolio Feed"
      className="mx-auto mt-6 w-full max-w-4xl px-4 pb-20 transition-colors duration-200 sm:px-6"
    >
      <div
        className={`rounded-3xl border p-6 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 sm:p-8 ${
          skyGlass
            ? "liquid-glass-surface border-white/80 dark:border-white/20"
            : "border-transparent bg-transparent"
        }`}
      >
        {/* Tab bar */}
        <div
          role="tablist"
          aria-label="Profile sections"
          className={`flex items-center justify-center gap-10 border-b sm:gap-14 ${
            skyGlass
              ? "border-[#0B63B8]/15 dark:border-white/15"
              : "border-[#E5E5E5] dark:border-[#262626]"
          }`}
        >
          {TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${id}`}
                id={`tab-${id}`}
                onClick={() => setActiveTab(id)}
                className={`-mb-px inline-flex items-center gap-2 border-b-2 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black ${
                  isActive
                    ? "border-accent text-accent"
                    : skyGlass
                      ? "border-transparent text-[#2B3B48] hover:text-[#0A0A0A] dark:text-[#C8D6E0] dark:hover:text-[#FAFAFA]"
                      : "border-transparent text-[#666666] hover:text-[#0A0A0A] dark:text-[#A8A8A8] dark:hover:text-[#FAFAFA]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={isActive ? 2 : 1.75} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Posts panel (default) */}
        {activeTab === "posts" && (
          <div
            role="tabpanel"
            id="panel-posts"
            aria-labelledby="tab-posts"
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {PINNED_POSTS.map((post) => (
              <button
                key={post.slug}
                type="button"
                onClick={() => setSelectedSlug(post.slug)}
                onMouseEnter={() => setHoveredSlug(post.slug)}
                onMouseLeave={() =>
                  setHoveredSlug((curr) => (curr === post.slug ? null : curr))
                }
                onFocus={() => setHoveredSlug(post.slug)}
                onBlur={() =>
                  setHoveredSlug((curr) => (curr === post.slug ? null : curr))
                }
                className={`group flex flex-col overflow-hidden text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black ${
                  skyGlass
                    ? "liquid-glass-surface rounded-2xl border-white/80 hover:border-accent-border dark:border-white/20 dark:hover:border-accent-border"
                    : "rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] hover:border-accent-border dark:border-[#262626] dark:bg-[#121212] dark:hover:border-accent-border"
                }`}
              >
                {/* Subtle image-ready area */}
                <div
                  className={`relative flex aspect-[4/3] w-full flex-col justify-between border-b p-4 transition-colors duration-150 ${
                    skyGlass
                      ? "border-[#0B63B8]/10 bg-white/45 group-hover:bg-white/60 dark:border-white/15 dark:bg-white/[0.05] dark:group-hover:bg-white/[0.10]"
                      : "border-[#E5E5E5] bg-[#F5F5F5] group-hover:bg-[#EFEFEF] dark:border-[#262626] dark:bg-[#0A0A0A] dark:group-hover:bg-[#1A1A1A]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-accent-tint px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-accent">
                      {post.label}
                    </span>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border text-complement ${
                        skyGlass
                          ? "border-white/80 bg-white/70 dark:border-white/20 dark:bg-white/10"
                          : "border-[#E5E5E5] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#121212]"
                      }`}
                      aria-label="Pinned post"
                    >
                      <Pin className="h-3 w-3 rotate-45" strokeWidth={2} />
                    </span>
                  </div>

                  <div className="my-2 flex flex-1 items-center">
                    <ProofCardGraphic
                      slug={post.slug}
                      isHovered={hoveredSlug === post.slug}
                    />
                  </div>

                  <div className="mt-auto">
                    <p className="tabular-nums text-2xl font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
                      {post.stat}
                    </p>
                  </div>
                </div>

                {/* Card caption */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h2 className="text-[15px] font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
                      {post.title}
                    </h2>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        skyGlass
                          ? "text-[#2B3B48] dark:text-[#C8D6E0]"
                          : "text-[#666666] dark:text-[#A8A8A8]"
                      }`}
                    >
                      {post.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[11px] font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                    <span>View breakdown</span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent ${
                        skyGlass
                          ? "text-[#2B3B48] dark:text-[#C8D6E0]"
                          : "text-[#666666] dark:text-[#A8A8A8]"
                      }`}
                      strokeWidth={1.75}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Reels panel */}
        {activeTab === "reels" && (
          <div
            role="tabpanel"
            id="panel-reels"
            aria-labelledby="tab-reels"
            className="mt-8"
          >
            {activeReels.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-full border text-accent ${
                    skyGlass
                      ? "border-white/80 bg-white/60 dark:border-white/20 dark:bg-white/10"
                      : "border-[#E5E5E5] bg-[#FAFAFA] dark:border-[#262626] dark:bg-[#121212]"
                  }`}
                >
                  <Clapperboard className="h-7 w-7" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 text-base font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
                  No reels posted yet
                </h3>
                <p
                  className={`mt-1.5 text-sm ${
                    skyGlass
                      ? "text-[#2B3B48] dark:text-[#C8D6E0]"
                      : "text-[#666666] dark:text-[#A8A8A8]"
                  }`}
                >
                  Short-form reels will show up here soon.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {activeReels.map((reel) => (
                  <a
                    key={reel.id}
                    href={reel.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex aspect-[9/16] flex-col justify-between rounded-xl border border-[#E5E5E5] bg-[#0A0A0A] p-5 text-[#FFFFFF] transition-colors duration-150 hover:border-accent-border hover:bg-[#141414] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:border-[#262626] dark:bg-[#121212] dark:hover:border-accent-border dark:focus-visible:ring-offset-black"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#A3A3A3]">
                        Reel
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#A3A3A3] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-bright"
                        strokeWidth={1.75}
                      />
                    </div>

                    <div className="flex flex-col items-center gap-3 text-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FFFFFF]/30 bg-[#FFFFFF] text-[#0A0A0A] transition-transform duration-150 group-hover:scale-105">
                        <Play className="h-4 w-4 translate-x-[1px]" strokeWidth={2} />
                      </span>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold tracking-tight text-[#FAFAFA]">
                        {reel.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A8A8A8]">
                        {reel.caption}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Saved panel */}
        {activeTab === "saved" && (
          <div
            role="tabpanel"
            id="panel-saved"
            aria-labelledby="tab-saved"
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            {SAVED_LINKS.map(({ id, title, handle, subtitle, href, Icon }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col justify-between gap-6 p-6 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black ${
                  skyGlass
                    ? "liquid-glass-surface rounded-2xl border-white/80 hover:border-accent-border dark:border-white/20 dark:hover:border-accent-border"
                    : "rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] hover:border-accent-border dark:border-[#262626] dark:bg-[#121212] dark:hover:border-accent-border"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-tint text-accent">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent ${
                      skyGlass
                        ? "text-[#2B3B48] dark:text-[#C8D6E0]"
                        : "text-[#666666] dark:text-[#A8A8A8]"
                    }`}
                    strokeWidth={1.75}
                  />
                </div>

                <div>
                  <h3 className="text-base font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
                    {title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-accent">
                    {handle}
                  </p>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      skyGlass
                        ? "text-[#2B3B48] dark:text-[#C8D6E0]"
                        : "text-[#666666] dark:text-[#A8A8A8]"
                    }`}
                  >
                    {subtitle}
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Post detail modal overlay rendered via portal directly into document.body */}
      {mounted && selectedPost && selectedProject
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="post-modal-title"
              data-lenis-prevent
              onClick={() => setSelectedSlug(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A0A0A]/70 p-4 backdrop-blur-sm dark:bg-black/80 sm:p-6"
            >
              <div
                data-lenis-prevent
                onClick={(event) => event.stopPropagation()}
                className="relative grid max-h-[85vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-2xl border border-[#0A0A0A] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#121212] md:grid-cols-2"
              >
                {/* Close button */}
                <button
                  type="button"
                  onClick={() => setSelectedSlug(null)}
                  aria-label="Close modal"
                  className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] dark:border-[#262626] dark:bg-black dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA] dark:focus-visible:ring-[#FAFAFA]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>

                {/* Left visual/proof slot */}
                <div className="flex flex-col justify-between border-b border-[#E5E5E5] bg-[#F5F5F5] p-7 dark:border-[#262626] dark:bg-[#0A0A0A] md:border-b-0 md:border-r">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-accent-tint px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                      {selectedProject.category} · {selectedProject.year}
                    </span>
                    <Pin className="h-3.5 w-3.5 rotate-45 text-complement" strokeWidth={2} />
                  </div>

                  <div className="my-8 flex flex-col gap-6 md:my-0">
                    <ProofCardGraphic slug={selectedProject.slug} />
                    <div>
                      <p className="tabular-nums text-3xl font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-4xl">
                        {selectedPost.stat}
                      </p>
                      <p className="mt-2 text-sm text-[#666666] dark:text-[#A8A8A8]">
                        {selectedPost.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-accent-tint px-2.5 py-0.5 text-[11px] font-medium text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right breakdown */}
                <div className="flex flex-col justify-between p-7">
                  <div className="space-y-4">
                    <h2
                      id="post-modal-title"
                      className="pr-8 text-xl font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]"
                    >
                      {selectedProject.title}
                    </h2>

                    <div className="space-y-3 text-xs leading-relaxed">
                      <div>
                        <p className="font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#FAFAFA]">
                          Challenge
                        </p>
                        <p className="mt-1 text-[#666666] dark:text-[#A8A8A8]">
                          {selectedProject.challenge}
                        </p>
                      </div>

                      <div>
                        <p className="font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#FAFAFA]">
                          Approach
                        </p>
                        <p className="mt-1 text-[#666666] dark:text-[#A8A8A8]">
                          {selectedProject.approach}
                        </p>
                      </div>

                      <div>
                        <p className="font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#FAFAFA]">
                          Outcome
                        </p>
                        <p className="mt-1 text-[#666666] dark:text-[#A8A8A8]">
                          {selectedProject.outcome}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#E5E5E5] pt-4 dark:border-[#262626]">
                    <Link
                      href={`/work/${selectedProject.slug}`}
                      onClick={() => setSelectedSlug(null)}
                      className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent px-4 text-xs font-medium text-accent-fg transition-colors hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#121212]"
                    >
                      <span>Open full case study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </section>
  );
}
