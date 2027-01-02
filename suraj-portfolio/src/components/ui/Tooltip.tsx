"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface TooltipProps {
  content: string;
  children: ReactNode;
  side?: "top" | "bottom";
  align?: "center" | "left" | "right";
  className?: string;
  /** Optional controlled open state (e.g., for one-time auto-reveal) */
  forceOpen?: boolean;
}

const SHOW_DELAY_MS = 120;

export default function Tooltip({
  content,
  children,
  side = "top",
  align = "center",
  className = "",
  forceOpen = false,
}: TooltipProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);
  const [hoverOpen, setHoverOpen] = useState(false);

  const open = forceOpen || hoverOpen;

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsCoarsePointer(window.matchMedia("(pointer: coarse)").matches);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleEnter = () => {
    if (isCoarsePointer) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setHoverOpen(true);
    }, SHOW_DELAY_MS);
  };

  const handleLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setHoverOpen(false);
  };

  const positionClass =
    side === "top"
      ? align === "right"
        ? "bottom-full right-0 mb-2.5"
        : align === "left"
          ? "bottom-full left-0 mb-2"
          : "bottom-full left-1/2 -translate-x-1/2 mb-2"
      : align === "right"
        ? "top-full right-0 mt-2.5"
        : align === "left"
          ? "top-full left-0 mt-2"
          : "top-full left-1/2 -translate-x-1/2 mt-2";

  return (
    <span
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      className={`relative inline-flex ${className}`.trim()}
    >
      {children}

      {!isCoarsePointer ? (
        <AnimatePresence>
          {open ? (
            <motion.span
              role="tooltip"
              initial={{
                opacity: 0,
                y: side === "top" ? 4 : -4,
              }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: side === "top" ? 3 : -3,
              }}
              transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className={`pointer-events-none absolute z-[80] inline-flex w-max select-none items-center whitespace-nowrap rounded-xl bg-[#0A0A0A] px-3.5 py-2 text-xs font-medium leading-snug text-white shadow-lg backdrop-blur-md dark:border dark:border-[#2A2A2A] dark:bg-[#1A1A1A] dark:text-[#FAFAFA] ${positionClass}`}
            >
              {content}
            </motion.span>
          ) : null}
        </AnimatePresence>
      ) : null}
    </span>
  );
}
