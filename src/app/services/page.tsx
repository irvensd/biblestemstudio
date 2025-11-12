import Link from "next/link";

const services = [
  {
    title: "Cinematic Bible Videos",
    description:
      "We direct and produce narrative-driven films in Unreal Engine 5 that immerse viewers in the movement of Scripture.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-brand-gold">
        <path
          d="M4 6.5V17.5C4 18.8807 5.11929 20 6.5 20H17.5C18.8807 20 20 18.8807 20 17.5V6.5C20 5.11929 18.8807 4 17.5 4H6.5C5.11929 4 4 5.11929 4 6.5Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M10 9L15 12L10 15V9Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Design Asset Libraries",
    description:
      "From key art to motion-ready stills, we build cohesive visual systems and UE5 render passes for ministry and film campaigns.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-brand-gold">
        <path
          d="M4 7C4 5.34315 5.34315 4 7 4H17C18.6569 4 20 5.34315 20 7V17C20 18.6569 18.6569 20 17 20H7C5.34315 20 4 18.6569 4 17V7Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M7 7H7.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Storyboards & Treatments",
    description:
      "We map every beat with cinematic boards, UE5 previs, and narrative treatments—aligning theology, emotion, and pacing.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-brand-gold">
        <rect
          x="4.8"
          y="4"
          width="14.4"
          height="16"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path d="M9 8H15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M9 12H15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M9 16H13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Ministry Visuals",
    description:
      "We craft sermon series packages, interactive study visuals, and real-time ministry backdrops rooted in Scripture.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-brand-gold">
        <path
          d="M7 4H17L20 8L12 20L4 8L7 4Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M12 9V13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="12" cy="16.5" r="0.9" fill="currentColor" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <div className="space-y-14 pb-12">
      <header className="space-y-4">
        <p className="text-xs uppercase tracking-[0.55em] text-brand-gold/80">
          Studio Services
        </p>
        <h1 className="font-display text-4xl text-brand-cream md:text-5xl">
          A full-spectrum Unreal Engine 5 studio for Scripture-rooted storytelling.
        </h1>
        <p className="max-w-3xl text-sm text-brand-cream/70">
          BibleStem Studios offers end-to-end creative support—from discovery and theological
          research to UE5 environment design, Sequencer cinematics, and post-production finishing.
          Every deliverable is anchored in the richness of the biblical narrative.
        </p>
        <p className="text-xs uppercase tracking-[0.35em] text-brand-cream/50">
          Services are launching soon — join the waitlist to reserve early production windows.
        </p>
      </header>

      <section className="grid gap-8 md:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.title}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/55 p-8 shadow-lg shadow-black/40 transition hover:border-brand-gold/40 hover:shadow-glow-gold"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
            <div className="relative z-10 flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-gold/50 bg-brand-gold/10">
                  {service.icon}
                </span>
                <h2 className="font-display text-2xl text-brand-cream">{service.title}</h2>
              </div>
              <p className="text-sm leading-7 text-brand-cream/70">{service.description}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="relative overflow-hidden rounded-[2rem] border border-brand-gold/20 bg-black/70 p-12 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.25),transparent_55%)] opacity-70" />
        <div className="relative space-y-4">
          <p className="text-xs uppercase tracking-[0.45em] text-brand-gold/80">
            Collaborate with the studio
          </p>
          <h3 className="font-display text-3xl text-brand-cream md:text-4xl">
            Let’s bring Scripture to screen with reverence and wonder.
          </h3>
          <p className="text-sm uppercase tracking-[0.4em] text-brand-cream/60">
            Reach out and we’ll design a tailored UE5-powered roadmap for your ministry or production.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-brand-gold px-8 py-3 text-[0.7rem] uppercase tracking-[0.35em] text-brand-gold transition hover:bg-brand-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
          >
            Reserve Launch Access
          </Link>
        </div>
      </section>
    </div>
  );
}

