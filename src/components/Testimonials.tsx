const testimonials = [
  {
    name: "Yashwanth",
    role: "Co-Founder",
    quote: "Reliable, professional, consistent. They understand our requirements clearly and deliver on time with quality output. Their ideas are creative yet practical.",
  },
  {
    name: "Mansi",
    role: "Founder",
    quote: "Truly blown by the professionalism of the team. They follow up on every detail. You guys have helped my business grow so much more than I imagined.",
  },
  {
    name: "Kiran",
    role: "COO",
    quote: "It's been 3 years working with them — thoughtful, consistent, and focused on real results. A smooth and impactful partnership.",
  },
  {
    name: "Sheik Murad",
    role: "Co-Founder",
    quote: "A game-changer. Their digital expertise transformed our online presence, driving real results and exceeding expectations.",
  },
];

export function Testimonials() {
  return (
    <section className="border-y border-border bg-card py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-16 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Voices of impact</p>
          <h2 className="mt-4 text-display">
            The impact we create, told by <span className="text-outline">clients.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-3xl border border-border bg-background p-10 transition-colors hover:border-primary"
            >
              <div className="mb-6 text-5xl leading-none text-primary">"</div>
              <blockquote className="text-lg leading-relaxed text-foreground/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
