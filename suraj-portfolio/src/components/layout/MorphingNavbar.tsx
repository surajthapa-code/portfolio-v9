"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import BotFace from "@/components/BotFace";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const COMPACT_SIZE = 52;
const EXPANDED_MAX_WIDTH = 540;
const HORIZONTAL_MARGIN = 24;
const COMPACT_SCROLL_THRESHOLD = 90;
const EXPAND_SCROLL_TOP_OFFSET = 40;
const SCROLL_HYSTERESIS_PX = 16;
const TRANSITION_COOLDOWN_MS = 280;
const MANUAL_EXPAND_HOLD_MS = 2600;

const MORPH_TRANSITION = {
  duration: 0.32,
  ease: [0.22, 1, 0.36, 1] as const,
};

export default function MorphingNavbar() {
  const pathname = usePathname();
  const { direction, isAtTop, scrollY } = useScrollDirection(
    SCROLL_HYSTERESIS_PX,
    EXPAND_SCROLL_TOP_OFFSET
  );

  const [isCompact, setIsCompact] = useState(false);
  const [expandedWidth, setExpandedWidth] = useState(EXPANDED_MAX_WIDTH);
  const [manualExpand, setManualExpand] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isCompactRef = useRef(false);
  const lockUntilRef = useRef(0);
  const deferredTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const desiredCompactRef = useRef(false);

  // Measure target pixel width for crisp, deterministic container tweening
  useEffect(() => {
    const updateWidth = () => {
      setExpandedWidth(
        Math.min(EXPANDED_MAX_WIDTH, Math.max(280, window.innerWidth - HORIZONTAL_MARGIN))
      );
    };
    updateWidth();
    window.addEventListener("resize", updateWidth, { passive: true });
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const commitCompact = useCallback((nextCompact: boolean) => {
    if (deferredTimerRef.current) {
      clearTimeout(deferredTimerRef.current);
      deferredTimerRef.current = null;
    }

    if (nextCompact === isCompactRef.current) {
      return;
    }

    const now = performance.now();
    const remaining = lockUntilRef.current - now;

    if (remaining > 0) {
      deferredTimerRef.current = setTimeout(() => {
        deferredTimerRef.current = null;
        if (desiredCompactRef.current !== isCompactRef.current) {
          isCompactRef.current = desiredCompactRef.current;
          lockUntilRef.current = performance.now() + TRANSITION_COOLDOWN_MS;
          setIsCompact(desiredCompactRef.current);
        }
      }, remaining);
      return;
    }

    isCompactRef.current = nextCompact;
    lockUntilRef.current = now + TRANSITION_COOLDOWN_MS;
    setIsCompact(nextCompact);
  }, []);

  // Reset manual expand latch when user scrolls up or reaches top
  useEffect(() => {
    if (direction === "up" || isAtTop) {
      if (unlockTimerRef.current) {
        clearTimeout(unlockTimerRef.current);
        unlockTimerRef.current = null;
      }
      setManualExpand(false);
    }
  }, [direction, isAtTop]);

  // Decisive state machine: compute desired state and commit via cooldown lock
  useEffect(() => {
    const desiredCompact =
      !isAtTop &&
      scrollY > COMPACT_SCROLL_THRESHOLD &&
      direction === "down" &&
      !manualExpand &&
      !isHovered;

    desiredCompactRef.current = desiredCompact;
    commitCompact(desiredCompact);
  }, [commitCompact, direction, isAtTop, isHovered, manualExpand, scrollY]);

  useEffect(() => {
    return () => {
      if (deferredTimerRef.current) clearTimeout(deferredTimerRef.current);
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    };
  }, []);

  const handleExpandClick = () => {
    setManualExpand(true);
    desiredCompactRef.current = false;
    commitCompact(false);
    if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    unlockTimerRef.current = setTimeout(() => {
      unlockTimerRef.current = null;
      setManualExpand(false);
    }, MANUAL_EXPAND_HOLD_MS);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    desiredCompactRef.current = false;
    commitCompact(false);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // Asymmetric content fade:
  // - Compacting: vanish fast (0.12s) before the pill narrows past the text.
  // - Expanding: wait briefly (0.08s) for space to open, then fade in cleanly (0.18s).
  const contentTransition = isCompact
    ? { duration: 0.12, delay: 0, ease: [0.4, 0, 1, 1] as const }
    : { duration: 0.18, delay: 0.08, ease: [0, 0, 0.2, 1] as const };

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-5 z-50 flex justify-center px-3">
      <motion.nav
        aria-label="Primary Navigation"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        initial={false}
        animate={{
          width: isCompact ? COMPACT_SIZE : expandedWidth,
          height: COMPACT_SIZE,
          borderRadius: isCompact ? 16 : 26,
          backgroundColor: isCompact ? "#000000" : "rgba(255, 255, 255, 0.94)",
          paddingLeft: isCompact ? 11 : 14,
          paddingRight: isCompact ? 11 : 14,
        }}
        transition={MORPH_TRANSITION}
        className="pointer-events-auto relative flex items-center justify-between overflow-hidden border border-black shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur-md will-change-[width,border-radius,background-color]"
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

        {/* Brand cluster: BotFace stays crisp, unblurred, and aligned at all times */}
        <Link
          href="/"
          tabIndex={isCompact ? -1 : undefined}
          aria-hidden={isCompact ? true : undefined}
          className="relative z-10 flex shrink-0 items-center gap-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
        >
          <div className="flex shrink-0 items-center justify-center">
            <BotFace />
          </div>
          <motion.span
            initial={false}
            animate={{
              opacity: isCompact ? 0 : 1,
            }}
            transition={contentTransition}
            aria-hidden={isCompact}
            className={`whitespace-nowrap text-sm font-semibold tracking-tight text-black ${
              isCompact ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {SITE_CONFIG.brandName}
          </motion.span>
        </Link>

        {/* Navigation links: fade out before pill narrows, fade in after pill opens */}
        <motion.div
          initial={false}
          animate={{
            opacity: isCompact ? 0 : 1,
          }}
          transition={contentTransition}
          aria-hidden={isCompact}
          className={`flex shrink-0 items-center gap-0.5 overflow-hidden whitespace-nowrap sm:gap-1 ${
            isCompact ? "pointer-events-none" : "pointer-events-auto"
          }`}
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
                tabIndex={isCompact ? -1 : undefined}
                onClick={() => {
                  if (unlockTimerRef.current) {
                    clearTimeout(unlockTimerRef.current);
                    unlockTimerRef.current = null;
                  }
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
      </motion.nav>
    </header>
  );
}
