import PhoneZoomIntro from "@/components/home/PhoneZoomIntro";
import ProfileHeader from "@/components/home/ProfileHeader";
import ProfileTabsGrid from "@/components/home/ProfileTabsGrid";

export default function HomePage() {
  return (
    <div className="bg-[#FFFFFF] text-[#0A0A0A]">
      <PhoneZoomIntro />
      <div
        id="profile-section"
        className="relative z-10 -mt-[100dvh] bg-[#FFFFFF]"
      >
        <ProfileHeader />
        <ProfileTabsGrid />
      </div>
    </div>
  );
}
