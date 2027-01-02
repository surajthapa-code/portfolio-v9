"use client";

import { useEffect, useState } from "react";
import HalftoneSkyBg from "@/components/home/HalftoneSkyBg";
import PhoneZoomIntro from "@/components/home/PhoneZoomIntro";
import ProfileHeader from "@/components/home/ProfileHeader";
import ProfileTabsGrid from "@/components/home/ProfileTabsGrid";

const STORAGE_KEY = "profile-sky-glass";

export default function HomeProfileClient() {
  const [skyGlass, setSkyGlass] = useState(false);

  // Restore saved Sky Glass preference after mount (defaults to Clean mode)
  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "true") {
        setSkyGlass(true);
      }
    } catch {
      // Ignore storage errors (private browsing, etc.)
    }
  }, []);

  // Keep LeftRailNav Liquid Glass synced with Sky Glass mode on `/`
  useEffect(() => {
    document.documentElement.dataset.profileSkyGlass = skyGlass
      ? "true"
      : "false";

    if (skyGlass) {
      document.documentElement.dataset.heroSky = "true";
      window.dispatchEvent(new CustomEvent("hero-sky-change", { detail: true }));
    } else {
      const stillInHero = window.scrollY < window.innerHeight * 0.72;
      const next = stillInHero ? "true" : "false";
      document.documentElement.dataset.heroSky = next;
      window.dispatchEvent(
        new CustomEvent("hero-sky-change", { detail: stillInHero })
      );
    }

    return () => {
      document.documentElement.dataset.profileSkyGlass = "false";
    };
  }, [skyGlass]);

  const handleToggleSkyGlass = () => {
    setSkyGlass((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <div className="relative w-full">
      {/* Live full-viewport HiDPI halftone sky backdrop when Sky Glass mode is active */}
      {skyGlass ? (
        <HalftoneSkyBg
          className="fixed inset-0 z-0 h-full w-full"
          scrollParallax
        />
      ) : null}

      <PhoneZoomIntro skyGlass={skyGlass}>
        <ProfileHeader
          skyGlass={skyGlass}
          onToggleSkyGlass={handleToggleSkyGlass}
        />
        <ProfileTabsGrid skyGlass={skyGlass} />
      </PhoneZoomIntro>
    </div>
  );
}
