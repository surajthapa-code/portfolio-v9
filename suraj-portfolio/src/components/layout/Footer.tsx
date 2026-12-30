import Link from "next/link";

const FOOTER_LINKS = [
  {
    label: "60-sec Intro Video",
    href: "https://lnkd.in/p/eV8xwx79",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/socialsuraj_me",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/suraj-thapa-/",
  },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-[#E5E5E5] bg-[#FFFFFF] pb-16 md:pb-0 md:pl-[72px]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-[#0A0A0A]"
        >
          Suraj
        </Link>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#666666]">
          <a
            href="mailto:surajthapa7787@gmail.com"
            className="transition-colors hover:text-[#0A0A0A]"
          >
            surajthapa7787@gmail.com
          </a>
          {FOOTER_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#0A0A0A]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
