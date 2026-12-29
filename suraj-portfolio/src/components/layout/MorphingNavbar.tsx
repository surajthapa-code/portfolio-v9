"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BotFace from "@/components/BotFace";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const MORPH_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 30,
  mass: 0.9,
};

export default function MorphingNavbar() {
  const pathname = usePathname();
  const { direction, isAtTop, scrollY } = useScrollDirection(6, 48);
  const [manualExpand, setManualExpand] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Expanded at top of page, when scrolling up, or while hovered/clicked.
  // Compacts into a 52x52 rounded-2xl box when scrolling down past 80px.
  const isCompact =
    !isAtTop && scrollY > 80 && direction === "down" && !manualExpand && !isHovered;

  useEffect(() => {
    if (direction === "up" || isAtTop) {
      setManualExpand(false);
    }
  }, [direction, isAtTop]);

  useEffect(() => {
    return () => {
      if (unlockTimer.current) clearTimeout(unlockTimer.current);
    };
  }, []);

  const handleExpandClick = () => {
    setManualExpand(true);
    if (unlockTimer.current) clearTimeout(unlockTimer.current);
    unlockTimer.current = setTimeout(() => setManualExpand(false), 2600);
  };

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-5 z-50 flex justify-center px-3">
      <motion.nav
        layout
        aria-label="Primary Navigation"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        animate={{
          borderRadius: isCompact ? 16 : 9999,
          backgroundColor: isCompact ? "#000000" : "rgba(255, 255, 255, 0.94)",
        }}
        transition={MORPH_SPRING}
        className={`pointer-events-auto relative flex h-[52px] items-center overflow-hidden border border-black shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur-md ${
          isCompact
            ? "w-[52px] justify-center px-0"
            : "w-full max-w-[540px] justify-between px-3 sm:px-4"
        }`}
      >
        {/* Full-box hit target when compact (tap/click to expand, keyboard accessible) */}
        {isCompact ? (
          <button
            type="button"
            onClick={handleExpandClick}
            aria-label="Expand navigation menu"
            aria-expanded={false}
            className="absolute inset-0 z-20 cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          />
        ) : null}

        {/* Brand cluster: BotFace stays continuously mounted and glides to dead-center */}
        <Link
          href="/"
          tabIndex={isCompact ? -1 : undefined}
          aria-hidden={isCompact ? true : undefined}
          className={`relative z-10 flex shrink-0 items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-black ${
            isCompact ? "gap-0" : "gap-2 pr-1"
          }`}
        >
          <motion.div
            layout
            transition={MORPH_SPRING}
            className="flex shrink-0 items-center justify-center"
          >
            <BotFace />
          </motion.div>
          <AnimatePresence initial={false} mode="popLayout">
            {!isCompact ? (
              <motion.span
                key="brand-text"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className="whitespace-nowrap text-sm font-semibold tracking-tight text-black"
              >
                {SITE_CONFIG.brandName}
              </motion.span>
            ) : null}
          </AnimatePresence>
        </Link>

        {/* Navigation links: fade and collapse out cleanly when compact */}
        <AnimatePresence initial={false} mode="popLayout">
          {!isCompact ? (
            <motion.div
              key="nav-links"
              layout
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="flex shrink-0 items-center gap-0.5 sm:gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      if (unlockTimer.current) clearTimeout(unlockTimer.current);
                      setManualExpand(false);
                    }}
                    className={`relative whitespace-nowrap rounded-full px-2 py-1.5 text-[11px] font-medium transition-colors sm:px-3.5 sm:text-[13px] ${
                      isActive
                        ? "text-white"
                        : "text-black/60 hover:bg-black/[0.06] hover:text-black"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-black"
                      />
                    )}
                    {item.label}
                  </Link>
                );
              })}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
