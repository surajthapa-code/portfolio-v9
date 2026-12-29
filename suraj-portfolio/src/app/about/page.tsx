import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import { ABOUT_BIO, CAPABILITIES, TIMELINE } from "@/data/about";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Suraj — marketing-first creative strategist with a Computer Science foundation.",
};

export default function AboutPage() {
  return (
    <PageTransition className="pt-36 pb-16 max-w-5xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-neutral-200 pb-14">
        <div className="lg:col-span-7">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
            About {SITE_CONFIG.brandName}
          </span>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] leading-[1.06] mt-3">
            Marketing-first mind with a technical edge.
          </h1>
          <div className="mt-6 space-y-4 text-base text-neutral-600 leading-relaxed">
            {ABOUT_BIO.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Portrait Photo Slot */}
        <div className="lg:col-span-5">
          <div className="border border-dashed border-neutral-300 rounded-2xl bg-neutral-50 p-8 h-full min-h-[300px] flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full border border-black bg-white flex items-center justify-center text-xl font-semibold tracking-tighter mb-4">
              {SITE_CONFIG.monogram}
            </div>
            <div className="text-sm font-semibold text-black">
              Portrait Photo Slot
            </div>
            <p className="text-xs text-neutral-500 mt-1.5 max-w-[220px]">
              Drop a high-contrast black &amp; white portrait in{" "}
              <code className="bg-neutral-200/70 px-1 rounded">
                public/suraj.jpg
              </code>
              .
            </p>
            <div className="mt-6 pt-5 border-t border-neutral-200 w-full flex flex-col gap-1.5 text-xs text-neutral-600">
              <div>
                <span className="text-black font-medium">Base:</span>{" "}
                {SITE_CONFIG.location}
              </div>
              <div>
                <span className="text-black font-medium">Languages:</span>{" "}
                English, Hindi
              </div>
              <div>
                <span className="text-black font-medium">Studio:</span>{" "}
                {SITE_CONFIG.studioName}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Journey Timeline */}
      <section className="py-14 border-b border-neutral-200">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Journey
        </span>
        <h2 className="text-2xl font-semibold tracking-tight mt-2 mb-8">
          Timeline
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIMELINE.map((item) => (
            <div
              key={item.year}
              className="border border-neutral-200 rounded-xl p-6 bg-white"
            >
              <div className="text-xs font-mono font-semibold text-black bg-neutral-100 inline-block px-2.5 py-1 rounded border border-neutral-200">
                {item.year}
              </div>
              <h3 className="text-base font-semibold text-black mt-4">
                {item.title}
              </h3>
              <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="pt-14">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Capabilities
        </span>
        <h2 className="text-2xl font-semibold tracking-tight mt-2 mb-8">
          What I bring to a team or brand
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map((c) => (
            <div
              key={c.title}
              className="border border-neutral-200 rounded-xl p-6 bg-white hover:border-black transition-colors"
            >
              <h3 className="text-sm font-semibold text-black">{c.title}</h3>
              <p className="text-xs text-neutral-600 mt-2 leading-relaxed">
                {c.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
