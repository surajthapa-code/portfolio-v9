"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useTheme } from "@/components/layout/ThemeProvider";

/** Deterministic 2D hash returning 0..1 */
function hash2(ix: number, iy: number, seed: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/** Smooth 2D value noise returning 0..1 */
function valueNoise2D(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;

  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);

  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/** 4-octave fractal Brownian motion (fBM) returning ~0..1 */
function fbm2D(x: number, y: number, seed: number): number {
  let sum = 0;
  let amp = 0.52;
  let freq = 1;
  let norm = 0;

  for (let i = 0; i < 4; i += 1) {
    sum += valueNoise2D(x * freq, y * freq, seed + i * 31) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.04;
  }

  return sum / norm;
}

/** Smoothstep helper */
function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Diagonal billowing cumulus cloud mask + fBM sculpting.
 * Sweeps naturally from lower-left to upper-right with wispy broken edges.
 */
function sampleCumulusDensity(
  nx: number,
  ny: number,
  seed: number,
  isNear: boolean
): number {
  // Diagonal band running from lower-left (0.0, 0.78) to upper-right (1.0, 0.24)
  const diagCenterY = isNear ? 0.80 - nx * 0.42 : 0.62 - nx * 0.42;
  const distFromBand = Math.abs(ny - diagCenterY);
  const bandWidth = isNear ? 0.28 : 0.30;
  const bandMask = Math.exp(-(distFromBand * distFromBand) / (2 * bandWidth * bandWidth));

  // Secondary billowing mass behind hero character (right-center)
  const hdx = (nx - (isNear ? 0.72 : 0.58)) / 0.28;
  const hdy = (ny - (isNear ? 0.62 : 0.34)) / 0.24;
  const heroMass = Math.exp(-(hdx * hdx + hdy * hdy) * 1.15) * (isNear ? 0.92 : 0.86);

  // Lower-left anchor puff so bottom-left corner stays rich behind the glass rail
  const ldx = (nx - 0.14) / 0.24;
  const ldy = (ny - (isNear ? 0.78 : 0.26)) / 0.22;
  const leftMass = Math.exp(-(ldx * ldx + ldy * ldy) * 1.25) * 0.78;

  const shape = Math.max(bandMask * 0.82, heroMass, leftMass);
  if (shape < 0.08) return 0;

  // Domain-warped fBM for billowing cumulus edges
  const scaleX = isNear ? 4.4 : 3.6;
  const scaleY = isNear ? 3.8 : 3.1;
  const warpX = fbm2D(nx * scaleX * 0.6 + 2.1, ny * scaleY * 0.6 + 1.3, seed + 7) * 0.55;
  const warpY = fbm2D(nx * scaleX * 0.6 + 5.7, ny * scaleY * 0.6 + 4.2, seed + 19) * 0.45;
  const noise = fbm2D(nx * scaleX + warpX, ny * scaleY + warpY, seed);

  // Combine shape envelope with fBM so edges break into realistic wispy tufts
  const combined = shape * 0.78 + noise * 0.68 - 0.46;
  return smoothstep(0.0, 0.58, combined);
}

function drawHalftoneLayer(
  canvas: HTMLCanvasElement,
  spacing: number,
  maxRadius: number,
  seed: number,
  isDark: boolean,
  isNear: boolean
) {
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetWidth = Math.round(rect.width * dpr);
  const targetHeight = Math.round(rect.height * dpr);

  if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
    canvas.width = targetWidth;
    canvas.height = targetHeight;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, rect.width, rect.height);

  const cols = Math.ceil(rect.width / spacing) + 1;
  const rows = Math.ceil(rect.height / spacing) + 1;

  // 2-tone cloud depth: bright upper crests vs softly shaded lower undersides
  const crestColor = isDark
    ? isNear
      ? "rgba(177, 229, 244, 0.62)"
      : "rgba(177, 229, 244, 0.34)"
    : isNear
      ? "rgba(255, 255, 255, 0.96)"
      : "rgba(255, 255, 255, 0.74)";

  const undersideColor = isDark
    ? isNear
      ? "rgba(71, 194, 230, 0.40)"
      : "rgba(29, 172, 214, 0.24)"
    : isNear
      ? "rgba(203, 229, 250, 0.88)"
      : "rgba(203, 229, 250, 0.58)";

  const wispColor = isDark
    ? isNear
      ? "rgba(71, 194, 230, 0.22)"
      : "rgba(29, 172, 214, 0.14)"
    : isNear
      ? "rgba(255, 255, 255, 0.46)"
      : "rgba(203, 229, 250, 0.36)";

  // Precompute bucketed draw coordinates for maximum crispness & minimal state changes
  const crestDots: [number, number, number][] = [];
  const undersideDots: [number, number, number][] = [];
  const wispDots: [number, number, number][] = [];

  const minDensity = 0.08;
  const shadeSampleDelta = 0.032;

  for (let row = 0; row < rows; row += 1) {
    const y = row * spacing;
    const ny = y / rect.height;

    for (let col = 0; col < cols; col += 1) {
      // Subtle half-step row offset creates an authentic classic screen-print halftone pattern
      const x = col * spacing + (row % 2 === 1 ? spacing * 0.5 : 0);
      const nx = x / rect.width;

      const density = sampleCumulusDensity(nx, ny, seed, isNear);
      if (density < minDensity) continue;

      const t = (density - minDensity) / (1 - minDensity);
      const r = Math.min(maxRadius, Math.max(0.6, maxRadius * Math.pow(t, 0.78)));

      if (density < 0.3) {
        wispDots.push([x, y, r]);
      } else {
        // Directional top-light check: upper crests bright, lower undersides cool pale blue
        const above = sampleCumulusDensity(nx, ny - shadeSampleDelta, seed, isNear);
        const below = sampleCumulusDensity(nx, ny + shadeSampleDelta, seed, isNear);
        const shade = below - above;

        if (shade > -0.025 && density > 0.42) {
          crestDots.push([x, y, r]);
        } else {
          undersideDots.push([x, y, r]);
        }
      }
    }
  }

  const paintBucket = (color: string, dots: [number, number, number][]) => {
    if (dots.length === 0) return;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < dots.length; i += 1) {
      const [x, y, r] = dots[i];
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.fill();
  };

  paintBucket(wispColor, wispDots);
  paintBucket(undersideColor, undersideDots);
  paintBucket(crestColor, crestDots);
}

