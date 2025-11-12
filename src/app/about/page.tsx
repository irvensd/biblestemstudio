import Image from "next/image";
import Link from "next/link";

const sections = [
  {
    title: "Our Mission",
    body:
      "BibleStem Studios exists to reveal the narrative arc of Scripture through cinematic and visual storytelling. Powered by Unreal Engine 5, we partner with ministries, filmmakers, and creatives to develop stories that are honest, reverent, and imaginative.",
  },
  {
    title: "Our Process",
    body:
      "We begin with Scripture, studying context, language, and emotion. From there we sketch visual motifs, craft story treatments, and build modular UE5 worlds that honor the cultural and theological roots of each passage.",
  },
  {
    title: "Our Faith",
    body:
      "Every frame is shaped by prayer and discipleship. We believe that beauty points back to the Creator, and so we design with humility, excellence, and a desire to help audiences encounter Jesus.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-12">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/60 p-10 shadow-glow-charcoal sm:p-14">
        <div className="absolute inset-0">
          <div className="absolute -left-10 top-0 h-48 w-48 rounded-full bg-brand-gold/15 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/60 to-transparent" />
        </div>
        <div className="relative z-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.55em] text-brand-gold/80">
              Design & storytelling division of BibleStem — Coming Soon
            </p>
            <h1 className="font-display text-4xl text-brand-cream md:text-5xl">
              We are the creative studio translating Scripture into UE5 cinematic worlds.
            </h1>
            <p className="text-base text-brand-cream/75">
              BibleStem Studios is the cinematic and design expression of BibleStem. We blend deep
              theological study with Unreal Engine 5 and modern filmmaking craft, building experiences that help
              communities see and feel the redemptive story of the Bible.
            </p>
            <p className="text-sm uppercase tracking-[0.35em] text-brand-cream/55">
              Pilot productions are currently in development. Join the waitlist to receive behind-the-scenes looks and launch updates.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <Image
              src="/about-light.jpg"
              alt="Cinematic lighting over open Bible"
              width={1200}
              height={900}
              className="h-full w-full object-cover brightness-[0.75]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 max-w-xs text-xs uppercase tracking-[0.4em] text-brand-cream/70">
              Psalm 36:9 — In Your light we see light.
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-3">
        {sections.map((section) => (
          <div
            key={section.title}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/60 p-8 shadow-lg shadow-black/40"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 via-transparent to-transparent opacity-70" />
            <div className="relative z-10 space-y-4">
              <h2 className="font-display text-2xl text-brand-cream">{section.title}</h2>
              <p className="text-sm leading-7 text-brand-cream/70">{section.body}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/70 p-12">
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/80 to-transparent" />
        <div className="relative mx-auto flex max-w-4xl flex-col gap-6 text-center">
          <span className="text-xs uppercase tracking-[0.45em] text-brand-gold/70">
            Isaiah 60:1
          </span>
          <p className="font-display text-3xl text-brand-cream md:text-4xl">
            “Arise, shine, for your light has come, and the glory of the Lord rises upon you.”
          </p>
          <p className="text-sm uppercase tracking-[0.4em] text-brand-cream/60">
            Scripture layered into every frame, every storyboard, every design.
          </p>
          <Link
            href="/contact"
            className="mx-auto rounded-full border border-brand-gold px-8 py-3 text-[0.7rem] uppercase tracking-[0.35em] text-brand-gold transition hover:bg-brand-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
          >
            Get Vision Updates
          </Link>
        </div>
      </section>
    </div>
  );
}

