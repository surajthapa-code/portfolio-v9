"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { useScrollDirection } from "@/hooks/useScrollDirection";

export default function MorphingNavbar() {
  const pathname = usePathname();
  const { direction, isAtTop, scrollY } = useScrollDirection(6, 48);
  const [manualExpand, setManualExpand] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Derived compact state:
  // - Expanded at top of page, when scrolling up (finger top -> bottom), or while hovered/clicked
  // - Compacts smoothly into a 48x48 square box when scrolling down past 72px
  const isCompact =
    !isAtTop && scrollY > 72 && direction === "down" && !manualExpand && !isHovered;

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
    unlockTimer.current = setTimeout(() => setManualExpand(false), 1800);
  };

  return (
    <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-3 pointer-events-none">
      <motion.nav
        layout
        aria-label="Primary Navigation"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        animate={{
          width: isCompact ? 50 : 540,
          height: isCompact ? 50 : 54,
          borderRadius: isCompact ? 10 : 14,
          backgroundColor: isCompact ? "#000000" : "rgba(255, 255, 255, 0.92)",
        }}
        transition={{
          type: "spring",
          stiffness: 380,
          damping: 32,
          mass: 0.85,
        }}
        className="pointer-events-auto max-w-[calc(100vw-24px)] border border-black backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.08)] flex items-center justify-center overflow-hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isCompact ? (
            <motion.button
              key="compact-box"
              type="button"
              onClick={handleExpandClick}
              aria-label="Expand navigation menu"
              aria-expanded={false}
              initial={{ opacity: 0, scale: 0.72 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.72 }}
              transition={{ duration: 0.18 }}
              className="w-full h-full flex items-center justify-center text-white text-sm font-semibold tracking-tighter focus:outline-none"
            >
              {SITE_CONFIG.monogram}.
            </motion.button>
          ) : (
            <motion.div
              key="expanded-bar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="w-full px-3 sm:px-4 flex items-center justify-between gap-3"
            >
              <Link
                href="/"
                className="flex items-center gap-2 shrink-0 focus:outline-none"
              >
                <span className="w-6 h-6 bg-black text-white rounded flex items-center justify-center text-xs font-semibold tracking-tighter">
                  {SITE_CONFIG.monogram}
                </span>
                <span className="text-sm font-semibold tracking-tight text-black">
                  {SITE_CONFIG.brandName}
                </span>
              </Link>

              <div className="flex items-center gap-0.5 sm:gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`relative px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-neutral-600 hover:text-black hover:bg-neutral-100"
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
                          className="absolute inset-0 bg-black rounded-lg -z-10"
                        />
                      )}
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
