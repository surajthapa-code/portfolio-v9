"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  HeroCharacterBody,
  HeroCharacterFingers,
} from "@/components/home/HeroCharacter";
import HalftoneSkyBg from "@/components/home/HalftoneSkyBg";

export default function PhoneZoomIntro() {
  const stageRef = useRef<HTMLElement | null>(null);
  const stageBgRef = useRef<HTMLDivElement | null>(null);
  const skyRootRef = useRef<HTMLDivElement | null>(null);
  const farCloudRef = useRef<HTMLDivElement | null>(null);
  const nearCloudRef = useRef<HTMLDivElement | null>(null);
  const characterRef = useRef<HTMLDivElement | null>(null);
  const phoneAnchorRef = useRef<HTMLDivElement | null>(null);
  const phoneRef = useRef<HTMLDivElement | null>(null);
  const promptRef = useRef<HTMLDivElement | null>(null);
  const skipRef = useRef<HTMLButtonElement | null>(null);
  const blackFlashRef = useRef<HTMLDivElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);
  const scrollEndRef = useRef<number | null>(null);

  useEffect(() => {
    const setHeroSky = (active: boolean) => {
      const next = active ? "true" : "false";
      if (document.documentElement.dataset.heroSky === next) return;
      document.documentElement.dataset.heroSky = next;
      window.dispatchEvent(
        new CustomEvent("hero-sky-change", { detail: active })
      );
    };

    // Signal Liquid Glass mode on initial hero sky mount
    setHeroSky(true);

    gsap.registerPlugin(ScrollTrigger);

    const stage = stageRef.current;
    const stageBg = stageBgRef.current;
    const skyRoot = skyRootRef.current;
    const farCloud = farCloudRef.current;
    const nearCloud = nearCloudRef.current;
    const character = characterRef.current;
    const phoneAnchor = phoneAnchorRef.current;
    const phone = phoneRef.current;
    const prompt = promptRef.current;
    const skipBtn = skipRef.current;
    const blackFlash = blackFlashRef.current;
    const island = islandRef.current;

    if (
      !stage ||
      !stageBg ||
      !skyRoot ||
      !farCloud ||
      !nearCloud ||
      !character ||
      !phoneAnchor ||
      !phone ||
      !prompt ||
      !skipBtn ||
      !blackFlash ||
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
          const stageRect = stage.getBoundingClientRect();
          const anchorRect = phoneAnchor.getBoundingClientRect();
          return {
            x:
              stageRect.left +
              stageRect.width / 2 -
              (anchorRect.left + anchorRect.width / 2),
            y:
              stageRect.top +
              stageRect.height / 2 -
              (anchorRect.top + anchorRect.height / 2),
          };
        };

        const getTargetScale = () => {
          const stageRect = stage.getBoundingClientRect();
          const anchorRect = phoneAnchor.getBoundingClientRect();
          if (anchorRect.width === 0 || anchorRect.height === 0) return 5.5;
          return Math.max(
            (stageRect.width / anchorRect.width) * 1.18,
            (stageRect.height / anchorRect.height) * 1.18
          );
        };

        // Initial resting poses (entire character stays welded as one solid unit)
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
        gsap.set(blackFlash, { opacity: 0 });
        gsap.set(stage, {
          pointerEvents: "none",
          zIndex: 10,
          visibility: "visible",
        });
        gsap.set(skipBtn, {
          opacity: 1,
          pointerEvents: "auto",
          visibility: "visible",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=110%",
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
              const skipHidden = self.progress >= 0.16;

              setHeroSky(self.progress < 0.82);

              // Stage is ALWAYS pointer-events-none; hide completely once revealed
              stage.style.pointerEvents = "none";
              stage.style.zIndex = introDone ? "0" : "10";
              stage.style.visibility = introDone ? "hidden" : "visible";

              skipBtn.style.pointerEvents = skipHidden ? "none" : "auto";
              skipBtn.style.visibility = skipHidden ? "hidden" : "visible";
            },
          },
        });

        // Fade out prompt & skip button early
        tl.to(
          [prompt, skipBtn],
          {
            opacity: 0,
            duration: 0.16,
            ease: "power2.out",
          },
          0
        ).to(
          island,
          {
            opacity: 0,
            duration: 0.22,
            ease: "power1.out",
          },
          0.1
        );

        // Desktop: entire solid character subtly follows the inward pull and fades cleanly
        if (isDesktop) {
          tl.to(
            character,
            {
              x: -28,
              scale: 1.04,
              duration: 0.65,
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
            0.45
          );
        }

        // Scroll-linked parallax for halftone sky depth layers (reverses 1:1 on scroll up)
        tl.to(
          farCloud,
          {
            x: -30,
            y: -40,
            scale: 1.06,
            duration: 0.72,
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
              duration: 0.72,
              ease: "none",
            },
            0
          )
          .to(
            skyRoot,
            {
              opacity: 0,
              duration: 0.24,
              ease: "power2.in",
            },
            0.44
          );

        // Phone + locked foreground grip/fingers travel and scale together toward full screen
        tl.to(
          phone,
          {
            x: () => (isDesktop ? getPhoneCenterDelta().x : 0),
            y: () => (isDesktop ? getPhoneCenterDelta().y : 0),
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: () => getTargetScale(),
            duration: 0.62,
            ease: "power2.inOut",
          },
          0
        )
          // Pure-black transition flash at peak zoom
          .to(
            blackFlash,
            {
              opacity: 1,
              duration: 0.18,
              ease: "power2.in",
            },
            0.48
          )
          // Hide phone, backdrop, halftone sky, and character behind the solid black flash
          .set(
            [phone, stageBg, skyRoot, farCloud, nearCloud, character],
            { opacity: 0 },
            0.68
          )
          // Clear pure-black overlay seamlessly into ProfileHeader + ProfileTabsGrid
          .to(
            blackFlash,
            {
              opacity: 0,
              duration: 0.32,
              ease: "power2.out",
            },
            0.68
          );

        ScrollTrigger.refresh();
      }
    );

    return () => {
      mm.revert();
      setHeroSky(false);
    };
  }, []);

  const handleSkip = () => {
    document.documentElement.dataset.heroSky = "false";
    window.dispatchEvent(
      new CustomEvent("hero-sky-change", { detail: false })
    );

    const stage = stageRef.current;
    const skipBtn = skipRef.current;
    if (stage) {
      stage.style.pointerEvents = "none";
      stage.style.zIndex = "0";
      stage.style.visibility = "hidden";
    }
    if (skipBtn) {
      skipBtn.style.pointerEvents = "none";
      skipBtn.style.visibility = "hidden";
    }
    if (scrollEndRef.current !== null && scrollEndRef.current > 0) {
      window.scrollTo({
        top: Math.ceil(scrollEndRef.current) + 2,
        behavior: "smooth",
      });
      return;
    }
    const profileEl = document.getElementById("profile-section");
    if (profileEl) {
      profileEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={stageRef}
      aria-label="Portfolio Introduction"
      className="pointer-events-none relative z-10 flex h-[100dvh] w-full items-center justify-center overflow-hidden"
    >
      {/* Full-bleed stage backdrop spanning underneath LeftRailNav */}
      <div
        ref={stageBgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[#0B63B8] transition-colors duration-200 dark:bg-[#020912]"
      />

      {/* Procedural halftone dot-matrix blue sky & billowing clouds (strictly absolute inset-0) */}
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
            className="relative h-[530px] w-[262px] rounded-[44px] border-[3px] border-[#1F1F1F] bg-[#0A0A0A] p-[11px] shadow-[0_32px_90px_rgba(0,0,0,0.22)] ring-1 ring-[#2A2A2A] will-change-transform dark:border-[#262626] dark:bg-[#000000] dark:ring-[#333333] md:aspect-[9/19] md:h-auto md:w-full md:rounded-[30px] md:border-[2.5px] md:p-[7px] md:shadow-[0_24px_60px_rgba(0,0,0,0.32)]"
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

            {/* Phone inner screen */}
            <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[34px] border border-[#1E1E1E] bg-[#0A0A0A] md:rounded-[23px]">
              {/* Dynamic island / speaker slit */}
              <div
                ref={islandRef}
                aria-hidden="true"
                className="relative z-20 mx-auto mt-[5%] flex h-[18px] w-[32%] items-center justify-center rounded-full bg-[#000000] ring-1 ring-[#1F1F1F] md:h-[13px]"
              >
                <span className="h-[2.5px] w-[42%] rounded-full bg-[#1F1F1F]" />
                <span className="ml-[8%] h-[5px] w-[5px] rounded-full bg-[#1A1A1A] md:h-[4px] md:w-[4px]" />
              </div>

              {/* Faint dark @socialsuraj_me profile silhouette */}
              <div
                aria-hidden="true"
                className="flex flex-1 flex-col px-[8%] pt-[10%] opacity-40"
              >
                <div className="flex items-center gap-[8%]">
                  <div className="aspect-square w-[22%] shrink-0 rounded-full border border-[#333333] bg-[#141414]" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-[7px] w-[52%] rounded-full bg-[#2E2E2E] md:h-[5px]" />
                    <p className="text-[10px] font-medium tracking-wide text-[#555555] md:text-[7px]">
                      @socialsuraj_me
                    </p>
                  </div>
                </div>

                <div className="mt-[9%] grid grid-cols-3 gap-[6%] border-y border-[#1A1A1A] py-[6%]">
                  <div className="space-y-1">
                    <div className="h-[6px] w-[70%] rounded-full bg-[#2A2A2A] md:h-[4px]" />
                    <div className="h-[4px] w-[85%] rounded-full bg-[#1C1C1C] md:h-[3px]" />
                  </div>
                  <div className="space-y-1">
                    <div className="h-[6px] w-[75%] rounded-full bg-[#2A2A2A] md:h-[4px]" />
                    <div className="h-[4px] w-[90%] rounded-full bg-[#1C1C1C] md:h-[3px]" />
                  </div>
                  <div className="space-y-1">
                    <div className="h-[6px] w-[55%] rounded-full bg-[#2A2A2A] md:h-[4px]" />
                    <div className="h-[4px] w-[70%] rounded-full bg-[#1C1C1C] md:h-[3px]" />
                  </div>
                </div>

                <div className="mt-[8%] space-y-1.5">
                  <div className="h-[5px] w-full rounded-full bg-[#222222] md:h-[4px]" />
                  <div className="h-[5px] w-[80%] rounded-full bg-[#1C1C1C] md:h-[4px]" />
                </div>

                <div className="mt-[8%] flex gap-[6%]">
                  <div className="h-6 flex-1 rounded-md bg-[#242424] md:h-4 md:rounded" />
                  <div className="h-6 flex-1 rounded-md border border-[#242424] bg-transparent md:h-4 md:rounded" />
                </div>

                <div className="mt-[9%] flex items-center justify-between px-[2%]">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="aspect-square w-[19%] rounded-full border border-[#242424] bg-[#141414]"
                    />
                  ))}
                </div>

                <div className="mt-[10%] grid grid-cols-3 gap-[5%]">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <div
                      key={index}
                      className="aspect-[4/5] rounded-md border border-[#1E1E1E] bg-[#141414] md:rounded-sm"
                    />
                  ))}
                </div>
              </div>

              {/* Subtle dark vignette for crisp centered text readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,10,10,0.88)_0%,rgba(10,10,10,0.48)_60%,rgba(10,10,10,0.78)_100%)]"
              />

              {/* Centered Scroll to reveal cue */}
              <div
                ref={promptRef}
                className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 px-4 text-center md:gap-2"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#FFFFFF] md:text-[9px] md:tracking-[0.2em]">
                  Scroll to reveal
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/45 bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-[4px] saturate-150 md:h-6 md:w-6">
                  <ArrowDown
                    className="h-3.5 w-3.5 animate-bounce md:h-3 md:w-3"
                    strokeWidth={1.75}
                  />
                </span>
              </div>

              {/* Home indicator bar */}
              <div
                aria-hidden="true"
                className="relative z-10 mx-auto mb-[4%] h-[3px] w-[36%] rounded-full bg-[#2A2A2A]"
              />
            </div>

            {/* Foreground curled fingertips & thumb locked 1:1 to phoneRef transform (desktop only) */}
            <HeroCharacterFingers className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full md:block" />
          </div>
        </div>
        </div>
      </div>

      {/* Pure-black peak zoom flash/fade overlay spanning full 100vw under the left rail */}
      <div
        ref={blackFlashRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-[#0A0A0A] opacity-0"
      />

      {/* Skip button matching the floating crystal Liquid Glass aesthetic */}
      <button
        ref={skipRef}
        type="button"
        onClick={handleSkip}
        aria-label="Skip intro and jump to profile"
        className="pointer-events-auto absolute bottom-20 right-6 z-40 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/[0.08] px-3.5 py-1.5 text-xs font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_16px_rgba(0,0,0,0.12)] backdrop-blur-[4px] saturate-150 transition-colors duration-150 hover:bg-white/[0.16] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent dark:border-white/25 dark:bg-black/20 dark:hover:bg-white/[0.12] md:bottom-7"
      >
        <span>Skip</span>
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
      </button>
    </section>
  );
}
