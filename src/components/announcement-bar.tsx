import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="relative z-50 overflow-hidden border-b border-white/10 bg-gradient-to-r from-black via-brand-charcoal to-black text-[0.65rem] uppercase tracking-[0.4em] text-brand-cream/70">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.25),transparent_60%)] opacity-70" />
      <div className="absolute -left-1/3 top-1/2 h-[120%] w-1/2 -translate-y-1/2 bg-[conic-gradient(from_120deg,rgba(212,175,55,0.35),transparent_60%)] blur-3xl opacity-60" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 text-center sm:flex-row sm:text-left lg:px-10">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-gold/50 bg-brand-gold/15 text-[0.55rem] tracking-[0.4em] text-brand-gold">
            UE5
          </span>
          <div className="flex flex-col gap-1 text-left uppercase tracking-[0.35em] text-brand-cream/70">
            <span className="text-brand-gold">BibleStem Studios — Premiere Slate</span>
            <span className="text-[0.6rem] text-brand-cream/60">
              Coming Soon · Scripture-rooted cinema crafted in Unreal Engine 5
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1 text-[0.6rem] uppercase tracking-[0.35em] text-brand-cream/65">
            Phase One Launch in Progress
          </span>
          <Link
            href="/contact"
            className="rounded-full border border-brand-gold bg-brand-gold px-4 py-1 text-[0.6rem] uppercase tracking-[0.35em] text-brand-charcoal transition hover:shadow-glow-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
          >
            Join the waiting list
          </Link>
        </div>
      </div>
    </div>
  );
}

