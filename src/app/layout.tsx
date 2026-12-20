import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Montserrat } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";
import { SITE_URL, structuredData } from "@/lib/structured-data";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const TITLE = "The Mersey Flows | Britpop & 90s Band for Hire, Liverpool & Cheshire";
const DESCRIPTION =
  "Book The Mersey Flows, a live Britpop & 90s covers band from Runcorn for weddings, parties & corporate events across Liverpool, Cheshire & the North West.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "The Mersey Flows",
  title: {
    default: TITLE,
    template: "%s | The Mersey Flows",
  },
  description: DESCRIPTION,
  authors: [{ name: "The Mersey Flows", url: SITE_URL }],
  creator: "The Mersey Flows",
  publisher: "The Mersey Flows",
  category: "music",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/icon-16.png?v=1", sizes: "16x16", type: "image/png" },
      { url: "/icon-32.png?v=1", sizes: "32x32", type: "image/png" },
      { url: "/icon-48.png?v=1", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=1", sizes: "180x180" }],
    other: [{ rel: "mask-icon", url: "/favicon.svg?v=3", color: "#00247d" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "The Mersey Flows",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Mersey Flows – Britpop, Indie & Classic Anthems",
        type: "image/jpeg",
      },
    ],
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.jpg", alt: "The Mersey Flows – Britpop, Indie & Classic Anthems" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className="dark">
      <body
        className={`${montserrat.variable} ${bebas.variable} antialiased bg-black text-zinc-50`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        {/* Subtle alternative accents: faint grain and soft vignette */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          {/* Subtle accent light blobs (reintroduced) */}
          <div className="absolute inset-0 opacity-[0.22]">
            <div className="absolute -left-40 top-48 h-[42rem] w-[42rem] rounded-full bg-[#00247d] blur-[170px]" />
            <div className="absolute right-[-10rem] top-1/3 h-[50rem] w-[50rem] rounded-full bg-[#cf142b] blur-[190px]" />
          </div>
          {/* Grain texture */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.05] mix-blend-soft-light"
            style={{
              backgroundImage:
                "radial-gradient(#ffffff 0.5px, transparent 0.5px), radial-gradient(#ffffff 0.5px, transparent 0.5px)",
              backgroundSize: "8px 8px, 8px 8px",
              backgroundPosition: "0 0, 4px 4px",
            }}
          />
          {/* Soft vignette */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0) 70%, rgba(0,0,0,0.22) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 min-h-screen flex flex-col">
          {/* Main content */}
          <div className="flex-1">{children}</div>
          <ScrollToTop />
          {/* Footer */}
          <footer className="border-t border-zinc-800 py-6 text-sm text-zinc-400">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-center text-center">
              <p>
                © {new Date().getFullYear()} The Mersey Flows · Britpop &amp; 90s live band · Runcorn, Cheshire ·{" "}
                <a className="underline hover:opacity-80" href="tel:+447454713523">07454 713523</a>
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
