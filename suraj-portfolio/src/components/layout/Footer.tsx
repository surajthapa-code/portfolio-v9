"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getContactEmail } from "@/lib/contactEmail";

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
  const pathname = usePathname();
  const [skyGlass, setSkyGlass] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    setEmail(getContactEmail());
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setSkyGlass(false);
      return;
    }

    const sync = () => {
      setSkyGlass(document.documentElement.dataset.profileSkyGlass === "true");
    };

    sync();
    window.addEventListener("hero-sky-change", sync);
    return () => window.removeEventListener("hero-sky-change", sync);
  }, [pathname]);

  return (
    <footer
      className={`relative z-10 border-t pb-16 transition-colors duration-200 md:pb-0 md:pl-[88px] ${
        skyGlass
          ? "border-white/50 bg-white/60 backdrop-blur-[12px] backdrop-saturate-[150%] dark:border-white/15 dark:bg-[#040D14]/65"
          : "border-[#E5E5E5] bg-[#FFFFFF] dark:border-[#262626] dark:bg-black"
      }`}
    >
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]"
        >
          Suraj
        </Link>

        <div
          className={`flex flex-wrap items-center gap-6 text-xs font-medium ${
            skyGlass
              ? "text-[#2B3B48] dark:text-[#C8D6E0]"
              : "text-[#666666] dark:text-[#A8A8A8]"
          }`}
        >
          {email ? (
            <a
              href={`mailto:${email}`}
              className="transition-colors hover:text-[#0A0A0A] dark:hover:text-[#FAFAFA]"
            >
              {email}
            </a>
          ) : (
            <Link
              href="/contact"
              className="transition-colors hover:text-[#0A0A0A] dark:hover:text-[#FAFAFA]"
            >
              Email
            </Link>
          )}
          {FOOTER_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#0A0A0A] dark:hover:text-[#FAFAFA]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
