import HeroSection from "@/components/home/HeroSection";
import MetricsBand from "@/components/home/MetricsBand";
import InteractiveAngleExplorer from "@/components/home/InteractiveAngleExplorer";
import FeaturedProofGrid from "@/components/home/FeaturedProofGrid";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MetricsBand />
      <InteractiveAngleExplorer />
      <FeaturedProofGrid />
    </>
  );
}
