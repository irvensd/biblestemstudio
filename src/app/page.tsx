import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-24 pb-10">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-black/60 shadow-glow-charcoal">
        <div className="absolute inset-0">
          <Image
            src="/hero-desert.jpg"
            alt="Golden desert landscape"
            fill
            priority
            className="object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/80 to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.18),transparent_55%)] mix-blend-screen opacity-70" />
        </div>
        <div className="pointer-events-none absolute left-1/2 top-6 hidden -translate-x-1/2 items-center gap-4 rounded-full border border-brand-gold/30 bg-black/60 px-6 py-3 backdrop-blur-md md:flex">
          <span className="rounded-full border border-brand-gold/40 bg-brand-gold/15 px-4 py-1 text-[0.6rem] uppercase tracking-[0.35em] text-brand-gold">
            Coming Soon
          </span>
          <span className="text-[0.65rem] uppercase tracking-[0.35em] text-brand-cream/70">
            Phase One Unreal Engine 5 film experiences debuting 2025
          </span>
        </div>
        <div className="relative z-10 grid gap-10 px-10 py-20 sm:px-16 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:py-24 xl:px-24">
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs uppercase tracking-[0.55em] text-brand-gold/80">
                Scripture-rooted storytelling and design
              </p>
              <span className="rounded-full border border-white/20 bg-black/60 px-4 py-1 text-[0.65rem] uppercase tracking-[0.4em] text-brand-cream/75">
                Built in Unreal Engine 5
              </span>
              <span className="rounded-full border border-brand-gold/40 bg-brand-gold/10 px-4 py-1 text-[0.6rem] uppercase tracking-[0.4em] text-brand-gold">
                Coming Soon
              </span>
            </div>
            <h1 className="font-display text-4xl leading-tight text-brand-cream md:text-5xl lg:text-6xl">
              We craft visual narratives that bring the Bible to life.
            </h1>
            <p className="max-w-xl text-lg text-brand-cream/80">
              BibleStem Studios merges Unreal Engine 5 cinematics with reverence for the Word. We
              design immersive experiences that reveal the beauty, tension, and hope within Scripture.
            </p>
            <p className="text-sm uppercase tracking-[0.35em] text-brand-cream/60">
              Phase one studio launch in progress — be the first to experience the films.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full border border-brand-gold bg-brand-gold px-10 py-3 text-xs uppercase tracking-[0.35em] text-brand-charcoal transition hover:shadow-glow-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
              >
                Join the Waitlist
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-white/20 px-10 py-3 text-xs uppercase tracking-[0.35em] text-brand-cream transition hover:border-brand-gold hover:text-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
              >
                Explore the Vision
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md lg:translate-y-8">
            <span className="text-xs uppercase tracking-[0.4em] text-brand-gold">
              Recent focus
            </span>
            <div className="space-y-4">
              <div className="border-l-2 border-brand-gold/40 pl-4">
                <p className="font-display text-lg text-brand-cream">
                  Psalms of Light
                </p>
                <p className="text-sm text-brand-cream/70">
                  Cinematic short film exploring the poetry of David.
                </p>
              </div>
              <div className="border-l-2 border-brand-gold/40 pl-4">
                <p className="font-display text-lg text-brand-cream">
                  Exodus Visual Study
                </p>
                <p className="text-sm text-brand-cream/70">
                  Concept art and scene design inspired by deliverance.
                </p>
              </div>
              <div className="border-l-2 border-brand-gold/40 pl-4">
                <p className="font-display text-lg text-brand-cream">
                  Gospel Storyboards
                </p>
                <p className="text-sm text-brand-cream/70">
                  Story development treatments for ministry partners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-3">
        {[
          {
            title: "Cinematic Theology",
            description:
              "We translate Scriptural truth into visual language—framing light, texture, and motion in-engine to honor the narrative of God.",
          },
          {
            title: "Studio Craftsmanship",
            description:
              "Every storyboard, matte painting, and Unreal Engine 5 world is developed with film-level detail and ministry sensitivity.",
          },
          {
            title: "Immersive Ministry",
            description:
              "From Bible study visuals to large-scale productions, we design real-time experiences that help audiences feel Scripture anew.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/50 p-8 shadow-lg shadow-black/40 transition hover:border-brand-gold/40 hover:shadow-glow-gold"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 transition group-hover:opacity-50" />
            <div className="relative z-10 space-y-4">
              <span className="text-xs uppercase tracking-[0.45em] text-brand-gold/80">
                {item.title}
              </span>
              <p className="text-sm text-brand-cream/80">{item.description}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-10 rounded-[2rem] border border-white/10 bg-black/55 p-12 shadow-lg shadow-black/40">
        <div className="flex flex-col gap-3 text-center">
          <p className="text-xs uppercase tracking-[0.55em] text-brand-gold/80">Our UE5 Pipeline</p>
          <h2 className="font-display text-3xl text-brand-cream md:text-4xl">
            From Scripture study to Sequencer-ready cinematics.
          </h2>
          <p className="text-sm text-brand-cream/65">
            We craft modular Unreal environments, film-caliber lighting setups, and storytelling
            beats that move seamlessly from virtual production to final delivery.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {[
            {
              title: "Scripture Research",
              body:
                "Story treatments and visual motifs grounded in biblical context to anchor every scene.",
            },
            {
              title: "Worldbuilding",
              body:
                "UE5 environment kits with Nanite assets, Lumen lighting, and Niagara FX ready for layout.",
            },
            {
              title: "Sequencer Cinematics",
              body:
                "Camera choreography, animation, and real-time grading inside Unreal Engine 5 Sequencer.",
            },
            {
              title: "Ministry Delivery",
              body:
                "Exports for film, teaching, and worship experiences—packaged with brand and theology notes.",
            },
          ].map((step) => (
            <div
              key={step.title}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/50 p-6 text-left transition hover:border-brand-gold/40 hover:shadow-glow-gold focus-within:border-brand-gold/50"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 via-transparent to-transparent opacity-0 transition hover:opacity-80" />
              <div className="relative z-10 space-y-3">
                <h3 className="text-sm uppercase tracking-[0.4em] text-brand-gold/90">
                  {step.title}
                </h3>
                <p className="text-sm text-brand-cream/70">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-10 rounded-[2rem] border border-white/10 bg-black/55 p-12 shadow-lg shadow-black/40">
        <div className="flex flex-col gap-3 text-center md:text-left">
          <p className="text-xs uppercase tracking-[0.5em] text-brand-gold/80">
            Future Collaborators
          </p>
          <h2 className="font-display text-3xl text-brand-cream md:text-4xl">
            Reserved spaces for the stories we’ll craft together.
          </h2>
          <p className="text-sm text-brand-cream/65">
            These showcase panels will spotlight the ministries, filmmakers, and storytellers we partner
            with as the slate launches.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {["Ministry Partner","Creative Collective","Teaching Series"].map((label) => (
            <div
              key={label}
              className="group relative overflow-hidden rounded-3xl border border-white/12 bg-black/50 p-6 shadow-lg shadow-black/35 transition hover:border-brand-gold/40 hover:shadow-glow-gold"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/15 via-transparent to-transparent opacity-0 transition group-hover:opacity-60" />
              <div className="relative z-10 space-y-3">
                <span className="text-xs uppercase tracking-[0.4em] text-brand-gold/80">{label}</span>
                <h3 className="font-display text-xl text-brand-cream">Awaiting Collaboration</h3>
                <p className="text-[0.85rem] text-brand-cream/65">
                  Join the waitlist to reserve this spotlight for your film, ministry initiative, or design
                  project.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6 rounded-[2rem] border border-white/10 bg-black/55 p-12 shadow-lg shadow-black/40">
        <div className="flex flex-col gap-3 text-center">
          <p className="text-xs uppercase tracking-[0.5em] text-brand-gold/80">FAQ</p>
          <h2 className="font-display text-3xl text-brand-cream md:text-4xl">
            Answers while we prepare the launch.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              question: "When will the first films premiere?",
              answer:
                "We are targeting late 2025 for the initial Unreal Engine 5 shorts. Join the waitlist for specific premiere dates and advance screenings.",
            },
            {
              question: "How can ministries collaborate?",
              answer:
                "Share your vision through the contact form and we’ll schedule a discovery call to align on theology, creative goals, and production timelines.",
            },
            {
              question: "What deliverables will be available?",
              answer:
                "Expect cinematic shorts, environment kits, storyboards, and design packages ready for teaching, worship, and digital storytelling contexts.",
            },
            {
              question: "Will behind-the-scenes resources be released?",
              answer:
                "Yes. Waitlist subscribers will receive process breakdowns, lookdev studies, and downloadable assets as milestones are reached.",
            },
          ].map((item) => (
            <div
              key={item.question}
              className="rounded-3xl border border-white/12 bg-black/50 p-6 text-left shadow-lg shadow-black/30"
            >
              <h3 className="text-sm uppercase tracking-[0.4em] text-brand-gold/80">
                {item.question}
              </h3>
              <p className="mt-3 text-sm text-brand-cream/70">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-brand-charcoal via-black to-brand-charcoal p-12">
        <div className="absolute -right-24 top-0 h-64 w-64 rounded-full bg-brand-gold/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl space-y-6 text-center">
          <p className="text-xs uppercase tracking-[0.55em] text-brand-gold/70">Exodus 35:35</p>
          <blockquote className="font-display text-3xl text-brand-cream/90 md:text-4xl">
            “He has filled them with skill to do all kinds of work as engravers, designers, embroiderers
            in blue, purple and scarlet yarn and fine linen, and weavers—all of them skilled workers and
            designers.”
          </blockquote>
          <p className="text-sm uppercase tracking-[0.4em] text-brand-cream/60">
            Craft inspired by the Creator.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full border border-brand-gold bg-brand-gold px-8 py-3 text-[0.7rem] uppercase tracking-[0.35em] text-brand-charcoal transition hover:shadow-glow-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
            >
              Notify Me at Launch
            </Link>
            <Link
              href="/portfolio"
              className="rounded-full border border-white/15 px-8 py-3 text-[0.7rem] uppercase tracking-[0.35em] text-brand-cream transition hover:border-brand-gold hover:text-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/70"
            >
              Preview Concept Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
