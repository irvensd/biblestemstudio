import Link from "next/link";

export default function NotifyPage() {
  return (
    <div className="space-y-12 pb-12">
      <section className="space-y-4 text-center">
        <p className="text-xs uppercase tracking-[0.55em] text-brand-gold/80">
          BibleStem Studios Waitlist
        </p>
        <h1 className="font-display text-4xl text-brand-cream md:text-5xl">
          Thank you for anticipating the premiere.
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-brand-cream/70">
          Phase one of our Unreal Engine 5 scripture films is in production. We’ll notify you the
          moment screenings open and share behind-the-scenes development along the way.
        </p>
      </section>

      <section className="mx-auto max-w-2xl space-y-6 rounded-[2rem] border border-white/10 bg-black/60 p-10 text-center shadow-lg shadow-black/40">
        <p className="text-sm text-brand-cream/75">
          Already joined? You’re all set. Want to invite others? Send them this page so they can join
          the mailing list and follow the production roadmap.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="rounded-full border border-brand-gold bg-brand-gold px-8 py-3 text-xs uppercase tracking-[0.35em] text-brand-charcoal transition hover:shadow-glow-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
          >
            Join the Waitlist
          </Link>
          <Link
            href="/portfolio"
            className="rounded-full border border-white/20 px-8 py-3 text-xs uppercase tracking-[0.35em] text-brand-cream transition hover:border-brand-gold hover:text-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
          >
            View Roadmap
          </Link>
        </div>
      </section>
    </div>
  );
}
