import type { Metadata } from "next";
import Link from "next/link";
import { LiteYouTube } from "@/components/VideoGrid";
import { chasingCars } from "@/constants/videos";

const title = "Britpop & 90s Wedding Band";
const description =
  "High-energy Britpop and 90s anthems for your wedding reception. Hear The Mersey Flows live and check availability for your date.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/weddings" },
  openGraph: {
    title: `${title} | The Mersey Flows`,
    description,
    url: "/weddings",
    siteName: "The Mersey Flows",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The Mersey Flows" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | The Mersey Flows`,
    description,
    images: [{ url: "/og-image.jpg", alt: "The Mersey Flows" }],
  },
};

export default function WeddingsPage() {
  return (
    <main id="main-content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <Link href="/" className="text-sm text-zinc-300 underline underline-offset-4">The Mersey Flows home</Link>

      <div className="mt-10 grid gap-10 lg:grid-cols-[5fr_6fr] lg:items-center">
        <div>
          <h1 className="max-w-xl text-5xl leading-none sm:text-7xl">Britpop &amp; 90s wedding band</h1>
          <p className="mt-5 max-w-lg leading-relaxed text-zinc-300">
            Whatever you have planned for your big day, The Mersey Flows brings the energy of a live gig
            to your wedding reception. We cater our set-up and performance times to your plans to ensure
            that your day is one to remember.
          </p>
          <Link href="/#contact" className="mt-7 inline-flex rounded-md bg-white px-5 py-3 font-semibold text-zinc-950 hover:bg-zinc-200">
            Check availability
          </Link>
        </div>
        <figure>
          <div className="aspect-video overflow-hidden rounded-lg border border-zinc-700 bg-zinc-950">
            <LiteYouTube {...chasingCars} />
          </div>
          <figcaption className="mt-3 text-sm text-zinc-400">{chasingCars.title}</figcaption>
        </figure>
      </div>

      <section className="mt-12 border-t border-zinc-800 py-8 sm:mt-16" aria-labelledby="booking-details">
        <h2 id="booking-details" className="text-3xl">What to expect on the night</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="font-semibold">Live sets and equipment</dt>
            <dd className="mt-2 text-zinc-300">A typical booking includes two 45-minute sets, with fully PAT tested professional sound and lighting provided.</dd>
          </div>
          <div>
            <dt className="font-semibold">DJ sets between band sets</dt>
            <dd className="mt-2 text-zinc-300">We provide fully staffed DJ sets to keep the music going between live sets.</dd>
          </div>
          <div>
            <dt className="font-semibold">Your first dance</dt>
            <dd className="mt-2 text-zinc-300">We can play your first dance song live, either as an acoustic performance or with the full band.</dd>
          </div>
          <div>
            <dt className="font-semibold">Where we play</dt>
            <dd className="mt-2 text-zinc-300">We travel across Cheshire, Merseyside and the North West, including Liverpool, Chester and Warrington.</dd>
          </div>
        </dl>
        <p className="mt-7 text-zinc-300">
          Browse the <Link href="/#setlist" className="underline underline-offset-4">setlist</Link> or send us your wedding date and venue to check availability.
        </p>
      </section>
    </main>
  );
}
