"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

const STEPS = [
  {
    id: "angle",
    label: "01 / Angle",
    description:
      "Most content gets skipped in 2 seconds. I start with what the viewer actually believes, then break that assumption.",
  },
  {
    id: "retention",
    label: "02 / Retention",
    description:
      "Views mean nothing if people drop off. I script in short spoken beats, test hooks, and cut dead air.",
  },
  {
    id: "builder-edge",
    label: "03 / Builder Edge",
    description:
      "Coming from full-stack web development and two college hackathon wins, I don't just pitch ideas — I understand how websites, products, and distribution actually fit together.",
  },
] as const;

export default function InteractiveAngleExplorer() {
  const [openId, setOpenId] = useState<string>(STEPS[0].id);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? "" : id));
  };

  return (
    <section className="border-b border-[#E5E5E5] bg-[#FFFFFF]">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
          How I connect the dots
        </h2>

        <div className="mt-10 border-t border-[#E5E5E5]">
          {STEPS.map((step) => {
            const isOpen = openId === step.id;

            return (
              <div key={step.id} className="border-b border-[#E5E5E5]">
                <button
                  type="button"
                  onClick={() => handleToggle(step.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between py-6 text-left transition-colors focus:outline-none focus-visible:underline"
                >
                  <span className="text-lg font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-xl">
                    {step.label}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] text-[#0A0A0A] transition-colors group-hover:border-[#0A0A0A]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key={`${step.id}-content`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[#666666] sm:text-base">
                        {step.description}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
