import heroShape from "@/assets/hero-shape.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-background pt-32">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div
        className="absolute right-0 top-0 hidden h-full w-1/2 bg-cover bg-center opacity-90 md:block"
        style={{ backgroundImage: `url(${heroShape})`, mixBlendMode: "screen" }}
      />
      <div className="absolute right-0 top-0 hidden h-full w-1/2 bg-gradient-to-l from-transparent via-background/30 to-background md:block" />

      <div className="relative mx-auto flex max-w-[1600px] flex-col gap-8 px-6 pb-20 md:px-12">
        <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
          <span className="h-px w-12 bg-primary" />
          Your Brand Growth, Our Passion
        </div>

        <h1 className="text-mega font-display">
          <span className="block">We're</span>
          <span className="block text-outline">unique.</span>
        </h1>

        <div className="mt-8 grid max-w-3xl gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            As the leading creative digital agency, we focus on brand aesthetics
            and the creation of unique digital content that not only delivers
            results — but feels effortless to work with.
          </p>
          <a
            href="#solution"
            className="group flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-border text-xs font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:bg-primary"
          >
            <span className="transition-transform group-hover:translate-y-1">↓</span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-8 border-t border-border pt-8 md:grid-cols-4">
          {[
            ["120+", "Projects"],
            ["95%", "Retention"],
            ["8 yrs", "Experience"],
            ["12M+", "Ad spend"],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="text-3xl font-bold md:text-4xl">{k}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
