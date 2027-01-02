import PhoneZoomIntro from "@/components/home/PhoneZoomIntro";
import ProfileHeader from "@/components/home/ProfileHeader";
import ProfileTabsGrid from "@/components/home/ProfileTabsGrid";

export default function HomePage() {
  return (
    <PhoneZoomIntro>
      <ProfileHeader />
      <ProfileTabsGrid />
    </PhoneZoomIntro>
  );
}
