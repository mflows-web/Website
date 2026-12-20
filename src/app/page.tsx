import VideoGrid from "@/components/VideoGrid";
import Hero from "@/components/Hero";
import ContactSection from "@/components/ContactSection";
import SectionDivider from "@/components/SectionDivider";
import Setlist from "@/components/Setlist";

// Home page metadata is inherited from the root layout (title, description,
// canonical, Open Graph and Twitter cards), so it stays consistent in one place.

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <Setlist />
      <SectionDivider />
      <VideoGrid />
      <SectionDivider />
      <ContactSection />
    </main>
  );
}