export interface HalftoneSkyBgProps {
  skyRootRef?: RefObject<HTMLDivElement>;
  farLayerRef?: RefObject<HTMLDivElement>;
  nearLayerRef?: RefObject<HTMLDivElement>;
  className?: string;
  scrollParallax?: boolean;
}

export default function HalftoneSkyBg({
  skyRootRef,
  farLayerRef,
  nearLayerRef,
  className = "inset-0",
  scrollParallax = false,
}: HalftoneSkyBgProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const internalFarRef = useRef<HTMLDivElement | null>(null);
  const internalNearRef = useRef<HTMLDivElement | null>(null);
  const farCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const nearCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [inView, setInView] = useState(true);

  // Pause gentle CSS ambient drift when scrolled off-screen (never pause for fixed scrollParallax backdrop)
  useEffect(() => {
    if (scrollParallax) {
      setInView(true);
      return;
    }

    const target = wrapperRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [scrollParallax]);

  // Live passive scroll-linked 2-layer parallax (zero React state re-renders)
  useEffect(() => {
    if (!scrollParallax) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId: number | null = null;
    let currentY = window.scrollY;
    let targetY = window.scrollY;

    const applyParallax = () => {
      const farEl = internalFarRef.current;
      const nearEl = internalNearRef.current;
      const diff = targetY - currentY;
      currentY += diff * 0.14;

      const settled = Math.abs(diff) < 0.25;
      if (settled) currentY = targetY;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.max(0, Math.min(1, currentY / maxScroll));

      if (farEl) {
        const fx = -Math.min(48, Math.max(0, currentY * 0.04));
        const fy = -Math.min(90, Math.max(0, currentY * 0.08));
        const fs = 1 + progress * 0.05;
        farEl.style.transform = `translate3d(${fx.toFixed(2)}px, ${fy.toFixed(2)}px, 0) scale(${fs.toFixed(4)})`;
      }

      if (nearEl) {
        const nx = -Math.min(92, Math.max(0, currentY * 0.09));
        const ny = -Math.min(150, Math.max(0, currentY * 0.16));
        const ns = 1 + progress * 0.1;
        nearEl.style.transform = `translate3d(${nx.toFixed(2)}px, ${ny.toFixed(2)}px, 0) scale(${ns.toFixed(4)})`;
      }

      if (!settled) {
        rafId = window.requestAnimationFrame(applyParallax);
      } else {
        rafId = null;
      }
    };

    const schedule = () => {
      targetY = window.scrollY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    applyParallax();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [scrollParallax]);

  // Render crisp Retina/4K fine halftone dot-matrix cumulus clouds
  useEffect(() => {
    const farCanvas = farCanvasRef.current;
    const nearCanvas = nearCanvasRef.current;
    if (!farCanvas || !nearCanvas) return;

    const render = () => {
      drawHalftoneLayer(farCanvas, 7.5, 3.45, 11, isDark, false);
      drawHalftoneLayer(nearCanvas, 7, 3.65, 43, isDark, true);
    };

    render();

    let rafId: number | null = null;
    const handleResize = () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  const setRootRef = (node: HTMLDivElement | null) => {
    wrapperRef.current = node;
    if (skyRootRef && "current" in skyRootRef) {
      (skyRootRef as { current: HTMLDivElement | null }).current = node;
    }
  };

  const setFarRef = (node: HTMLDivElement | null) => {
    internalFarRef.current = node;
    if (farLayerRef && "current" in farLayerRef) {
      (farLayerRef as { current: HTMLDivElement | null }).current = node;
    }
  };

  const setNearRef = (node: HTMLDivElement | null) => {
    internalNearRef.current = node;
    if (nearLayerRef && "current" in nearLayerRef) {
      (nearLayerRef as { current: HTMLDivElement | null }).current = node;
    }
  };

  const driftPlayState = inView ? "running" : "paused";

  const hasExplicitPosition = /\b(fixed|absolute|sticky|relative)\b/.test(
    className
  );

  return (
    <div
      ref={setRootRef}
      aria-hidden="true"
      className={`pointer-events-none ${
        hasExplicitPosition ? "" : "absolute"
      } z-0 select-none overflow-hidden ${className}`.trim()}
    >
      {/* Far sky gradient + far halftone cumulus layer (GSAP or live scroll parallax) */}
      <div
        ref={setFarRef}
        className="pointer-events-none absolute -inset-[12%] will-change-transform"
        style={{
          background: isDark
            ? "linear-gradient(180deg, #020A14 0%, #041926 52%, #072831 100%)"
            : "linear-gradient(180deg, #0B63B8 0%, #1F7FD4 52%, #58A6E8 100%)",
        }}
      >
        <div
          className="ambient-drift-a h-full w-full"
          style={{ animationPlayState: driftPlayState }}
        >
          <canvas ref={farCanvasRef} className="block h-full w-full" />
        </div>
      </div>

      {/* Closer foreground halftone cloud layer (faster parallax) */}
      <div
        ref={setNearRef}
        className="pointer-events-none absolute -inset-[14%] will-change-transform"
      >
        <div
          className="ambient-drift-b h-full w-full"
          style={{ animationPlayState: driftPlayState }}
        >
          <canvas ref={nearCanvasRef} className="block h-full w-full" />
        </div>
      </div>

      {/* Subtle horizon & contrast polish */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-[#0B63B8]/15 dark:from-black/25 dark:via-transparent dark:to-black/50" />
    </div>
  );
}
