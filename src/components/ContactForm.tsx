"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "ok" | "error";

const FORM_NAME = "booking-enquiry";

const inputClass =
  "mt-1 block w-full rounded-md border border-zinc-700 bg-zinc-950/80 px-3 py-2 text-zinc-100 placeholder-zinc-500 focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-500/40";
const labelClass = "block text-left text-sm font-medium text-zinc-300";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      // Post to the static skeleton so Netlify Forms processes it.
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  };

  if (status === "ok") {
    return (
      <div role="status" className="rounded-xl border border-white/10 bg-black/50 p-6 text-center">
        <h3 className="text-2xl text-white">Thanks — message received!</h3>
        <p className="mt-2 text-zinc-300">
          We&apos;ll get back to you as soon as we can, usually within a day or two.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 inline-flex items-center rounded-md border border-zinc-700 px-4 py-2 text-sm font-medium hover:bg-zinc-900"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      name={FORM_NAME}
      method="POST"
      onSubmit={handleSubmit}
      className="rounded-xl border border-white/10 bg-black/50 p-5 sm:p-6 space-y-4 text-left"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <input type="hidden" name="subject" value="New booking enquiry from merseyflowsband.com" />
      <p hidden>
        <label>
          Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Your name *
          <input name="name" type="text" required autoComplete="name" className={inputClass} />
        </label>
        <label className={labelClass}>
          Email *
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </label>
        <label className={labelClass}>
          Phone
          <input name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </label>
        <label className={labelClass}>
          Type of event
          <select name="event-type" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Choose one…
            </option>
            <option>Wedding</option>
            <option>Birthday / private party</option>
            <option>Corporate event</option>
            <option>Pub / club / venue gig</option>
            <option>Festival</option>
            <option>Other</option>
          </select>
        </label>
        <label className={labelClass}>
          Event date
          <input name="event-date" type="date" className={inputClass} />
        </label>
        <label className={labelClass}>
          Venue / town
          <input name="location" type="text" placeholder="e.g. Liverpool" className={inputClass} />
        </label>
      </div>

      <label className={labelClass}>
        Message *
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us about your event — guest numbers, timings, any must-play songs…"
          className={inputClass}
        />
      </label>

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <p className="text-xs text-zinc-500">* Required. We only use your details to reply to your enquiry.</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center rounded-md bg-[#cf142b] px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-[#b01025] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-400">
          Sorry, something went wrong sending your message. Please try again, or email us at{" "}
          <a className="underline" href="mailto:themerseyflows@gmail.com">
            themerseyflows@gmail.com
          </a>
          .
        </p>
      )}
    </form>
  );
}
