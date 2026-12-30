"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Home, Mail, User, type LucideIcon } from "lucide-react";
import BotFace from "@/components/BotFace";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";

const ICON_BY_HREF: Record<string, LucideIcon> = {
  "/": Home,
  "/work": Briefcase,
  "/about": User,
  "/contact": Mail,
};

export default function LeftRailNav() {
  const pathname = usePathname();

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Desktop fixed left rail */}
      <aside
        aria-label="Primary Navigation"
        className="group/rail fixed inset-y-0 left-0 z-50 hidden w-[72px] flex-col overflow-hidden border-r border-[#E5E5E5] bg-[#FFFFFF] transition-[width] duration-200 ease-out hover:w-[200px] focus-within:w-[200px] md:flex"
      >
        {/* Top slot: mouse-tracking BotFace linking home */}
        <div className="flex h-[72px] shrink-0 items-center border-b border-[#E5E5E5] px-3">
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.brandName} Home`}
            className="flex h-12 w-full items-center overflow-hidden rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center">
              <BotFace />
            </span>
            <span className="whitespace-nowrap pr-3 text-sm font-semibold tracking-tight text-[#0A0A0A] opacity-0 transition-opacity duration-150 ease-out group-hover/rail:opacity-100 group-hover/rail:delay-75 group-focus-within/rail:opacity-100">
              {SITE_CONFIG.brandName}
            </span>
          </Link>
        </div>

        {/* Navigation links */}
        <nav className="flex flex-1 flex-col gap-1.5 px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = ICON_BY_HREF[item.href] ?? Home;
            const active = isRouteActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                title={item.label}
                className={`flex h-11 w-full items-center overflow-hidden rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] ${
                  active
                    ? "bg-[#0A0A0A] text-[#FFFFFF]"
                    : "text-[#666666] hover:bg-[#0A0A0A]/[0.05] hover:text-[#0A0A0A]"
                }`}
              >
                <span className="flex h-11 w-12 shrink-0 items-center justify-center">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </span>
                <span className="whitespace-nowrap pr-3 text-[13px] font-medium opacity-0 transition-opacity duration-150 ease-out group-hover/rail:opacity-100 group-hover/rail:delay-75 group-focus-within/rail:opacity-100">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile fixed bottom bar */}
      <nav
        aria-label="Primary Navigation"
        className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-[#E5E5E5] bg-[#FFFFFF] px-2 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = ICON_BY_HREF[item.href] ?? Home;
          const active = isRouteActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className={`flex h-11 w-12 items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] ${
                active
                  ? "bg-[#0A0A0A] text-[#FFFFFF]"
                  : "text-[#666666] hover:text-[#0A0A0A]"
              }`}
            >
              <Icon className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </Link>
          );
        })}
      </nav>
    </>
  );
}
