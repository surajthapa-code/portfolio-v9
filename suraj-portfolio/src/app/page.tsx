import PhoneZoomIntro from "@/components/home/PhoneZoomIntro";
import ProfileHeader from "@/components/home/ProfileHeader";
import ProfileTabsGrid from "@/components/home/ProfileTabsGrid";

export default function HomePage() {
  return (
    <div className="bg-[#FFFFFF] text-[#0A0A0A] transition-colors duration-200 dark:bg-black dark:text-[#FAFAFA]">
      <PhoneZoomIntro />
      <div
        id="profile-section"
        className="relative z-20 -mt-[100dvh] w-full bg-[#FFFFFF] transition-colors duration-200 dark:bg-black"
      >
        <div className="w-full md:pl-[88px]">
          <ProfileHeader />
          <ProfileTabsGrid />
        </div>
      </div>
    </div>
  );
}
