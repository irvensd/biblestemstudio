import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-black/70 py-10 backdrop-blur-xl">
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 text-xs uppercase tracking-[0.3em] text-brand-cream/60 md:flex-row md:items-center md:justify-between lg:px-10">
        <span>BibleStem Studios © 2025</span>
        <span className="text-brand-gold">Rooted in Scripture, Crafted with Vision.</span>
        <Link
          href="/contact"
          className="rounded-full border border-brand-gold/40 px-4 py-2 text-[0.65rem] tracking-[0.35em] text-brand-cream transition hover:border-brand-gold hover:text-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/60"
        >
          Collaborate
        </Link>
      </div>
    </footer>
  );
}

