"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import {
  HeroCharacterBody,
  HeroCharacterFingers,
} from "@/components/home/HeroCharacter";
import HalftoneSkyBg from "@/components/home/HalftoneSkyBg";
import Tooltip from "@/components/ui/Tooltip";

export interface PhoneZoomIntroProps {
  children: ReactNode;
  skyGlass?: boolean;
}

export default function PhoneZoomIntro({
  children,
  skyGlass = false,
}: PhoneZoomIntroProps) {
  const profilePinRef = useRef<HTMLDivElement | null>(null);
  const profileContentRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const stageBgRef = useRef<HTMLDivElement | null>(null);
  const skyRootRef = useRef<HTMLDivElement | null>(null);
  const farCloudRef = useRef<HTMLDivElement | null>(null);
  const nearCloudRef = useRef<HTMLDivElement | null>(null);
  const characterRef = useRef<HTMLDivElement | null>(null);
  const phoneAnchorRef = useRef<HTMLDivElement | null>(null);
  const phoneRef = useRef<HTMLDivElement | null>(null);
  const phoneScreenRef = useRef<HTMLDivElement | null>(null);
  const wireframeRef = useRef<HTMLDivElement | null>(null);
  const homeIndicatorRef = useRef<HTMLDivElement | null>(null);
  const fingersRef = useRef<SVGSVGElement | null>(null);
  const promptRef = useRef<HTMLDivElement | null>(null);
  const skipRef = useRef<HTMLButtonElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);
  const scrollEndRef = useRef<number | null>(null);

  useEffect(() => {
    const setHeroSky = (active: boolean) => {
      const effective =
        active || document.documentElement.dataset.profileSkyGlass === "true";
      const next = effective ? "true" : "false";
      if (document.documentElement.dataset.heroSky === next) return;
      document.documentElement.dataset.heroSky = next;
      window.dispatchEvent(
        new CustomEvent("hero-sky-change", { detail: effective })
      );
    };

    // Signal Liquid Glass mode on initial hero sky mount
    setHeroSky(true);

    gsap.registerPlugin(ScrollTrigger);

    const profilePin = profilePinRef.current;
    const profileContent = profileContentRef.current;
    const overlay = overlayRef.current;
    const stageBg = stageBgRef.current;
    const skyRoot = skyRootRef.current;
    const farCloud = farCloudRef.current;
    const nearCloud = nearCloudRef.current;
    const character = characterRef.current;
    const phoneAnchor = phoneAnchorRef.current;
    const phone = phoneRef.current;
    const phoneScreen = phoneScreenRef.current;
    const wireframe = wireframeRef.current;
    const homeIndicator = homeIndicatorRef.current;
    const fingers = fingersRef.current;
    const prompt = promptRef.current;
    const skipBtn = skipRef.current;
    const island = islandRef.current;

    if (
      !profilePin ||
      !profileContent ||
      !overlay ||
      !stageBg ||
      !skyRoot ||
      !farCloud ||
      !nearCloud ||
      !character ||
      !phoneAnchor ||
      !phone ||
      !phoneScreen ||
      !wireframe ||
      !homeIndicator ||
      !fingers ||
      !prompt ||
      !skipBtn ||
      !island
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.isDesktop);

        const getPhoneCenterDelta = () => {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const anchorRect = phoneAnchor.getBoundingClientRect();
          return {
            x: vw / 2 - (anchorRect.left + anchorRect.width / 2),
            y: vh / 2 - (anchorRect.top + anchorRect.height / 2),
          };
        };

        // Dynamically scale large enough that the inner screen exceeds all 4 viewport edges
        const getTargetScale = () => {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const screenRect = phoneScreen.getBoundingClientRect();
          const currentScale = Number(gsap.getProperty(phone, "scale")) || 1;
          const baseW = screenRect.width / currentScale;
          const baseH = screenRect.height / currentScale;
          if (baseW <= 0 || baseH <= 0) return 6;
          return Math.max((vw / baseW) * 1.24, (vh / baseH) * 1.24);
        };

        // Initial resting poses
        gsap.set(character, {
          x: 0,
          scale: 1,
          opacity: 1,
          transformOrigin: "72% 52%",
        });

        gsap.set(phone, {
          x: 0,
          y: 0,
          rotateX: isDesktop ? 3 : 8,
          rotateY: isDesktop ? 6 : -10,
          rotateZ: isDesktop ? -5 : 1,
          scale: 1,
          opacity: 1,
          transformPerspective: 1200,
        });

        gsap.set(stageBg, { opacity: 1 });
        gsap.set(skyRoot, { opacity: 1 });
        gsap.set(farCloud, { x: 0, y: 0, scale: 1 });
        gsap.set(nearCloud, { x: 0, y: 0, scale: 1 });
        gsap.set(wireframe, { opacity: 1 });
        gsap.set(homeIndicator, { opacity: 1 });
        gsap.set(fingers, { opacity: 1 });
        gsap.set(profileContent, {
          scale: 0.96,
          opacity: 0,
          pointerEvents: "none",
          transformOrigin: "50% 28%",
        });

        gsap.set(overlay, {
          opacity: 1,
          pointerEvents: "none",
          visibility: "visible",
        });

        gsap.set(skipBtn, {
          opacity: 1,
          pointerEvents: "auto",
          visibility: "visible",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: profilePin,
            start: "top top",
            end: "+=115%",
            scrub: true,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              scrollEndRef.current = self.end;
            },
            onUpdate: (self) => {
              scrollEndRef.current = self.end;
              const introDone = self.progress >= 0.92;
              const revealSettled = self.progress >= 0.88;
              const skipHidden = self.progress >= 0.16;

              // Clear transform/will-change once revealed so backdrop-filter composites cleanly against fixed sky
              if (revealSettled) {
                profileContent.style.transform = "none";
                profileContent.style.opacity = "1";
                profileContent.style.willChange = "auto";
              } else {
                profileContent.style.willChange = "transform, opacity";
              }

              // Keep hidden profile non-interactive while hero intro is active
              const profileRevealed = self.progress >= 0.82;
              profileContent.style.pointerEvents = profileRevealed
                ? "auto"
                : "none";

              const nextRevealed = profileRevealed ? "true" : "false";
              if (document.documentElement.dataset.profileRevealed !== nextRevealed) {
                document.documentElement.dataset.profileRevealed = nextRevealed;
                if (profileRevealed) {
                  window.dispatchEvent(new CustomEvent("profile-revealed"));
                }
              }

              // Transition floating Liquid Glass rail right as the phone screen fills the viewport
              setHeroSky(self.progress < 0.68);

              // Intro overlay is ALWAYS pointer-events-none; fully hide once portal finishes
              overlay.style.pointerEvents = "none";
              overlay.style.visibility = introDone ? "hidden" : "visible";

              skipBtn.style.pointerEvents = skipHidden ? "none" : "auto";
              skipBtn.style.visibility = skipHidden ? "hidden" : "visible";
            },
          },
        });

        // 12% -> 36%: dissolve wireframe, prompt text, cue & home bar before phone zooms past ~1.8x
        tl.to(
          [prompt, wireframe, homeIndicator],
          {
            opacity: 0,
            duration: 0.24,
            ease: "power2.out",
          },
          0.12
        )
          .to(
            skipBtn,
            {
              opacity: 0,
              duration: 0.16,
              ease: "power2.out",
            },
            0
          )
          .to(
            island,
            {
              opacity: 0,
              duration: 0.24,
              ease: "power1.out",
            },
            0.06
          )
          // 28% -> 48%: fade foreground gripping fingers so magnified outlines never linger
          .to(
            fingers,
            {
              opacity: 0,
              duration: 0.2,
              ease: "power2.in",
            },
            0.28
          );

        // 0% -> 68%: Halftone sky 2-layer scroll parallax
        tl.to(
          farCloud,
          {
            x: -30,
            y: -40,
            scale: 1.06,
            duration: 0.68,
            ease: "none",
          },
          0
        )
          .to(
            nearCloud,
            {
              x: -65,
              y: -85,
              scale: 1.15,
              duration: 0.68,
              ease: "none",
            },
            0
          )
          .to(
            [skyRoot, stageBg],
            {
              opacity: 0,
              duration: 0.22,
              ease: "power2.in",
            },
            0.48
          );

        // Desktop: solid HeroCharacter shifts gently and fades smoothly
        if (isDesktop) {
          tl.to(
            character,
            {
              x: -28,
              scale: 1.04,
              duration: 0.6,
              ease: "power2.out",
            },
            0
          ).to(
            character,
            {
              opacity: 0,
              duration: 0.2,
              ease: "power2.in",
            },
            0.38
          );
        }

        // 0% -> 68%: Phone glides to dead-center and expands past all 4 viewport edges
        tl.to(
          phone,
          {
            x: () => (isDesktop ? getPhoneCenterDelta().x : 0),
            y: () => (isDesktop ? getPhoneCenterDelta().y : 0),
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: () => getTargetScale(),
            duration: 0.68,
            ease: "power2.inOut",
          },
          0
        );

        // 58% -> 86%: Real profile UI emerges IN PLACE directly out of the pure phone screen
        tl.to(
          profileContent,
          {
            scale: 1,
            opacity: 1,
            duration: 0.28,
            ease: "power2.out",
          },
          0.58
        ).to(
          overlay,
          {
            opacity: 0,
            duration: 0.26,
            ease: "power2.out",
          },
          0.6
        );

        ScrollTrigger.refresh();
      }
    );

    return () => {
      mm.revert();
      document.documentElement.dataset.profileRevealed = "false";
      setHeroSky(false);
    };
  }, []);

  const handleSkip = () => {
    const keepGlass =
      document.documentElement.dataset.profileSkyGlass === "true";
    document.documentElement.dataset.heroSky = keepGlass ? "true" : "false";
    document.documentElement.dataset.profileRevealed = "true";
    window.dispatchEvent(
      new CustomEvent("hero-sky-change", { detail: keepGlass })
    );
    window.dispatchEvent(new CustomEvent("profile-revealed"));

    const skipBtn = skipRef.current;
    if (skipBtn) {
      skipBtn.style.pointerEvents = "none";
      skipBtn.style.visibility = "hidden";
    }

    const profileContent = profileContentRef.current;
    if (profileContent) {
      profileContent.style.pointerEvents = "auto";
    }

    if (scrollEndRef.current !== null && scrollEndRef.current > 0) {
      window.scrollTo({
        top: Math.ceil(scrollEndRef.current) + 2,
        behavior: "smooth",
      });
      return;
    }

    window.scrollTo({
      top: Math.ceil(window.innerHeight * 1.15),
      behavior: "smooth",
    });
  };

  return (
    <div
      className={`relative w-full transition-colors duration-200 ${
        skyGlass
          ? "bg-transparent text-white"
          : "bg-[#FFFFFF] text-[#0A0A0A] dark:bg-black dark:text-[#FAFAFA]"
      }`}
    >
      {/* Pinned real profile UI — sits IN PLACE directly behind the expanding phone screen */}
      <div
        ref={profilePinRef}
        id="profile-section"
        className={`relative z-10 min-h-[100dvh] w-full transition-colors duration-200 ${
          skyGlass ? "bg-transparent" : "bg-[#FFFFFF] dark:bg-black"
        }`}
      >
        <div
          ref={profileContentRef}
          className="pointer-events-none w-full md:pl-[88px]"
        >
          {children}
        </div>
      </div>

      {/* Fixed full-viewport Portal-Zoom Intro Overlay (ALWAYS pointer-events-none) */}
      <div
        ref={overlayRef}
        aria-label="Portfolio Introduction"
        className="pointer-events-none fixed inset-0 z-20 flex h-[100dvh] w-full items-center justify-center overflow-hidden"
      >
        {/* Full-bleed sky base color */}
        <div
          ref={stageBgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[#0B63B8] transition-colors duration-200 dark:bg-[#020912]"
        />

        {/* Procedural HiDPI halftone dot-matrix blue sky & billowing clouds */}
        <HalftoneSkyBg
          skyRootRef={skyRootRef}
          farLayerRef={farCloudRef}
          nearLayerRef={nearCloudRef}
          className="inset-0"
        />

        {/* Inner visible stage offset past the floating glass rail so phone & character stay centered */}
        <div className="pointer-events-none relative z-10 flex h-full w-full items-center justify-center md:pl-[88px]">
          {/* Shared proportional 16:9 stage on desktop; centered phone stage on mobile */}
          <div className="pointer-events-none relative flex w-full max-w-[1100px] items-center justify-center md:aspect-[16/9]">
            {/* Single solid unbreakable monochrome character (desktop only) */}
            <div
              ref={characterRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 hidden select-none will-change-transform md:block"
            >
              {/* Two-layer grounded dark diffused contact shadow directly under sneakers */}
              <div className="pointer-events-none absolute left-[71.4%] top-[93.2%] h-[4.5%] w-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/[0.22] blur-[16px] dark:bg-black/50" />
              <div className="pointer-events-none absolute left-[71.4%] top-[93.5%] h-[2.4%] w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/45 blur-[6px] dark:bg-black/80" />

              <HeroCharacterBody className="hero-char-breathe relative z-10 h-full w-full" />
            </div>

            {/* Phone anchor locked proportionally inside the character's right-hand grip on desktop */}
            <div
              ref={phoneAnchorRef}
              className="relative z-10 md:absolute md:left-[31.8%] md:top-[44%] md:w-[17.5%] md:-translate-x-1/2 md:-translate-y-1/2"
            >
              <div
                ref={phoneRef}
                className="relative h-[530px] w-[262px] rounded-[44px] border-[3px] border-[#1F1F1F] bg-[#0A0A0A] p-[11px] shadow-[0_32px_90px_rgba(0,0,0,0.28)] ring-1 ring-[#2A2A2A] will-change-transform dark:border-[#262626] dark:bg-[#000000] dark:ring-[#333333] md:aspect-[9/19] md:h-auto md:w-full md:rounded-[30px] md:border-[2.5px] md:p-[7px] md:shadow-[0_24px_60px_rgba(0,0,0,0.34)]"
              >
                {/* Side hardware buttons */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-[20%] h-[6%] w-[3px] rounded-l-sm bg-[#1F1F1F] md:-left-[4px] md:w-[2px]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-[28%] h-[9%] w-[3px] rounded-l-sm bg-[#1F1F1F] md:-left-[4px] md:w-[2px]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-[39%] h-[9%] w-[3px] rounded-l-sm bg-[#1F1F1F] md:-left-[4px] md:w-[2px]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-[5px] top-[30%] h-[12%] w-[3px] rounded-r-sm bg-[#1F1F1F] md:-right-[4px] md:w-[2px]"
                />

                {/* Theme-matched inner screen (#FFFFFF light / #000000 Instagram-black dark) */}
                <div
                  ref={phoneScreenRef}
                  className="relative flex h-full w-full flex-col overflow-hidden rounded-[34px] border border-[#E5E5E5] bg-[#FFFFFF] dark:border-[#1E1E1E] dark:bg-[#000000] md:rounded-[23px]"
                >
                  {/* Dynamic island / speaker slit */}
                  <div
                    ref={islandRef}
                    aria-hidden="true"
                    className="relative z-20 mx-auto mt-[5%] flex h-[18px] w-[32%] items-center justify-center rounded-full bg-[#0A0A0A] ring-1 ring-[#1F1F1F] md:h-[13px]"
                  >
                    <span className="h-[2.5px] w-[42%] rounded-full bg-[#262626]" />
                    <span className="ml-[8%] h-[5px] w-[5px] rounded-full bg-[#1C1C1C] md:h-[4px] md:w-[4px]" />
                  </div>

                  {/* Ultra-subtle faint monochrome profile wireframe lines */}
                  <div
                    ref={wireframeRef}
                    aria-hidden="true"
                    className="flex flex-1 flex-col"
                  >
                    <div className="flex flex-1 flex-col px-[8%] pt-[10%] opacity-[0.06] dark:opacity-[0.09]">
                    <div className="flex items-center gap-[8%]">
                      <div className="aspect-square w-[22%] shrink-0 rounded-full border border-[#0A0A0A] bg-[#0A0A0A] dark:border-[#FAFAFA] dark:bg-[#FAFAFA]" />
                      <div className="flex-1 space-y-1.5">
                        <div className="h-[7px] w-[52%] rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA] md:h-[5px]" />
                        <div className="h-[5px] w-[72%] rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA] md:h-[3.5px]" />
                      </div>
                    </div>

                    <div className="mt-[9%] grid grid-cols-3 gap-[6%] border-y border-[#0A0A0A] py-[6%] dark:border-[#FAFAFA]">
                      <div className="space-y-1">
                        <div className="h-[6px] w-[70%] rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA] md:h-[4px]" />
                        <div className="h-[4px] w-[85%] rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA] md:h-[3px]" />
                      </div>
                      <div className="space-y-1">
                        <div className="h-[6px] w-[75%] rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA] md:h-[4px]" />
                        <div className="h-[4px] w-[90%] rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA] md:h-[3px]" />
                      </div>
                      <div className="space-y-1">
                        <div className="h-[6px] w-[55%] rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA] md:h-[4px]" />
                        <div className="h-[4px] w-[70%] rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA] md:h-[3px]" />
                      </div>
                    </div>

                    <div className="mt-[8%] space-y-1.5">
                      <div className="h-[5px] w-full rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA] md:h-[4px]" />
                      <div className="h-[5px] w-[80%] rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA] md:h-[4px]" />
                    </div>

                    <div className="mt-[8%] flex gap-[6%]">
                      <div className="h-6 flex-1 rounded-md bg-[#0A0A0A] dark:bg-[#FAFAFA] md:h-4 md:rounded" />
                      <div className="h-6 flex-1 rounded-md border border-[#0A0A0A] dark:border-[#FAFAFA] md:h-4 md:rounded" />
                    </div>

                    <div className="mt-[9%] flex items-center justify-between px-[2%]">
                      {Array.from({ length: 4 }).map((_, index) => (
                        <div
                          key={index}
                          className="aspect-square w-[19%] rounded-full border border-[#0A0A0A] dark:border-[#FAFAFA]"
                        />
                      ))}
                    </div>

                    <div className="mt-[10%] grid grid-cols-3 gap-[5%]">
                      {Array.from({ length: 6 }).map((_, index) => (
                        <div
                          key={index}
                          className="aspect-[4/5] rounded-md border border-[#0A0A0A] dark:border-[#FAFAFA] md:rounded-sm"
                        />
                      ))}
                    </div>
                    </div>
                  </div>

                  {/* Centered Scroll to reveal cue */}
                  <div
                    ref={promptRef}
                    className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 px-4 text-center md:gap-2"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0A0A0A] dark:text-[#FAFAFA] md:text-[9px] md:tracking-[0.2em]">
                      Scroll to reveal
                    </span>
                    <span
                      aria-hidden="true"
                      className="relative flex h-[28px] w-[18px] justify-center rounded-full border-[1.5px] border-[#14181F]/45 dark:border-white/55"
                    >
                      <span className="scroll-pill-dot block h-[6px] w-[3px] rounded-full bg-[#007BA7] dark:bg-[#1DACD6]" />
                    </span>
                  </div>

                  {/* Home indicator bar */}
                  <div
                    ref={homeIndicatorRef}
                    aria-hidden="true"
                    className="relative z-10 mx-auto mb-[4%] h-[3px] w-[36%] rounded-full bg-[#0A0A0A]/20 dark:bg-[#FAFAFA]/25"
                  />
                </div>

                {/* Foreground curled fingertips & thumb locked 1:1 to phoneRef transform (desktop only) */}
                <HeroCharacterFingers
                  ref={fingersRef}
                  className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full md:block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skip button matching LeftRailNav crystal-clear Liquid Glass material */}
      <div className="pointer-events-none fixed bottom-20 right-6 z-40 md:bottom-7">
        <Tooltip content="Jump straight to the profile" side="top" align="right">
          <button
            ref={skipRef}
            type="button"
            onClick={handleSkip}
            aria-label="Skip intro and jump to profile"
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/[0.42] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),inset_0_-1px_1.5px_rgba(255,255,255,0.22),0_8px_24px_rgba(0,0,0,0.14)] backdrop-blur-[3px] backdrop-saturate-[145%] transition-colors duration-150 hover:bg-white/[0.14] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent dark:bg-black/[0.16] dark:hover:bg-white/[0.14]"
          >
            <span>Skip</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </Tooltip>
      </div>
    </div>
  );
}
