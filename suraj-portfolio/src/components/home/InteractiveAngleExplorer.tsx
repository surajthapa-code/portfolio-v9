"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { STRATEGY_PILLARS } from "@/data/site";

export default function InteractiveAngleExplorer() {
  const [activeId, setActiveId] = useState(STRATEGY_PILLARS[0].id);
  const selected =
    STRATEGY_PILLARS.find((p) => p.id === activeId) ?? STRATEGY_PILLARS[0];

  return (
    <section className="border-b border-neutral-200 bg-neutral-50/70">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeader
            eyebrow="Interactive Breakdown"
            title="How I approach content & growth"
          />
          <p className="text-xs text-neutral-500 max-w-xs">
            Select a pillar below to inspect the exact mental model behind the numbers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {STRATEGY_PILLARS.map((pillar) => {
              const isActive = pillar.id === selected.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`text-left p-5 rounded-xl border transition-all ${
                    isActive
                      ? "bg-black text-white border-black"
                      : "bg-white text-black border-neutral-200 hover:border-black"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-neutral-400">
                      {pillar.num}
                    </span>
                    <ArrowUpRight
                      className={`w-4 h-4 ${
                        isActive ? "text-white" : "text-neutral-400"
                      }`}
                    />
                  </div>
                  <div className="text-base font-semibold tracking-tight mt-2">
                    {pillar.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white border border-black rounded-xl p-7 sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4 mb-6">
                  <span className="text-xs font-mono text-neutral-500">
                    PILLAR {selected.num}
                  </span>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded bg-neutral-100 text-black border border-neutral-200">
                    {selected.proofTag}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-black">
                  {selected.title}
                </h3>
                <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
                  {selected.summary}
                </p>
                <ul className="mt-6 space-y-3">
                  {selected.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm text-neutral-800"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
