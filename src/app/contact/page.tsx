'use client';

import { useState } from "react";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setStatus("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to submit");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  const statusMessage =
    status === "success"
      ? "Thank you! You’re on the launch list—we’ll share timing and early access opportunities soon."
      : status === "error"
      ? "Something went wrong. Please try again or email studio@biblestem.com."
      : "We’ll reply with launch timing and early access opportunities.";

  return (
    <div className="space-y-16 pb-12">
      <section className="space-y-6">
        <p className="text-xs uppercase tracking-[0.55em] text-brand-gold/80">
          Contact BibleStem Studios
        </p>
        <h1 className="font-display text-4xl text-brand-cream md:text-5xl">
          Collaborate with us to bring Scripture to screen.
        </h1>
        <p className="max-w-3xl text-sm text-brand-cream/70">
          Whether you’re developing a short film, building ministry visual assets, or exploring a new
          storytelling format, we would love to hear the heartbeat behind your project. This form also
          serves as our launch waitlist—share a glimpse of your vision and our Unreal Engine 5 creative
          team will keep you updated as we open production windows.
        </p>
      </section>

      <section className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-8 rounded-[2rem] border border-white/12 bg-black/60 p-10 shadow-lg shadow-black/40">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs uppercase tracking-[0.4em] text-brand-cream/60">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your full name"
                required
                className="w-full rounded-full border border-white/15 bg-black/70 px-6 py-3 text-sm text-brand-cream outline-none transition focus:border-brand-gold"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs uppercase tracking-[0.4em] text-brand-cream/60">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                className="w-full rounded-full border border-white/15 bg-black/70 px-6 py-3 text-sm text-brand-cream outline-none transition focus:border-brand-gold"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-xs uppercase tracking-[0.4em] text-brand-cream/60"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell us about your project, timeline, and goals."
                required
                className="w-full rounded-3xl border border-white/15 bg-black/70 px-6 py-4 text-sm text-brand-cream outline-none transition focus:border-brand-gold"
              />
            </div>
            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className="w-full rounded-full border border-brand-gold bg-brand-gold px-8 py-3 text-xs uppercase tracking-[0.35em] text-brand-charcoal transition hover:shadow-glow-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70 disabled:cursor-not-allowed disabled:bg-brand-gold/60 disabled:text-brand-charcoal/80"
            >
              {status === "loading"
                ? "Sending..."
                : status === "success"
                ? "Message Sent"
                : "Send Message"}
            </button>
            <p
              className="text-center text-[0.65rem] uppercase tracking-[0.3em] text-brand-cream/50"
              aria-live="polite"
            >
              {statusMessage}
            </p>
          </form>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/60 p-10">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/15 via-transparent to-transparent opacity-80" />
          <div className="relative flex h-full flex-col justify-between gap-12">
            <blockquote className="space-y-4">
              <p className="text-xs uppercase tracking-[0.45em] text-brand-gold/80">
                Exodus 35:35
              </p>
              <p className="font-display text-3xl text-brand-cream md:text-4xl">
                “He has filled them with skill to do every sort of work.”
              </p>
              <p className="text-sm text-brand-cream/60">
                We believe creativity is a calling. Our studio exists to steward the gifts God has
                given for the sake of His story.
              </p>
            </blockquote>
            <div className="space-y-2 text-xs uppercase tracking-[0.35em] text-brand-cream/60">
              <p className="text-brand-cream">BibleStem Studios</p>
              <p>Los Angeles & Remote</p>
              <p>studio@biblestem.com</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

