"use client";

import { useEffect, useRef } from "react";

export interface BotFaceProps {
  className?: string;
  label?: string;
}

const MAX_OFFSET_X = 4;
const MAX_OFFSET_Y = 3;
const EASE_DISTANCE = 80;
const LERP_FACTOR = 0.28;

export function BotFace({ className = "", label }: BotFaceProps) {
  const headRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const applyTransform = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * LERP_FACTOR;
      currentY += dy * LERP_FACTOR;

      const settled = Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01;
      if (settled) {
        currentX = targetX;
        currentY = targetY;
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }

      if (!settled) {
        rafId = window.requestAnimationFrame(applyTransform);
      } else {
        rafId = null;
      }
    };

    const scheduleFrame = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyTransform);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const headEl = headRef.current;
      if (!headEl) return;

      const rect = headEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;
      const distance = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      const intensity = Math.min(1, distance / EASE_DISTANCE);

      targetX = Math.cos(angle) * MAX_OFFSET_X * intensity;
      targetY = Math.sin(angle) * MAX_OFFSET_Y * intensity;

      scheduleFrame();
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
      scheduleFrame();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      className={`group relative inline-flex h-7 w-7 shrink-0 select-none items-end justify-center ${className}`.trim()}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {/* Left ear — deeper warm terracotta gradient for subtle depth */}
      <div
        className="absolute left-[4px] top-[2px] z-0 h-[8px] w-[7px] -rotate-[18deg] rounded-t-full border border-[#9E351A]/60 shadow-[inset_0_1px_1px_rgba(255,210,192,0.45)] transition-transform duration-200 ease-out group-hover:-translate-y-[0.5px] group-hover:-rotate-[24deg] dark:border-[#FF9A76]/30"
        style={{
          background: "linear-gradient(160deg, #E76F51 0%, #B83E1E 100%)",
        }}
        aria-hidden="true"
      />

      {/* Right ear — deeper warm terracotta gradient for subtle depth */}
      <div
        className="absolute right-[4px] top-[2px] z-0 h-[8px] w-[7px] rotate-[18deg] rounded-t-full border border-[#9E351A]/60 shadow-[inset_0_1px_1px_rgba(255,210,192,0.45)] transition-transform duration-200 ease-out group-hover:-translate-y-[0.5px] group-hover:rotate-[24deg] dark:border-[#FF9A76]/30"
        style={{
          background: "linear-gradient(160deg, #E76F51 0%, #B83E1E 100%)",
        }}
        aria-hidden="true"
      />

      {/* Rounded head shell — 3-tone dimensional Warm Coral-Orange */}
      <div
        ref={headRef}
        className="relative z-10 flex h-[21px] w-[26px] items-center justify-center overflow-hidden rounded-[9.5px] border border-[#B84021]/60 shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.45),inset_0_-2px_3px_rgba(115,26,8,0.32),0_4px_12px_rgba(231,111,81,0.28),0_1px_2px_rgba(0,0,0,0.14)] transition-[transform,box-shadow] duration-200 ease-out group-hover:scale-[1.04] group-hover:shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.5),inset_0_-2px_3px_rgba(115,26,8,0.32),0_6px_16px_rgba(231,111,81,0.38),0_2px_4px_rgba(0,0,0,0.16)] dark:border-[#FF9A76]/35"
        style={{
          background:
            "linear-gradient(145deg, #FF9A76 0%, #E76F51 48%, #C44929 100%)",
        }}
        aria-hidden="true"
      >
        {/* Eye-track wrapper receives cursor translation directly via rAF */}
        <div ref={trackRef} className="will-change-transform">
          {/* Inner wrapper handles hover scale separately from cursor tracking and blink scaleY */}
          <div className="flex items-center gap-[5px] transition-transform duration-200 ease-out group-hover:scale-[1.08]">
            <div className="bot-face-eye relative h-[7px] w-[3.5px] rounded-full bg-[#140C09]">
              <span
                aria-hidden="true"
                className="absolute left-[0.5px] top-[1px] h-[2px] w-[2px] rounded-full bg-white/95"
              />
            </div>
            <div className="bot-face-eye relative h-[7px] w-[3.5px] rounded-full bg-[#140C09]">
              <span
                aria-hidden="true"
                className="absolute left-[0.5px] top-[1px] h-[2px] w-[2px] rounded-full bg-white/95"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BotFace;
