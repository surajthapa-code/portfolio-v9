"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Home,
  Mail,
  Settings,
  User,
  type LucideIcon,
} from "lucide-react";
import BotFace from "@/components/BotFace";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";

const ICON_BY_HREF: Record<string, LucideIcon> = {
  "/": Home,
  "/work": Briefcase,
  "/about": User,
  "/contact": Mail,
};

const MOBILE_NAV_ITEMS = [
  ...NAV_ITEMS,
  { label: "Settings", href: "/settings" },
] as const;

export default function LeftRailNav() {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(false);

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    (event.currentTarget as HTMLElement).blur();
  };

  const settingsActive = isRouteActive("/settings");

  return (
    <>
      {/* Desktop fixed left rail */}
      <aside
        aria-label="Primary Navigation"
        onPointerEnter={() => setIsExpanded(true)}
        onMouseEnter={() => setIsExpanded(true)}
        onPointerLeave={() => setIsExpanded(false)}
        onMouseLeave={() => setIsExpanded(false)}
        className={`fixed inset-y-0 left-0 z-50 hidden flex-col overflow-hidden border-r border-[#E5E5E5] bg-[#FFFFFF] transition-[width,background-color,border-color] duration-200 ease-out dark:border-[#262626] dark:bg-black md:flex ${
          isExpanded ? "w-[200px]" : "w-[72px]"
        }`}
      >
        {/* Top slot: mouse-tracking BotFace linking home */}
        <div className="flex h-[72px] shrink-0 items-center border-b border-[#E5E5E5] px-3 transition-colors duration-200 dark:border-[#262626]">
          <Link
            href="/"
            onClick={handleLinkClick}
            aria-label={`${SITE_CONFIG.brandName} Home`}
            className="flex h-12 w-full items-center overflow-hidden rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] dark:focus-visible:ring-[#FAFAFA]"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center">
              <BotFace />
            </span>
            <span
              className={`whitespace-nowrap pr-3 text-sm font-semibold tracking-tight text-[#0A0A0A] transition-opacity duration-150 ease-out dark:text-[#FAFAFA] ${
                isExpanded ? "opacity-100 delay-75" : "opacity-0"
              }`}
            >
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
                onClick={handleLinkClick}
                aria-current={active ? "page" : undefined}
                title={item.label}
                className={`relative flex h-11 w-full items-center overflow-hidden rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright ${
                  active
                    ? "bg-accent-tint text-accent"
                    : "text-[#666666] hover:bg-[#0A0A0A]/[0.05] hover:text-[#0A0A0A] dark:text-[#A8A8A8] dark:hover:bg-[#121212] dark:hover:text-[#FAFAFA]"
                }`}
              >
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-2 left-0 w-[2px] rounded-r-full bg-accent"
                  />
                ) : null}
                <span className="flex h-11 w-12 shrink-0 items-center justify-center">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </span>
                <span
                  className={`whitespace-nowrap pr-3 text-[13px] font-medium transition-opacity duration-150 ease-out ${
                    isExpanded ? "opacity-100 delay-75" : "opacity-0"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom-pinned Settings item */}
        <div className="shrink-0 border-t border-[#E5E5E5] px-3 py-4 transition-colors duration-200 dark:border-[#262626]">
          <Link
            href="/settings"
            onClick={handleLinkClick}
            aria-current={settingsActive ? "page" : undefined}
            title="Settings"
            className={`relative flex h-11 w-full items-center overflow-hidden rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright ${
              settingsActive
                ? "bg-accent-tint text-accent"
                : "text-[#666666] hover:bg-[#0A0A0A]/[0.05] hover:text-[#0A0A0A] dark:text-[#A8A8A8] dark:hover:bg-[#121212] dark:hover:text-[#FAFAFA]"
            }`}
          >
            {settingsActive ? (
              <span
                aria-hidden="true"
                className="absolute inset-y-2 left-0 w-[2px] rounded-r-full bg-accent"
              />
            ) : null}
            <span className="flex h-11 w-12 shrink-0 items-center justify-center">
              <Settings className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </span>
            <span
              className={`whitespace-nowrap pr-3 text-[13px] font-medium transition-opacity duration-150 ease-out ${
                isExpanded ? "opacity-100 delay-75" : "opacity-0"
              }`}
            >
              Settings
            </span>
          </Link>
        </div>
      </aside>

      {/* Mobile fixed bottom bar */}
      <nav
        aria-label="Primary Navigation"
        className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-[#E5E5E5] bg-[#FFFFFF] px-2 transition-colors duration-200 dark:border-[#262626] dark:bg-black md:hidden"
      >
        {MOBILE_NAV_ITEMS.map((item) => {
          const Icon =
            item.href === "/settings"
              ? Settings
              : ICON_BY_HREF[item.href] ?? Home;
          const active = isRouteActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright ${
                active
                  ? "bg-accent-tint text-accent"
                  : "text-[#666666] hover:text-[#0A0A0A] dark:text-[#A8A8A8] dark:hover:text-[#FAFAFA]"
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
