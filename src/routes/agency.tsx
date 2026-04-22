import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Star } from "lucide-react";

export const Route = createFileRoute("/agency")({
  head: () => ({
    meta: [
      { title: "Agency — Nova Creative Digital Agency" },
      {
        name: "description",
        content:
          "Meet Nova — a small team with big brains crafting wonderful digital experiences, bold brands and full-funnel marketing for ambitious businesses.",
      },
      { property: "og:title", content: "Agency — Nova Creative Digital Agency" },
      {
        property: "og:description",
        content: "We craft wonderful digital experiences for brands.",
      },
    ],
  }),
  component: AgencyPage,
});

const brands = ["Google", "Meta", "Microsoft", "Amazon", "Netflix", "Adobe"];

const values = [
  {
    tag: "2022",
    title: "Black Is A Color",
    subtitle: "Unlocking Growth",
    gradient: "from-pink-500 via-fuchsia-500 to-emerald-400",
  },
  {
    tag: "2023",
    title: "Bold Is A Mood",
    subtitle: "Crafting Identity",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
  },
  {
    tag: "2024",
    title: "Future Is Now",
    subtitle: "Designing Tomorrow",
    gradient: "from-sky-400 via-indigo-500 to-purple-600",
  },
];

const beliefs = [
  {
    title: "CREATIVITY",
    body: "Innovating designs, visual effects, and moods enable us to achieve interesting and unique results. We want you to differentiate yourself from the competition with inventiveness.",
  },
  {
    title: "BRANDING",
    body: "They say that brands are created in people's mind. We enjoy creating brand stories and eye-catching visual concepts that make brands stand out and be recognised in the digital world.",
  },
  {
    title: "CONTENT",
    body: "As magsmen and storytellers, we get to know your brand and become experts at who you are, so we can tell your unique story and create impact content at every step of the funnel.",
  },
];

