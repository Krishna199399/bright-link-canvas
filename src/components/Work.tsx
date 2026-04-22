const work = [
  { title: "Ayurvedic Hospital", category: "Healthcare", year: "2024", color: "oklch(0.45 0.15 140)" },
  { title: "Japanese Cuisine", category: "Restaurant", year: "2024", color: "oklch(0.55 0.22 25)" },
  { title: "SaaS Product", category: "Technology", year: "2024", color: "oklch(0.4 0.18 260)" },
  { title: "Hotels & Tourism", category: "Hospitality", year: "2023", color: "oklch(0.55 0.15 80)" },
  { title: "E-Commerce", category: "Retail", year: "2023", color: "oklch(0.5 0.2 320)" },
  { title: "Design Institute", category: "Education", year: "2023", color: "oklch(0.5 0.18 200)" },
];

export function Work() {
  return (
    <section id="work" className="bg-background py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-16 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Selected work</p>
            <h2 className="mt-4 text-display tracking-[0.2em]">W o r k</h2>
          </div>
          <a href="#contact" className="hidden text-sm font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary md:block">
            See all →
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {work.map((w) => (
            <a
              key={w.title}
              href="#contact"
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-border"
            >
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${w.color}, oklch(0.18 0 0))`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-between p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-background/60 px-3 py-1 text-xs uppercase tracking-wider backdrop-blur">
                    {w.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{w.year}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold leading-tight">{w.title}</h3>
                  <div className="mt-3 flex items-center gap-2 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    View case study →
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
