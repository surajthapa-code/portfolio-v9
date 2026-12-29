"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollState {
  scrollY: number;
  direction: "up" | "down";
  isAtTop: boolean;
}

/**
 * High-precision, rAF-throttled scroll direction hook with hysteresis.
 * - `direction === "down"`: user is scrolling down through the page (finger bottom -> top, scrollY increasing).
 * - `direction === "up"`: user is scrolling back up toward top (finger top -> bottom, scrollY decreasing).
 */
export function useScrollDirection(threshold = 6, topOffset = 48): ScrollState {
  const [state, setState] = useState<ScrollState>({
    scrollY: 0,
    direction: "up",
    isAtTop: true,
  });

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const update = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollY.current;
      const isAtTop = currentY < topOffset;

      if (isAtTop) {
        setState({ scrollY: currentY, direction: "up", isAtTop: true });
        lastScrollY.current = currentY;
      } else if (Math.abs(delta) >= threshold) {
        setState({
          scrollY: currentY,
          direction: delta > 0 ? "down" : "up",
          isAtTop: false,
        });
        lastScrollY.current = currentY;
      }

      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(update);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold, topOffset]);

  return state;
}
