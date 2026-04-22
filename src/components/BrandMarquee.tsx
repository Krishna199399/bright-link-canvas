const brands = [
  "Mercedes", "Coldwell", "Biryani Co.", "PeopleWorks",
  "Humann", "Leadrat", "Adgro", "Chattels", "SSR", "Vihaan",
];

export function BrandMarquee() {
  const items = [...brands, ...brands];
  return (
    <section className="border-y border-border bg-background py-10">
      <div className="mb-6 px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          — Partners we collaborate with
        </p>
      </div>
      <div className="overflow-hidden">
        <div className="marquee flex w-max gap-16 px-8">
          {items.map((b, i) => (
            <div
              key={i}
              className="text-2xl font-bold uppercase tracking-tight text-muted-foreground/60 md:text-4xl"
            >
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
