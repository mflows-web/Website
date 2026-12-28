import { structuredData } from "@/lib/structured-data";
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <p className="mx-auto max-w-3xl px-4 pt-12 text-center text-zinc-300">
        Based in Runcorn and available across Liverpool, Cheshire and the North West.
        A typical booking includes two 45-minute live sets, with sound and lighting provided.
      </p>
      <VideoGrid />
      <SectionDivider />
      <Setlist />
      <SectionDivider />
      <ContactSection />
    </main>
  );
}
