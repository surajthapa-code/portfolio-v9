import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const PROOF_ROWS = [
  {
    slug: "local-retail-zero-to-sales",
    title: "01 · Retail B2C Launch",
    description:
      "Zero online presence to 600+ followers and real sales in 3 weeks.",
  },
  {
    slug: "youtube-45k-growth",
    title: "02 · Creator Channels & Reach",
    description:
      "45K+ YouTube subscribers and 1.5M+ organic Instagram views across tested formats.",
  },
  {
    slug: "full-stack-and-hackathons",
    title: "03 · Full-Stack Web Builds & 2× Hackathon Wins",
    description:
      "Built full-stack websites and won first prize in two college hackathons.",
  },
] as const;

export default function FeaturedProofGrid() {
  return (
    <section className="bg-[#FFFFFF]">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <div className="border-t border-[#E5E5E5]">
          {PROOF_ROWS.map((row) => (
            <Link
              key={row.slug}
              href={`/work/${row.slug}`}
              className="group flex flex-col justify-between gap-3 border-b border-[#E5E5E5] py-7 transition-colors hover:border-[#0A0A0A] sm:flex-row sm:items-center sm:gap-8"
            >
              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-8">
                <span className="w-64 shrink-0 text-base font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-lg">
                  {row.title}
                </span>
                <p className="max-w-xl text-sm leading-relaxed text-[#666666] transition-colors group-hover:text-[#0A0A0A] sm:text-[15px]">
                  {row.description}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#666666] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0A0A0A]" />
            </Link>
          ))}
        </div>

        <p className="mt-16 text-sm leading-relaxed text-[#666666]">
          Currently focused on short-form content strategy, organic growth, and
          working with teams that care about real attention over vanity posts.
        </p>
      </div>
    </section>
  );
}