function AgencyPage() {
  const [slide, setSlide] = useState(0);
  const current = values[slide];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        {/* 1. Hero — WE BELIEVE IN CREATIVITY */}
        <section className="relative overflow-hidden bg-secondary/40 pt-40 pb-24 md:pt-48 md:pb-32">
          <div className="absolute right-10 top-32 text-primary md:right-24">
            <Sparkles className="h-10 w-10 md:h-14 md:w-14" strokeWidth={1.2} />
          </div>
          <div className="absolute left-6 bottom-10 text-foreground/60 md:left-16">
            <Star className="h-6 w-6 fill-current" />
          </div>
          <div className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/5 blur-3xl md:h-[640px] md:w-[640px]" />
          <div className="relative mx-auto max-w-[1600px] px-6 md:px-12">
            <h1 className="text-center text-[14vw] font-extrabold leading-[0.9] tracking-tight md:text-[10vw]">
              <span className="block">WE BELIEVE</span>
              <span className="block text-transparent [-webkit-text-stroke:2px_hsl(var(--foreground))]">
                IN CREATIVITY
              </span>
              <span className="block">& COFFEE</span>
            </h1>
          </div>
        </section>

        {/* 2. We Craft Wonderful Digital Experiences */}
        <section className="relative overflow-hidden bg-background py-24 md:py-32">
          <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:px-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <div>
              <h2 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
                WE CRAFT WONDERFUL{" "}
                <span className="inline-flex items-center gap-3">
                  <span className="hidden h-1 w-16 bg-foreground md:inline-block" />
                  DIGITAL
                </span>{" "}
                EXPERIENCES FOR BRANDS
              </h2>
              <div className="mt-12 hidden md:block">
                <svg viewBox="0 0 300 80" className="h-20 w-72 text-foreground/70">
                  <path
                    d="M10,20 Q120,90 260,55"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <path d="M250,45 L265,55 L255,68" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-10">
              <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
                A team with a desire to work, grow & create new things. We are thinkers, we are
                creators, we are a small team with big brains! We provide marketing solutions to
                grow your business & brands digitally. Our expertise transcends across industries
                and we partner with the finest. We help many growth organizations in e-commerce,
                SaaS, retail, education, healthcare and more to reach their full potential.
              </p>
              <div>
                <Link to="/solutions">
                  <Button
                    variant="outline"
                    className="rounded-full border-foreground px-8 py-6 text-sm font-semibold uppercase tracking-widest hover:bg-foreground hover:text-background"
                  >
                    Explore Me
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Global Partner brand strip */}
        <section className="border-y border-border bg-background py-16">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12">
            <h3 className="mb-10 text-2xl font-bold md:text-3xl">Global Partner & Clients</h3>
            <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 opacity-70">
              {brands.map((b) => (
                <span
                  key={b}
                  className="text-2xl font-semibold tracking-tight text-muted-foreground md:text-3xl"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Our Values carousel */}
        <section className="relative overflow-hidden bg-background py-24 md:py-32">
          <div className="pointer-events-none absolute right-[-4rem] top-1/2 -translate-y-1/2 select-none text-[18rem] font-extrabold leading-none tracking-tighter text-foreground/5 md:text-[26rem]">
            VALUES
          </div>
          <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 gap-16 px-6 md:px-12 lg:grid-cols-[1fr_1.2fr_1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Our Values
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div
                className={`relative aspect-[3/4] w-full -rotate-6 rounded-md bg-gradient-to-br ${current.gradient} p-8 shadow-2xl transition-all duration-500`}
              >
                <div className="flex justify-between text-[10px] font-mono uppercase text-white/80">
                  <span>Graphic Design<br />Brand Identity<br />Content Creation</span>
                  <span className="text-right">Organic Marketing<br />UI/UX Design<br />Content Marketing</span>
                </div>
                <div className="mt-16 text-white">
                  <h3 className="text-4xl font-extrabold leading-tight md:text-5xl">{current.title}</h3>
                  <p className="mt-4 text-3xl font-bold md:text-4xl">{current.tag}</p>
                  <p className="mt-12 text-2xl font-semibold italic">{current.subtitle}</p>
                </div>
                <div className="absolute bottom-6 right-6 text-right text-xs font-mono text-white/80">
                  Get<br />Inspired<br />@nxuniq
                </div>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <button
                  onClick={() => setSlide((s) => (s - 1 + values.length) % values.length)}
                  className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                <span className="h-px flex-1 bg-border" />
                <button
                  onClick={() => setSlide((s) => (s + 1) % values.length)}
                  className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-foreground hover:text-primary"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl">OUR MISSION —</h3>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                Nova is a famjam! Whether a client or a team member, we love to work hard and
                chill harder. Our mission is to build a culture where each of our team members
                and clients aspires to work with us.
              </p>
            </div>
          </div>
        </section>

        {/* 5. What We Believe */}
        <section className="relative overflow-hidden bg-secondary/50 py-24 md:py-32">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
              <h2 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
                WHAT WE
                <br />
                BELIEVE
              </h2>
              <div className="relative">
                <div className="hidden h-px w-full bg-foreground/40 md:block" />
                <p className="mt-6 max-w-md text-lg text-muted-foreground">
                  We bring innovative digital solutions to even the most difficult business
                  problems.
                </p>
              </div>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {beliefs.map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl border border-border bg-background/60 p-8 transition-transform hover:-translate-y-1"
                >
                  <h3 className="text-xl font-extrabold tracking-tight">{b.title}</h3>
                  <p className="mt-8 leading-relaxed text-muted-foreground">{b.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Let's Get a Coffee CTA */}
        <section className="relative overflow-hidden bg-background py-24 md:py-32">
          <div className="absolute right-[-6rem] top-[-6rem] h-[28rem] w-[28rem] rounded-full bg-foreground/5" />
          <div className="relative mx-auto max-w-[1600px] px-6 md:px-12">
            <h2 className="text-6xl font-extrabold leading-[0.95] tracking-tight md:text-[8rem]">
              LET'S GET A
              <br />
              COFFEE?
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:ml-auto md:text-right">
              Any brand without a digital connect feels incomplete. Our goal is to ensure that
              every way your brand is conveyed to audiences across screens.
            </p>

            <div className="mt-16 grid gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight md:text-3xl">
                  DON'T BE AFRAID
                  <br />
                  SAY HELLO
                </h3>
                <div className="mt-8 space-y-3 text-lg">
                  <a href="tel:+918904909955" className="block underline-offset-4 hover:underline">
                    +91 8904909955
                  </a>
                  <a href="mailto:hello@nova.com" className="block underline-offset-4 hover:underline">
                    hello@nova.com
                  </a>
                </div>
                <div className="mt-10">
                  <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                    <Sparkles className="h-4 w-4 text-primary" /> Follow Us
                    <span className="ml-2 inline-block h-px w-16 bg-border" />
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {["Instagram", "LinkedIn", "Facebook"].map((s) => (
                      <a
                        key={s}
                        href="#"
                        className="rounded-full border border-border px-5 py-2 text-xs font-semibold uppercase tracking-widest hover:border-foreground"
                      >
                        {s}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <form className="space-y-8">
                <div className="grid gap-8 md:grid-cols-2">
                  <FloatingInput label="Name" />
                  <FloatingInput label="Email" type="email" />
                  <FloatingInput label="Phone" />
                  <FloatingInput label="Subject" />
                </div>
                <FloatingInput label="Messages" textarea />
                <p className="text-xs text-muted-foreground">
                  For Business Enquiries Only (For jobs, please visit{" "}
                  <span className="text-primary underline">Careers page</span>)
                </p>
                <Button
                  type="submit"
                  className="group rounded-full bg-primary px-8 py-6 text-sm font-semibold uppercase tracking-widest text-primary-foreground hover:scale-105"
                >
                  Send Message
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function FloatingInput({
  label,
  type = "text",
  textarea = false,
}: {
  label: string;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <label className="group relative block">
      <span className="block text-sm font-medium text-muted-foreground">{label}</span>
      {textarea ? (
        <textarea
          rows={3}
          className="mt-2 w-full resize-none border-0 border-b border-border bg-transparent py-2 outline-none focus:border-foreground"
        />
      ) : (
        <input
          type={type}
          className="mt-2 w-full border-0 border-b border-border bg-transparent py-2 outline-none focus:border-foreground"
        />
      )}
    </label>
  );
}
