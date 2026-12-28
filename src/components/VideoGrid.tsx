"use client";

import { useState } from "react";

import { videos, type Video } from "@/constants/videos";

/**
 * Lightweight YouTube embed: shows the thumbnail and only loads the (heavy)
 * YouTube player when the visitor clicks play. Six eager iframes would pull in
 * several megabytes of third-party JavaScript on page load.
 */
export function LiteYouTube({ id, title }: Video) {
  const [playing, setPlaying] = useState(false);
  const label = `The Mersey Flows – ${title}`;

  if (playing) {
    return (
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={label}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      aria-label={`Play video: ${label}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        width={480}
        height={360}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 flex h-14 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#cf142b]/90 shadow-lg transition-transform group-hover:scale-110"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
}

export default function VideoGrid() {
  return (
    <section id="videos" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 text-center">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">Live Performance Videos</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((v) => (
          <figure key={v.id} className="space-y-2">
            <div className="aspect-video overflow-hidden rounded-lg border border-zinc-800 bg-black">
              <LiteYouTube {...v} />
            </div>
            <figcaption className="text-sm text-zinc-400">{v.title}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8">
        <a
          href="https://www.youtube.com/@themerseyflows5485/videos"
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center rounded-md p-[1px] border border-white"
        >
          <span className="rounded-md bg-zinc-950 px-3 py-1.5 text-sm text-white">See more on YouTube</span>
        </a>
      </div>
    </section>
  );
}
