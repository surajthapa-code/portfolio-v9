"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function PhoneZoomIntro() {
  const stageRef = useRef<HTMLElement | null>(null);
  const stageBgRef = useRef<HTMLDivElement | null>(null);
  const phoneRef = useRef<HTMLDivElement | null>(null);
  const promptRef = useRef<HTMLDivElement | null>(null);
  const skipRef = useRef<HTMLButtonElement | null>(null);
  const blackFlashRef = useRef<HTMLDivElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);
  const scrollEndRef = useRef<number | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const stage = stageRef.current;
    const stageBg = stageBgRef.current;
    const phone = phoneRef.current;
    const prompt = promptRef.current;
    const skipBtn = skipRef.current;
    const blackFlash = blackFlashRef.current;
    const island = islandRef.current;

    if (
      !stage ||
      !stageBg ||
      !phone ||
      !prompt ||
      !skipBtn ||
      !blackFlash ||
      !island
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(phone, {
        rotateX: 8,
        rotateY: -10,
        rotateZ: 1,
        scale: 1,
        opacity: 1,
        transformPerspective: 1200,
      });
      gsap.set(stageBg, { opacity: 1 });
      gsap.set(blackFlash, { opacity: 0 });
      gsap.set(stage, { pointerEvents: "auto" });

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
            const pastReveal = self.progress >= 0.68;
            const fullyDone = self.progress >= 0.96;

            // Release pointer events as soon as the black flash begins clearing
            // so ProfileHeader and ProfileTabsGrid are always 100% clickable
            stage.style.pointerEvents = pastReveal ? "none" : "auto";
            stage.style.zIndex = fullyDone ? "0" : "20";
            stage.style.visibility = self.progress >= 0.99 ? "hidden" : "visible";
            skipBtn.style.pointerEvents = self.progress >= 0.16 ? "none" : "auto";
          },
        },
      });

      // Fade out prompt, skip button, and dynamic island early during zoom
      tl.to(
        [prompt, skipBtn],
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
            duration: 0.22,
            ease: "power1.out",
          },
          0.1
        )
        // Smoothly straighten and zoom the phone until the screen fills the viewport
        .to(
          phone,
          {
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 4.8,
            duration: 0.6,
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
        // At full black coverage, hide the phone & white stage backdrop
        // so clearing the black overlay reveals the ProfileHeader directly underneath
        .set([phone, stageBg], { opacity: 0 }, 0.68)
        // Smoothly clear the pure-black overlay to reveal the profile UI flush at the top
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
    }, stageRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleSkip = () => {
    const stage = stageRef.current;
    if (stage) {
      stage.style.pointerEvents = "none";
      stage.style.zIndex = "0";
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
      className="relative z-20 flex h-[100dvh] w-full items-center justify-center overflow-hidden"
    >
      {/* Dedicated stage background that hides behind the peak black flash */}
      <div
        ref={stageBgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[#FFFFFF]"
      />

      {/* Pure-CSS monochrome 3D phone stage */}
      <div className="relative z-10 flex items-center justify-center [perspective:1200px]">
        <div
          ref={phoneRef}
          className="relative h-[530px] w-[262px] rounded-[44px] border-[3px] border-[#1F1F1F] bg-[#0A0A0A] p-[11px] shadow-[0_32px_90px_rgba(0,0,0,0.22)] ring-1 ring-[#2A2A2A] will-change-transform sm:h-[590px] sm:w-[292px]"
        >
          {/* Side hardware buttons */}
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-[104px] h-8 w-[3px] rounded-l-sm bg-[#1F1F1F]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-[148px] h-12 w-[3px] rounded-l-sm bg-[#1F1F1F]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-[204px] h-12 w-[3px] rounded-l-sm bg-[#1F1F1F]"
          />
          <span
            aria-hidden="true"
            className="absolute -right-[5px] top-[158px] h-16 w-[3px] rounded-r-sm bg-[#1F1F1F]"
          />

          {/* Phone inner screen */}
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[34px] border border-[#1E1E1E] bg-[#0A0A0A]">
            {/* Dynamic island / speaker slit */}
            <div
              ref={islandRef}
              aria-hidden="true"
              className="relative z-20 mx-auto mt-3 flex h-[22px] w-[82px] items-center justify-center rounded-full bg-[#000000] ring-1 ring-[#1F1F1F]"
            >
              <span className="h-[3px] w-8 rounded-full bg-[#1F1F1F]" />
              <span className="ml-2 h-2 w-2 rounded-full bg-[#1A1A1A]" />
            </div>

            {/* Faint dark @socialsuraj_me profile silhouette */}
            <div
              aria-hidden="true"
              className="flex flex-1 flex-col px-5 pt-7 opacity-40"
            >
              {/* Avatar + identity silhouette */}
              <div className="flex items-center gap-3.5">
                <div className="h-12 w-12 shrink-0 rounded-full border border-[#333333] bg-[#141414]" />
                <div className="flex-1 space-y-2">
                  <div className="h-2.5 w-16 rounded-full bg-[#2E2E2E]" />
                  <p className="text-[10px] font-medium tracking-wide text-[#555555]">
                    @socialsuraj_me
                  </p>
                </div>
              </div>

              {/* Stats row silhouette */}
              <div className="mt-5 grid grid-cols-3 gap-2 border-y border-[#1A1A1A] py-3">
                <div className="space-y-1">
                  <div className="h-2 w-9 rounded-full bg-[#2A2A2A]" />
                  <div className="h-1.5 w-11 rounded-full bg-[#1C1C1C]" />
                </div>
                <div className="space-y-1">
                  <div className="h-2 w-10 rounded-full bg-[#2A2A2A]" />
                  <div className="h-1.5 w-12 rounded-full bg-[#1C1C1C]" />
                </div>
                <div className="space-y-1">
                  <div className="h-2 w-7 rounded-full bg-[#2A2A2A]" />
                  <div className="h-1.5 w-9 rounded-full bg-[#1C1C1C]" />
                </div>
              </div>

              {/* Bio lines silhouette */}
              <div className="mt-4 space-y-2">
                <div className="h-1.5 w-full rounded-full bg-[#222222]" />
                <div className="h-1.5 w-4/5 rounded-full bg-[#1C1C1C]" />
              </div>

              {/* Action buttons silhouette */}
              <div className="mt-4 flex gap-2">
                <div className="h-7 flex-1 rounded-md bg-[#242424]" />
                <div className="h-7 flex-1 rounded-md border border-[#242424] bg-transparent" />
              </div>

              {/* Highlights silhouette */}
              <div className="mt-5 flex items-center justify-between px-1">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-9 w-9 rounded-full border border-[#242424] bg-[#141414]"
                  />
                ))}
              </div>

              {/* 3-column post grid silhouette */}
              <div className="mt-6 grid grid-cols-3 gap-2">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="aspect-[4/5] rounded-md border border-[#1E1E1E] bg-[#141414]"
                  />
                ))}
              </div>
            </div>

            {/* Subtle dark vignette for crisp centered text readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,10,10,0.86)_0%,rgba(10,10,10,0.45)_60%,rgba(10,10,10,0.75)_100%)]"
            />

            {/* Centered Scroll to reveal cue */}
            <div
              ref={promptRef}
              className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-6 text-center"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#FFFFFF]">
                Scroll to reveal
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFFFFF]/25 bg-[#0A0A0A]/70 text-[#FFFFFF]">
                <ArrowDown
                  className="h-3.5 w-3.5 animate-bounce"
                  strokeWidth={1.75}
                />
              </span>
            </div>

            {/* Home indicator bar */}
            <div
              aria-hidden="true"
              className="relative z-10 mx-auto mb-2.5 h-[4px] w-24 rounded-full bg-[#2A2A2A]"
            />
          </div>
        </div>
      </div>

      {/* Pure-black peak zoom flash/fade overlay */}
      <div
        ref={blackFlashRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-[#0A0A0A] opacity-0"
      />

      {/* Skip button for fast visitors */}
      <button
        ref={skipRef}
        type="button"
        onClick={handleSkip}
        aria-label="Skip intro and jump to profile"
        className="absolute bottom-20 right-6 z-40 inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#0A0A0A] transition-colors duration-150 hover:border-[#0A0A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 md:bottom-7"
      >
        <span>Skip</span>
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
      </button>
    </section>
  );
}
