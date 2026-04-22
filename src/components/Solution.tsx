const services = [
  {
    title: "Branding",
    desc: "We don't just slap a logo and colours on your brand. We build identities people fall in love with.",
    items: ["Brand strategy", "Positioning", "Identity & guidelines", "Launch & comms", "Web design"],
  },
  {
    title: "Digital Marketing",
    desc: "Unlocking the secrets of elevated branding and performance with our creative digital marketing services.",
    items: ["Content creation", "UGC & influencers", "Social media", "SEO", "Performance marketing"],
  },
];

export function Solution() {
  return (
    <section id="solution" className="bg-background py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-20 grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Our solution</p>
            <h2 className="mt-4 text-display">
              If you're <span className="text-outline">seeking</span> a partner to elevate your brand.
            </h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-muted-foreground md:text-xl">
            51% of consumers research products on Google before buying. As a full-funnel
            digital agency, we help you reach the right audience with creative campaigns
            that resonate with your brand voice — not template strategies.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-10 transition-all hover:border-primary"
            >
              <div className="absolute right-8 top-8 text-sm font-mono text-muted-foreground">
                0{i + 1}
              </div>
              <h3 className="text-3xl font-bold md:text-4xl">{s.title}</h3>
              <p className="mt-4 text-muted-foreground">{s.desc}</p>
              <ul className="mt-8 space-y-3 border-t border-border pt-6">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-sm">
                    <span className="h-1 w-6 bg-primary" />
                    {it}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Explore service →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
