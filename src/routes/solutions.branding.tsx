import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/solutions/branding")({
  head: () => ({
    meta: [
      { title: "Branding Solution — Nova" },
      {
        name: "description",
        content:
          "Brand strategy, identity, positioning and launch — built to make your brand unforgettable.",
      },
      { property: "og:title", content: "Branding Solution — Nova" },
      {
        property: "og:description",
        content: "End-to-end branding services from strategy to launch.",
      },
    ],
  }),
  component: BrandingPage,
});

const marqueeWords = [
  "IDENTITY",
  "STRATEGY",
  "POSITIONING",
  "GUIDELINES",
  "LAUNCH",
  "STORYTELLING",
  "DESIGN",
];

const services = [
  {
    n: "01",
    title: "Brand Strategy",
    desc: "We dig deep into your business, audience and market to craft a strategy that gives your brand a clear direction and reason to exist.",
  },
  {
    n: "02",
    title: "Brand Identity",
    desc: "Logo, typography, color, and the visual system that makes your brand instantly recognisable across every touchpoint.",
  },
  {
    n: "03",
    title: "Brand Positioning",
    desc: "We define exactly where your brand sits in the market and in the minds of customers — and how it stands apart.",
  },
  {
    n: "04",
    title: "Brand Launch",
    desc: "From teaser campaigns to launch day, we orchestrate the rollout that introduces your brand to the world with momentum.",
  },
];

const stats = [
  { v: "120+", l: "Brands Crafted Globally" },
  { v: "9+", l: "Years Building Identities" },
  { v: "30+", l: "Industries Served" },
  { v: "98%", l: "Client Retention Rate" },
];

const values = [
  { title: "Authenticity", desc: "We build brands rooted in truth — your story, your voice, your values made visible to the world." },
  { title: "Distinctiveness", desc: "We refuse the predictable. Every brand we touch is engineered to stand out, not blend in." },
  { title: "Consistency", desc: "A brand is only strong if it shows up the same way everywhere — we engineer systems that scale." },
  { title: "Empathy", desc: "Great brands speak to people, not at them. We design with your audience's lived experience in mind." },
  { title: "Craft", desc: "Pixel by pixel, word by word — we obsess over the details because that's what separates good from iconic." },
];

const faqs = [
  { q: "What's included in a brand identity package?", a: "Logo system, color palette, typography, iconography, photography direction, brand guidelines and ready-to-use templates across digital and print." },
  { q: "How long does a branding project take?", a: "Typical timelines range from 6 to 12 weeks depending on scope — strategy-only engagements can be faster, full identity builds may run longer." },
  { q: "Do you also handle brand launch?", a: "Yes. We craft launch campaigns, social rollouts, press kits and internal brand-activation materials so your launch lands with impact." },
  { q: "Can you rebrand an existing business?", a: "Absolutely. Rebrands are one of our specialities — we'll honour your equity while modernising what's holding you back." },
  { q: "How do I get started?", a: "Send us a brief through the contact form or write to us directly — we'll set up a discovery call within 24 hours." },
];

function BrandingPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-24">
        {/* Hero */}
        <section className="py-32 md:py-40">
          <div className="mx-auto max-w-[1600px] px-6 text-center md:px-12">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
              Your Brand's Story
            </p>
            <h1 className="mt-6 text-6xl font-bold leading-none md:text-9xl">
              Branding Solution
            </h1>
          </div>
        </section>

        {/* Marquee */}
        <section className="overflow-hidden bg-primary py-6">
          <div className="flex whitespace-nowrap marquee">
            {[...marqueeWords, ...marqueeWords, ...marqueeWords].map((w, i) => (
              <span
                key={i}
                className="mx-12 text-2xl font-bold uppercase tracking-wider text-primary-foreground md:text-4xl"
              >
                {w}
              </span>
            ))}
          </div>
        </section>

        {/* Who do provide */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              What We Build
            </p>
            <div className="mt-8 grid gap-12 md:grid-cols-3">
              <h2 className="text-4xl font-bold leading-tight md:text-5xl">
                Branding Services in Bangalore
              </h2>
              <p className="text-muted-foreground">
                We craft brands that don't just look good — they mean something. From naming and
                positioning to identity systems and launch, we're with you end-to-end.
              </p>
              <div className="flex justify-end">
                <div className="flex h-32 w-32 items-center justify-center rounded-full border border-border text-sm">
                  Need Help? ↗
                </div>
              </div>
            </div>

            <div className="mt-20 divide-y divide-border border-y border-border">
              {services.map((s) => (
                <div
                  key={s.n}
                  className="grid grid-cols-1 items-start gap-6 py-10 md:grid-cols-12"
                >
                  <div className="text-3xl font-bold text-muted-foreground md:col-span-1">
                    {s.n}
                  </div>
                  <h3 className="text-2xl font-bold md:col-span-3">{s.title}</h3>
                  <p className="text-muted-foreground md:col-span-7">{s.desc}</p>
                  <div className="md:col-span-1 md:text-right">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-primary hover:text-primary-foreground">
                      ↗
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-t border-border py-24">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12">
            <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.l}>
                  <div className="text-6xl font-bold text-primary md:text-7xl">{s.v}</div>
                  <p className="mt-4 text-sm text-muted-foreground">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* New Gen */}
        <section className="py-24 md:py-32">
          <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-2 md:px-12">
            <div className="aspect-square rounded-2xl bg-primary/80" />
            <div>
              <h2 className="text-4xl font-bold leading-tight text-muted-foreground md:text-5xl">
                Brands Built for the Next Decade
              </h2>
              <p className="mt-8 text-muted-foreground">
                A brand isn't a logo — it's a feeling people get when they think about you. We
                engineer that feeling on purpose. From the first sketch to the final guideline, we
                build brand systems that flex across every channel and grow with your ambition.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="border-t border-border py-24 md:py-32">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12">
            <h2 className="text-4xl font-bold md:text-5xl">Our Core Branding Values</h2>
            <div className="mt-16 grid gap-12 md:grid-cols-3">
              {values.map((v) => (
                <div key={v.title}>
                  <div className="mb-6 h-14 w-14 rounded-full border-2 border-primary" />
                  <h3 className="text-xl font-bold">{v.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Journey */}
        <section className="border-t border-border py-24 md:py-32">
          <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-2 md:px-12">
            <div>
              <h2 className="text-7xl font-bold leading-none md:text-9xl">
                Let's<br />Build<br />Your<br />Brand
              </h2>
            </div>
            <div>
              <p className="text-muted-foreground">
                Ready to give your brand the identity it deserves? Tell us about your vision —
                we'll bring the strategy, the craft, and the obsessive attention to detail.
              </p>
              <form className="mt-12 space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <input
                    placeholder="Name"
                    className="border-b border-border bg-transparent py-3 text-sm outline-none focus:border-primary"
                  />
                  <input
                    placeholder="Email"
                    className="border-b border-border bg-transparent py-3 text-sm outline-none focus:border-primary"
                  />
                </div>
                <textarea
                  placeholder="Messages"
                  rows={4}
                  className="w-full border-b border-border bg-transparent py-3 text-sm outline-none focus:border-primary"
                />
                <button
                  type="button"
                  className="rounded-full border border-border px-8 py-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-border py-24 md:py-32">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12">
            <h2 className="text-6xl font-bold md:text-8xl">FAQ's</h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Everything you need to know before kicking off your branding project with us.
            </p>
            <div className="mt-16 divide-y divide-border border-y border-border">
              {faqs.map((f, i) => (
                <div key={f.q} className="py-6">
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="flex w-full items-center justify-between text-left text-lg font-semibold"
                  >
                    <span>{f.q}</span>
                    <span className="text-2xl">{open === i ? "−" : "+"}</span>
                  </button>
                  {open === i && (
                    <p className="mt-4 max-w-4xl text-muted-foreground">{f.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
