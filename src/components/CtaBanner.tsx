export function CtaBanner() {
  return (
    <section id="connect" className="relative overflow-hidden bg-background py-32">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative mx-auto max-w-[1600px] px-6 text-center md:px-12">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">
          Have a project in mind?
        </p>
        <h2 className="mx-auto mt-6 max-w-5xl text-mega leading-[0.9]">
          Let's make <br />
          <span className="text-primary italic">something</span> great.
        </h2>
        <a
          href="#contact"
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-5 text-base font-semibold text-primary-foreground transition-transform hover:scale-105"
        >
          So... coffee? ☕
          <span className="text-xl">→</span>
        </a>
      </div>
    </section>
  );
}
