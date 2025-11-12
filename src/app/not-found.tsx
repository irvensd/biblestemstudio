import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <span className="rounded-full border border-brand-gold/40 bg-brand-gold/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-brand-gold">
        404 — Page Not Found
      </span>
      <h1 className="max-w-xl font-display text-4xl text-brand-cream md:text-5xl">
        This scene hasn’t been storyboarded yet.
      </h1>
      <p className="max-w-xl text-sm text-brand-cream/65">
        The page you’re after hasn’t made it into our Unreal Engine 5 pipeline. Return home or join the
        waitlist to be notified when new worlds are released.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-full border border-brand-gold bg-brand-gold px-8 py-3 text-xs uppercase tracking-[0.35em] text-brand-charcoal transition hover:shadow-glow-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
        >
          Return Home
        </Link>
        <Link
          href="/notify"
          className="rounded-full border border-white/20 px-8 py-3 text-xs uppercase tracking-[0.35em] text-brand-cream transition hover:border-brand-gold hover:text-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
        >
          Join the Waitlist
        </Link>
      </div>
    </div>
  );
}
