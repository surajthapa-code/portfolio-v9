"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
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
import Tooltip from "@/components/ui/Tooltip";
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
  const [isOverHeroSky, setIsOverHeroSky] = useState(pathname === "/");
  const [botEyesClosed, setBotEyesClosed] = useState(false);
  const botTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (botTimerRef.current) clearTimeout(botTimerRef.current);
    };
  }, []);

  const handleBotClick = () => {
    setBotEyesClosed(true);
    if (botTimerRef.current) clearTimeout(botTimerRef.current);
    botTimerRef.current = setTimeout(() => {
      setBotEyesClosed(false);
      botTimerRef.current = null;
    }, 750);
  };

  useEffect(() => {
    if (pathname !== "/") {
      setIsOverHeroSky(false);
      return;
    }

    const syncFromDom = () => {
      const attr = document.documentElement.dataset.heroSky;
      setIsOverHeroSky(attr !== "false");
    };

    syncFromDom();

    const handleHeroSkyChange = (event: Event) => {
      const custom = event as CustomEvent<boolean>;
      if (typeof custom.detail === "boolean") {
        setIsOverHeroSky(custom.detail);
      } else {
        syncFromDom();
      }
    };

    window.addEventListener("hero-sky-change", handleHeroSkyChange);
    return () => {
      window.removeEventListener("hero-sky-change", handleHeroSkyChange);
    };
  }, [pathname]);

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    (event.currentTarget as HTMLElement).blur();
  };

  const settingsActive = isRouteActive("/settings");

  return (
    <>
      {/* Zero-layout SVG displacement filter for subtle Liquid Glass edge refraction */}
      <svg
        className="pointer-events-none fixed h-0 w-0 overflow-hidden opacity-0"
        aria-hidden="true"
      >
        <defs>
          <filter
            id="liquid-glass-refract"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Desktop floating rounded Liquid Glass capsule */}
      <aside
        aria-label="Primary Navigation"
        onPointerEnter={() => setIsExpanded(true)}
        onMouseEnter={() => setIsExpanded(true)}
        onPointerLeave={() => setIsExpanded(false)}
        onMouseLeave={() => setIsExpanded(false)}
        className={`fixed bottom-3 left-3 top-3 z-50 hidden flex-col rounded-[24px] transition-all duration-300 ease-out md:flex ${
          isExpanded ? "w-[196px]" : "w-[64px]"
        } ${
          isOverHeroSky
            ? "liquid-glass-rail"
            : "border border-[#E5E5E5] bg-white/75 shadow-sm backdrop-blur-md dark:border-[#262626] dark:bg-[#0A0A0A]/75"
        }`}
      >
        {/* Top slot: interactive mouse-tracking BotFace with click-to-close-eyes reaction */}
        <div
          className={`flex h-[68px] shrink-0 items-center border-b px-2 transition-colors duration-300 ${
            isOverHeroSky
              ? "border-white/25 dark:border-white/15"
              : "border-[#E5E5E5] dark:border-[#262626]"
          }`}
        >
          <Tooltip
            content="Click me."
            side="bottom"
            align="left"
            className="w-full"
          >
            <button
              type="button"
              onClick={handleBotClick}
              aria-label={`Interact with ${SITE_CONFIG.brandName} mascot`}
              className="flex h-12 w-full items-center overflow-hidden rounded-2xl transition-transform duration-150 ease-out active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center transition-[filter] duration-300 ${
                  isOverHeroSky
                    ? "drop-shadow-[0_1px_4px_rgba(0,0,0,0.22)]"
                    : ""
                }`}
              >
                <BotFace isEyesClosed={botEyesClosed} />
              </span>
              <span
                className={`whitespace-nowrap pr-3 text-sm font-semibold tracking-tight transition-opacity duration-150 ease-out ${
                  isOverHeroSky
                    ? "text-white"
                    : "text-[#0A0A0A] dark:text-[#FAFAFA]"
                } ${isExpanded ? "opacity-100 delay-75" : "opacity-0"}`}
              >
                {SITE_CONFIG.brandName}
              </span>
            </button>
          </Tooltip>
        </div>

        {/* Navigation links */}
        <nav className="flex flex-1 flex-col gap-1.5 px-2 py-3.5">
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
                className={`relative flex h-11 w-full items-center overflow-hidden rounded-2xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright ${
                  isOverHeroSky
                    ? active
                      ? "bg-white text-[#007BA7] shadow-sm dark:text-[#0A0A0A]"
                      : "text-white hover:bg-white/15"
                    : active
                      ? "bg-accent-tint text-accent"
                      : "text-[#666666] hover:bg-[#0A0A0A]/[0.05] hover:text-[#0A0A0A] dark:text-[#A8A8A8] dark:hover:bg-[#121212] dark:hover:text-[#FAFAFA]"
                }`}
              >
                <span className="flex h-11 w-12 shrink-0 items-center justify-center">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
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
        <div
          className={`shrink-0 border-t px-2 py-3.5 transition-colors duration-300 ${
            isOverHeroSky
              ? "border-white/25 dark:border-white/15"
              : "border-[#E5E5E5] dark:border-[#262626]"
          }`}
        >
          <Link
            href="/settings"
            onClick={handleLinkClick}
            aria-current={settingsActive ? "page" : undefined}
            title="Settings"
            className={`relative flex h-11 w-full items-center overflow-hidden rounded-2xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright ${
              isOverHeroSky
                ? settingsActive
                  ? "bg-white text-[#007BA7] shadow-sm dark:text-[#0A0A0A]"
                  : "text-white hover:bg-white/15"
                : settingsActive
                  ? "bg-accent-tint text-accent"
                  : "text-[#666666] hover:bg-[#0A0A0A]/[0.05] hover:text-[#0A0A0A] dark:text-[#A8A8A8] dark:hover:bg-[#121212] dark:hover:text-[#FAFAFA]"
            }`}
          >
            <span className="flex h-11 w-12 shrink-0 items-center justify-center">
              <Settings className="h-[18px] w-[18px]" strokeWidth={1.85} />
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
        className={`fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around px-2 transition-all duration-300 ease-out md:hidden ${
          isOverHeroSky
            ? "liquid-glass-bar"
            : "border-t border-[#E5E5E5] bg-white/85 backdrop-blur-md dark:border-[#262626] dark:bg-black/85"
        }`}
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
              className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright ${
                isOverHeroSky
                  ? active
                    ? "bg-white text-[#007BA7] shadow-sm dark:text-[#0A0A0A]"
                    : "text-white hover:bg-white/15"
                  : active
                    ? "bg-accent-tint text-accent"
                    : "text-[#666666] hover:text-[#0A0A0A] dark:text-[#A8A8A8] dark:hover:text-[#FAFAFA]"
              }`}
            >
              <Icon className="h-[19px] w-[19px]" strokeWidth={1.85} />
            </Link>
          );
        })}
      </nav>
    </>
  );
}
