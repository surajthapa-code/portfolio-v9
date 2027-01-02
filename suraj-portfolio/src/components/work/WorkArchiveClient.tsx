"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";

export default function WorkArchiveClient() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Working Filter Tabs */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {PROJECT_CATEGORIES.map((category) => {
          const active = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`relative rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                active
                  ? "border-accent text-accent-fg"
                  : "border-[#E5E5E5] bg-[#FFFFFF] text-[#666666] hover:border-accent-border hover:text-accent dark:border-[#262626] dark:bg-[#121212] dark:text-[#A8A8A8] dark:hover:border-accent-border dark:hover:text-accent"
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="workFilterPill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 z-0 rounded-full bg-accent"
                />
              ) : null}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Proof Entries */}
      <div className="mt-10 border-t border-[#E5E5E5] dark:border-[#262626]">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.article
              layout
              key={p.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="group border-b border-[#E5E5E5] py-8 transition-colors hover:border-accent-border dark:border-[#262626] dark:hover:border-accent-border"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-accent-tint px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                    {p.category}
                  </span>
                  <span className="text-[#E5E5E5] dark:text-[#262626]">·</span>
                  <span className="text-xs font-mono text-[#666666] dark:text-[#A8A8A8]">
                    {p.year}
                  </span>
                </div>
                <span className="text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                  {p.metric}
                </span>
              </div>

              <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-2xl">
                    {p.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#666666] dark:text-[#A8A8A8]">
                    {p.summary}
                  </p>
                </div>

                <Link
                  href={`/work/${p.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#E5E5E5] px-4 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:border-accent hover:bg-accent hover:text-accent-fg dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-accent dark:hover:bg-accent dark:hover:text-accent-fg sm:self-auto"
                >
                  <span>Read breakdown</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Future Proof Placeholder Card */}
      <div className="mt-10 rounded-2xl border border-dashed border-[#E5E5E5] bg-[#FFFFFF] px-6 py-10 text-center dark:border-[#262626] dark:bg-[#121212]">
        <div className="mx-auto mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E5] text-[#0A0A0A] dark:border-[#262626] dark:text-[#FAFAFA]">
          <Plus className="h-4 w-4" />
        </div>
        <h3 className="text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
          Next proof goes here
        </h3>
      </div>
    </div>
  );
}
