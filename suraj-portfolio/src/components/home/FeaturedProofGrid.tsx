import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ShowcaseSlotCard from "@/components/ui/ShowcaseSlotCard";
import { PROJECTS, SHOWCASE_SLOTS } from "@/data/projects";

export default function FeaturedProofGrid() {
  const featured = PROJECTS.slice(0, 3);

  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <SectionHeader
          eyebrow="Selected Proof"
          title="Work that moved real metrics"
        />
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-black border-b border-black pb-0.5 self-start sm:self-auto hover:opacity-70 transition-opacity"
        >
          <span>All Case Studies</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((p) => (
          <article
            key={p.slug}
            className="border border-neutral-200 rounded-xl p-6 flex flex-col justify-between bg-white hover:border-black transition-all hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-neutral-500 font-medium uppercase tracking-wider">
                <span>{p.category}</span>
                <span>{p.year}</span>
              </div>
              <div className="mt-4 inline-block text-xs font-semibold bg-neutral-100 text-black px-2.5 py-1 rounded border border-neutral-200">
                {p.metric}
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-black mt-4 leading-snug">
                {p.title}
              </h3>
              <p className="text-sm text-neutral-600 mt-2.5 leading-relaxed">
                {p.summary}
              </p>
            </div>
            <Link
              href={`/work/${p.slug}`}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-black hover:underline"
            >
              <span>Read full case study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-14 pt-12 border-t border-neutral-200">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Showcase Slots
        </span>
        <h3 className="text-lg font-semibold tracking-tight mt-1 mb-6">
          Space reserved for your Reels, screenshots &amp; new proof
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SHOWCASE_SLOTS.map((slot) => (
            <ShowcaseSlotCard key={slot.id} slot={slot} />
          ))}
        </div>
      </div>
    </section>
  );
}
