import Link from "next/link";

export default function PortfolioPage() {
  return (
    <div className="space-y-14 pb-12">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-black/70 p-12 shadow-glow-charcoal sm:p-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.18),transparent_60%)] opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-br from-black via-black/80 to-transparent" />
        </div>
        <div className="relative z-10 space-y-6">
          <span className="inline-flex items-center gap-3 rounded-full border border-brand-gold/40 bg-brand-gold/10 px-5 py-2 text-[0.65rem] uppercase tracking-[0.4em] text-brand-gold">
            Portfolio Launch — Coming Soon
          </span>
          <h1 className="max-w-3xl font-display text-4xl text-brand-cream md:text-5xl">
            Our Unreal Engine 5 portfolio is in production.
          </h1>
          <p className="max-w-2xl text-sm text-brand-cream/70">
            We are actively crafting scripture-rooted films, environments, and visual studies. Join the
            waitlist for first-look screenings, behind-the-scenes drops, and collaboration opportunities.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-full border border-brand-gold bg-brand-gold px-10 py-3 text-xs uppercase tracking-[0.35em] text-brand-charcoal transition hover:shadow-glow-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
            >
              Get Launch Updates
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-white/20 px-10 py-3 text-xs uppercase tracking-[0.35em] text-brand-cream transition hover:border-brand-gold hover:text-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
            >
              Explore Studio Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

