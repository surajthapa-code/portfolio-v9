import HeroSection from "@/components/home/HeroSection";
import MetricsBand from "@/components/home/MetricsBand";
import InteractiveAngleExplorer from "@/components/home/InteractiveAngleExplorer";
import FeaturedProofGrid from "@/components/home/FeaturedProofGrid";

export default function HomePage() {
  return (
    <div className="bg-[#FFFFFF] text-[#0A0A0A]">
      <HeroSection />
      <MetricsBand />
      <InteractiveAngleExplorer />
      <FeaturedProofGrid />
    </div>
  );
}
