import Link from "next/link";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 mt-20 bg-white">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="w-5 h-5 bg-black text-white rounded-sm flex items-center justify-center text-[11px] font-semibold">
              {SITE_CONFIG.monogram}
            </span>
            <span className="text-sm font-semibold tracking-tight text-black">
              {SITE_CONFIG.brandName}
            </span>
          </Link>
          <p className="text-xs text-neutral-500 mt-2">
            Creative Strategy, Content Systems &amp; Growth — {SITE_CONFIG.location}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-neutral-600">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="hover:text-black transition-colors"
          >
            {SITE_CONFIG.email}
          </a>
          {SOCIAL_LINKS.slice(0, 3).map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
