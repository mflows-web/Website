import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 text-center">
      <header className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight">Book The Mersey Flows</h2>
        <p className="mt-2 text-zinc-400 max-w-2xl mx-auto">
          Planning a wedding, party or corporate event? Send us a few details and we&apos;ll get back to you
          with availability and a quote.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[3fr_2fr] lg:text-left">
        <ContactForm />

        <div className="space-y-10">
          <section className="space-y-3">
            <h3 className="text-xl font-medium">Prefer to call or email?</h3>
            <ul className="space-y-2 text-zinc-300">
              <li>
                <span className="font-medium">Email:</span>{" "}
                <a className="underline hover:opacity-80" href="mailto:themerseyflows@gmail.com">
                  themerseyflows@gmail.com
                </a>
              </li>
              <li>
                <span className="font-medium">Phone:</span>{" "}
                <a className="underline hover:opacity-80" href="tel:+447454713523">
                  07454 713523
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h3 className="text-xl font-medium">Follow The Mersey Flows</h3>
            <ul className="flex flex-wrap gap-4 text-zinc-300 justify-center lg:justify-start">
              <li>
                <a className="underline hover:opacity-80" href="https://www.facebook.com/TheMerseyFlows/" target="_blank" rel="noreferrer noopener">
                  Facebook
                </a>
              </li>
              <li>
                <a className="underline hover:opacity-80" href="https://www.instagram.com/themerseyflowsband/" target="_blank" rel="noreferrer noopener">
                  Instagram
                </a>
              </li>
              <li>
                <a className="underline hover:opacity-80" href="https://www.youtube.com/@themerseyflows5485/videos" target="_blank" rel="noreferrer noopener">
                  YouTube
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h3 className="text-xl font-medium">Service Area &amp; Availability</h3>
            <p className="text-zinc-400">
              Based in Runcorn, Cheshire and available across Liverpool, Merseyside, Warrington, Chester,
              Manchester, the wider North-West and UK-wide. Typical performances include 2x45 minute sets
              with professional sound and lighting equipment.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
