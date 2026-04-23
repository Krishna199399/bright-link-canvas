import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CtaBanner } from "@/components/CtaBanner";

export const Route = createFileRoute("/solutions/")({
  head: () => ({
    meta: [
      { title: "Solutions — Full-Funnel Branding & Digital Marketing | Nova" },
      {
        name: "description",
        content:
          "Full-funnel branding and digital marketing services for high search rankings, quality traffic, leads and conversions.",
      },
      { property: "og:title", content: "Solutions — Nova Creative Agency" },
      {
        property: "og:description",
        content: "Branding, strategy, digital solutions, elements, interaction and design.",
      },
    ],
  }),
  component: SolutionsPage,
});

const marqueeWords = [
  "BRANDING",
  "STRATEGY",
  "DIGITAL SOLUTION",
  "ELEMENT",
  "INTERACTION",
  "DESIGN",
];

const services = [
  {
    title: "BRANDING",
    desc: "We don't just slap a logo & colours on your brand and give it to the audience. Instead, we will have fun with it! Let's build your brand?",
    items: [
      "Branding Strategy",
      "Brand Positioning",
      "Brand Identity & Guidelines",
      "Brand Launch & Communication",
      "Web Design",
    ],
  },
  {
    title: "DIGITAL MARKETING",
    desc: "Unlocking the Secrets of Elevated Branding and Performance with our creative digital marketing services in Bangalore.",
    items: [
      "Content Creation",
      "UGC & Influencers",
      "Social Media Marketing",
      "Search Engine Optimisation",
      "Performance Marketing",
    ],
  },
];

const steps = [
  {
    n: "01",
    title: "Digital Research",
    desc: "We integrate online and digital technology to research, analyse and study market scope.",
  },
  {
    n: "02",
    title: "Digital Strategy",
    desc: "Defining your brand voice through effective digital strategy and marketing campaigns.",
  },
  {
    n: "03",
    title: "Digital Experience",
    desc: "Creating brand identities where customers experience your brand voice and message.",
  },
  {
    n: "04",
    title: "Digital Growth",
    desc: "With all effective digital planning, we build your brand presence and revenue growth.",
  },
];

const stats = [
  { v: "25+", l: "Project completed" },
  { v: "90%", l: "Client Satisfaction" },
  { v: "07", l: "Years experiences" },
  { v: "10+", l: "Million Ad Spent" },
];

const partners = ["Google Partner", "Meta Business", "Agency Partners", "Microsoft", "Shopify", "Adobe"];

const industries = [
  { name: "Health Care", region: "IN", year: "2020" },
  { name: "Education", region: "IN, UK", year: "2022" },
  { name: "Real Estate", region: "IN", year: "2018" },
  { name: "Fintech", region: "IN, UK, US", year: "2021" },
  { name: "E-Commerce", region: "IN, AU, UAE", year: "2018" },
  { name: "Hotel & Tourism", region: "IN, UK", year: "2020" },
  { name: "Info Technology", region: "IN, US", year: "2021" },
];

function SolutionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-24">
        {/* Red marquee */}
        <section className="overflow-hidden bg-primary py-6">
          <div className="flex whitespace-nowrap marquee">
            {[...marqueeWords, ...marqueeWords, ...marqueeWords].map((w, i) => (
              <span
                key={i}
                className="mx-12 text-3xl font-extrabold uppercase tracking-tight text-primary-foreground md:text-5xl"
              >
                {w}
              </span>
            ))}
          </div>
        </section>

        {/* Headline */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-5xl px-6 text-center md:px-12">
            <h1 className="text-display">
              Full-Funnel Branding & Digital Marketing Services for High Search Rankings,
              Quality Traffic, Leads & Conversions
            </h1>
          </div>
        </section>

        {/* Services */}
        <section className="pb-24">
          <div className="mx-auto grid max-w-[1600px] gap-6 px-6 md:grid-cols-2 md:px-12">
            {services.map((s) => (
              <div
                key={s.title}
                className="rounded-3xl border border-border bg-card p-10 transition-colors hover:border-primary md:p-14"
              >
                <h2 className="text-3xl font-bold md:text-5xl">{s.title}</h2>
                <p className="mt-12 max-w-md text-muted-foreground">{s.desc}</p>
                <ul className="mt-6 space-y-2 text-muted-foreground">
                  {s.items.map((it) => (
                    <li key={it}>– {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Workflow */}
        <section className="border-t border-border py-24 md:py-32">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12">
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Workflow</p>
              <h2 className="mt-4 text-display">How we work</h2>
            </div>

            <div className="relative mt-20">
              <div className="absolute left-0 right-0 top-[60px] hidden h-px bg-border md:block" />
              <div className="grid gap-12 md:grid-cols-4">
                {steps.map((s) => (
                  <div key={s.n} className="text-center">
                    <p className="text-sm text-muted-foreground">Step {s.n}</p>
                    <div className="mx-auto my-6 h-3 w-3 rounded-full bg-primary" />
                    <p className="text-7xl font-bold text-muted-foreground/30">{s.n}</p>
                    <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                    <p className="mx-auto mt-3 max-w-[14rem] text-sm text-muted-foreground">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-t border-border py-24">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.l}
                  className="flex aspect-square flex-col items-center justify-center rounded-full border border-border text-center"
                >
                  <div className="text-5xl font-bold text-primary md:text-6xl">{s.v}</div>
                  <div className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-24 text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Global partners with whom we collaborate and work
              </p>
              <div className="mt-10 grid grid-cols-2 items-center gap-10 opacity-60 md:grid-cols-6">
                {partners.map((p) => (
                  <div
                    key={p}
                    className="text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Industry */}
        <section className="border-t border-border py-24 md:py-32">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12">
            <h2 className="max-w-3xl text-display">
              Partnering with innovative platforms in the industry is a source of great Pride.
            </h2>

            <div className="mt-20 grid gap-12 md:grid-cols-2">
              <div className="relative flex items-center justify-center">
                <span
                  className="text-outline select-none text-[8rem] font-extrabold leading-none tracking-tighter md:text-[14rem]"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  INDUSTRY
                </span>
              </div>
              <div>
                <p className="max-w-md text-muted-foreground">
                  We're passionate about doing the best digital innovation we can and pushing new
                  technology to its limits. And we achieve results we're proud of beyond the realm.
                </p>
                <div className="mt-12 divide-y divide-border border-y border-border">
                  {industries.map((i) => (
                    <div
                      key={i.name}
                      className="grid grid-cols-3 items-center py-5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span>{i.name}</span>
                      <span className="text-center">{i.region}</span>
                      <span className="text-right">{i.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>
      <SiteFooter />
    </div>
  );
}
