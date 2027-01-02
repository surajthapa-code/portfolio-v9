import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";

export const metadata: Metadata = {
  title: "About",
  description:
    "Started early. Kept it simple. Marketing, creative strategy, and human psychology by Suraj.",
};

const HOW_I_WORK = [
  {
    title: "No bloated decks",
    description:
      "If an idea doesn't make sense in two lines, rewrite it.",
  },
  {
    title: "Proof first",
    description:
      "Small real results beat big hypothetical frameworks.",
  },
  {
    title: "Builder mindset",
    description:
      "Full-stack roots mean I figure things out and ship instead of over-theorizing.",
  },
] as const;

export default function AboutPage() {
  return (
    <PageTransition className="mx-auto max-w-4xl bg-[#FFFFFF] px-6 pt-36 pb-20 transition-colors duration-200 dark:bg-black sm:pt-44">
      <div className="border-b border-[#E5E5E5] pb-12 dark:border-[#262626]">
        <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-5xl">
          Started early. Kept it simple.
        </h1>

        <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-[#666666] dark:text-[#A8A8A8] sm:text-[17px]">
          <p>
            I started working online in Class 10 (2021). While most people were
            figuring out what tools to download, I was testing how attention
            actually works — why people stop scrolling, why they stay, and why
            they buy.
          </p>
          <p>
            Today I&apos;m a 2nd-year BCA student in Punjab, India. I grew a lot
            through coding — building full-stack websites and winning two
            college hackathons — and now my main focus sits at the intersection
            of marketing, creative strategy, and human psychology.
          </p>
          <p>
            Working across Instagram profiles for 5–6 brands taught me how
            scripting, human attention, psychology, content selection, and
            strategy work in the real world — not just in theory. I work best in
            lean teams where proof matters more than slides, shipping fast
            without waiting around. Right now I&apos;m focused on content
            strategy, organic growth, and contributing to sharp marketing teams.
          </p>
        </div>
      </div>

      <section className="pt-12">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-3xl">
            How I Work
          </h2>
        </div>

        <div className="mt-8 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5] dark:divide-[#262626] dark:border-[#262626]">
          {HOW_I_WORK.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-1 gap-2 py-6 transition-colors hover:border-accent-border sm:grid-cols-12 sm:items-baseline sm:gap-8"
            >
              <h3 className="text-base font-medium tracking-[-0.01em] text-[#0A0A0A] dark:text-[#FAFAFA] sm:col-span-4">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#666666] dark:text-[#A8A8A8] sm:col-span-8 sm:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
