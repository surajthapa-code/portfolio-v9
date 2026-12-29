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
      {/* Filter Pills with Framer Motion layoutId */}
      <div className="flex flex-wrap items-center gap-2 mt-8">
        {PROJECT_CATEGORIES.map((category) => {
          const active = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`relative px-4 py-2 rounded-lg text-xs font-medium border transition-colors ${
                active
                  ? "text-white border-black"
                  : "bg-white text-neutral-700 border-neutral-200 hover:border-black"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="workFilterPill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-black rounded-lg -z-10"
                />
              )}
              {category}
            </button>
          );
        })}
      </div>

      {/* Animated Case Study List */}
      <div className="mt-10 space-y-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.article
              layout
              key={p.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.28 }}
              className="border border-neutral-200 hover:border-black rounded-xl bg-white transition-colors p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    {p.category}
                  </span>
                  <span className="text-neutral-300">·</span>
                  <span className="text-xs font-mono text-neutral-500">
                    {p.year}
                  </span>
                </div>
                <span className="text-xs font-semibold bg-neutral-100 text-black px-3 py-1 rounded border border-neutral-200">
                  {p.metric}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-black mt-4">
                {p.title}
              </h2>
              <p className="text-sm text-neutral-600 mt-2.5 leading-relaxed max-w-3xl">
                {p.summary}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-1 rounded border border-neutral-200 text-neutral-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/work/${p.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-black border border-black px-3.5 py-2 rounded-lg hover:bg-black hover:text-white transition-colors"
                >
                  <span>Open Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Reserved Slot for Future Proof */}
      <div className="mt-10 border border-dashed border-neutral-300 rounded-xl p-8 text-center bg-neutral-50/50">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-neutral-300 bg-white mb-3">
          <Plus className="w-5 h-5 text-black" />
        </div>
        <h3 className="text-base font-semibold text-black">
          Add Your Next Case Study or Proof
        </h3>
        <p className="text-xs text-neutral-500 mt-1.5 max-w-md mx-auto">
          Append a new object to <code className="bg-neutral-200/70 px-1.5 py-0.5 rounded">PROJECTS</code> in{" "}
          <code className="bg-neutral-200/70 px-1.5 py-0.5 rounded">src/data/projects.ts</code> and its dedicated page at{" "}
          <code className="bg-neutral-200/70 px-1.5 py-0.5 rounded">/work/[slug]</code> generates automatically.
        </p>
      </div>
    </div>
  );
}
