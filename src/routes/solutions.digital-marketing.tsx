import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/solutions/digital-marketing")({
  head: () => ({
    meta: [
      { title: "Digital Marketing Service — Nova" },
      {
        name: "description",
        content:
          "Best Digital Marketing Service. SEO, Social Media, Content, and PPC built around your brand's growth.",
      },
      { property: "og:title", content: "Digital Marketing — Nova" },
      {
        property: "og:description",
        content: "Full-funnel digital marketing aligned to trends.",
      },
    ],
  }),
  component: DigitalMarketingPage,
});

const marqueeWords = [
  "STRATEGY",
  "BRANDING",
  "AGENCY",
  "TYPHOGRAPHY",
  "DESIGN",
  "INTERACTION",
  "ELEMENT",
  "DIGITAL SOLUTION",
];

const services = [
  {
    n: "01",
    title: "Search Engine Optimization",
    desc: "We are looking for strategies to position your website and organic results at the top of search engines as competition intensifies.",
  },
  {
    n: "02",
    title: "Social Media",
    desc: "Let us emphasize your brand, product, and service by communicating with your customers via unique, creative, and informative social media campaigns and content.",
  },
  {
    n: "03",
    title: "Content Marketing",
    desc: "Create content that is informative, memorable, and convincing. We will help you turn your target audience into customers by utilising digital and online platforms.",
  },
  {
    n: "04",
    title: "Pay Per Click",
    desc: "We make every click count. If you want to increase your conversions and ROI consider investing in PPC! Know more.",
  },
];

const stats = [
  { v: "7+", l: "Years Of Expertise In The Industry" },
  { v: "45+", l: "Project Delivered Across Global" },
  { v: "10X", l: "ROI Driven With Proven Records" },
  { v: "85%", l: "Achieved Client Satisfaction" },
];

const values = [
  { title: "Client Focus", desc: "We believe in understanding what our client really needs and devise a solution strategically, with our own uniqueness. We prioritize listening, adapting and going the extra mile to build strong, lasting relationships." },
  { title: "Innovation", desc: "As our name suggests, we emphasize being innovative, being unique in the field of Digital marketing. Whether it's trying out new things or doing the same old, in a not-so-same old, we take pleasure in expressing." },
  { title: "Honesty", desc: "Our Agency takes pride in moral values, being honest while addressing client concerns and staying transparent through out the deal, right from the start, all the while promising to deliver." },
  { title: "Consistency", desc: "Consistent effort, consistent results. That's the motto. From posting on social media to drive your social media score, to steadily meeting set targets, we align our goals accordingly to stay consistent." },
  { title: "Results Driven", desc: "As Experts in Digital Marketing, coming from a city like Bangalore that is filled to the brim with competition, we are forced to make risky decisions. We base our decisions on facts, figures, data, and statistics and then thread the needle with creativity." },
];

const faqs = [
  { q: "Are digital marketing and advertising the same?", a: "Actually, no, but many people think both are the same. Advertising is a paid practice. However, digital marketing can be done without spending money on advertising. Digital marketing services include organic marketing techniques such as SEO, local business setup, and social media planning and posting, among others." },
  { q: "Why choose a digital marketing service provider over employing in-house?", a: "Agencies bring specialized expertise, multi-disciplinary teams, and proven processes at a fraction of the cost of building an in-house team." },
  { q: "What clients have you worked with so far?", a: "We've partnered with brands across Healthcare, Education, Real Estate, Fintech, E-Commerce, Hospitality and IT across IN, UK, US, AU and UAE." },
  { q: "What size of companies does your digital marketing agency work with?", a: "From early-stage startups to established enterprises — our engagements scale with your ambition." },
  { q: "How Can I Become Your Client for Digital Marketing services?", a: "Drop us a message via the contact form or email us — we'll set up a discovery call within 24 hours." },
];

function DigitalMarketingPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-24">
        {/* Hero */}
        <section className="py-32 md:py-40">
          <div className="mx-auto max-w-[1600px] px-6 text-center md:px-12">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
              Your Brand's Presence
            </p>
            <h1 className="mt-6 text-6xl font-bold leading-none md:text-9xl">
              Digital Marketing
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
              Who Do Provide
            </p>
            <div className="mt-8 grid gap-12 md:grid-cols-3">
              <h2 className="text-4xl font-bold leading-tight md:text-5xl">
                Digital Marketing Service in Bangalore
              </h2>
              <p className="text-muted-foreground">
                We offer professional digital marketing services that create meaningful and engaging
                experiences for your customers, driven by a strong commitment to creativity.
              </p>
              <div className="flex justify-end">
                <div className="flex h-32 w-32 items-center justify-center rounded-full border border-border text-sm">
                  Need Help? ↗
                </div>
              </div>
            </div>

            {/* Services list */}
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
                New Gen – Digital Marketing Service Aligned to Trends
              </h2>
              <p className="mt-8 text-muted-foreground">
                Welcome to the new era of digital marketing — where staying ahead of trends is just
                the beginning. We're all about crafting solutions that vibe with today's
                fast-moving world. From the latest social media trends to data-driven strategies,
                we align our approach with what's fresh, effective, and unique, and design a path
                that helps you stay relevant, progressive, and a step ahead.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="border-t border-border py-24 md:py-32">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12">
            <h2 className="text-4xl font-bold md:text-5xl">Our Core Digital Marketing Values</h2>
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

        {/* Yo Journey */}
        <section className="border-t border-border py-24 md:py-32">
          <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-2 md:px-12">
            <div>
              <h2 className="text-7xl font-bold leading-none md:text-9xl">
                Yo!<br />Journey<br />Begins<br />Here
              </h2>
            </div>
            <div>
              <p className="text-muted-foreground">
                Ready to take your brand to the next level? Nova is an agency expert in digital
                marketing service in Bangalore that is all about aiding brands and businesses like
                yours shine online. Let's chat about it over some hot coffee, get to know each
                other, talk about your vision and whatnot.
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
              Looking for a digital marketing service in bangalore? And, wondering why you need to
              work with us.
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
