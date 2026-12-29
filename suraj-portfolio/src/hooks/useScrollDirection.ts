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
export function useScrollDirection(threshold = 16, topOffset = 40): ScrollState {
  const [state, setState] = useState<ScrollState>({
    scrollY: 0,
    direction: "up",
    isAtTop: true,
  });

  const anchorY = useRef(0);
  const currentDirection = useRef<"up" | "down">("up");
  const currentIsAtTop = useRef(true);
  const ticking = useRef(false);

  useEffect(() => {
    const initialY = Math.max(0, window.scrollY);
    anchorY.current = initialY;
    const initialAtTop = initialY < topOffset;
    currentIsAtTop.current = initialAtTop;
    currentDirection.current = "up";

    setState({
      scrollY: initialY,
      direction: "up",
      isAtTop: initialAtTop,
    });

    const update = () => {
      const currentY = Math.max(0, window.scrollY);
      const isAtTop = currentY < topOffset;

      if (isAtTop) {
        anchorY.current = currentY;
        if (!currentIsAtTop.current || currentDirection.current !== "up") {
          currentIsAtTop.current = true;
          currentDirection.current = "up";
          setState({ scrollY: currentY, direction: "up", isAtTop: true });
        }
        ticking.current = false;
        return;
      }

      const delta = currentY - anchorY.current;

      // Advance the anchor when continuing in the same direction so any
      // subsequent reversal must overcome the full hysteresis threshold.
      if (currentIsAtTop.current) {
        if (Math.abs(delta) >= threshold) {
          const nextDirection = delta > 0 ? "down" : "up";
          currentIsAtTop.current = false;
          currentDirection.current = nextDirection;
          anchorY.current = currentY;
          setState({ scrollY: currentY, direction: nextDirection, isAtTop: false });
        }
      } else if (currentDirection.current === "down") {
        if (delta > 0) {
          anchorY.current = currentY;
          setState((prev) =>
            Math.abs(prev.scrollY - currentY) >= threshold
              ? { scrollY: currentY, direction: "down", isAtTop: false }
              : prev
          );
        } else if (delta <= -threshold) {
          currentDirection.current = "up";
          anchorY.current = currentY;
          setState({ scrollY: currentY, direction: "up", isAtTop: false });
        }
      } else {
        if (delta < 0) {
          anchorY.current = currentY;
          setState((prev) =>
            Math.abs(prev.scrollY - currentY) >= threshold
              ? { scrollY: currentY, direction: "up", isAtTop: false }
              : prev
          );
        } else if (delta >= threshold) {
          currentDirection.current = "down";
          anchorY.current = currentY;
          setState({ scrollY: currentY, direction: "down", isAtTop: false });
        }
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
