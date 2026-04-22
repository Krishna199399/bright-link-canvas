const core = [
  {
    letter: "C",
    n: "01",
    title: "Creativity",
    desc: "Driving innovative solutions that inspire and captivate, ensuring our clients stand out.",
  },
  {
    letter: "O",
    n: "02",
    title: "Observation",
    desc: "We observe trends and behaviours, leveraging insights to tailor strategies that resonate.",
  },
  {
    letter: "R",
    n: "03",
    title: "Research",
    desc: "We delve into data and trends to make informed decisions, creative yet research-backed.",
  },
  {
    letter: "E",
    n: "04",
    title: "Execution",
    desc: "Where vision becomes reality. Precise, results-oriented implementation that delivers.",
  },
];

export function Core() {
  return (
    <section id="agency" className="border-y border-border bg-background py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-20 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Our CORE moves</p>
          <h2 className="text-display">
            Unlocking growth <br /> with our <span className="text-primary">C.O.R.E</span>
          </h2>
        </div>

        <div className="grid divide-y divide-border border-y border-border md:grid-cols-2 md:divide-y-0 md:divide-x">
          {core.map((c) => (
            <div
              key={c.letter}
              className="group relative flex flex-col gap-6 p-10 transition-colors hover:bg-card md:p-14"
            >
              <div className="flex items-start justify-between">
                <div className="text-[8rem] font-extrabold leading-none text-outline group-hover:text-primary md:text-[12rem]">
                  {c.letter}
                </div>
                <span className="font-mono text-sm text-muted-foreground">{c.n}</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold md:text-3xl">{c.title}</h3>
                <p className="mt-3 max-w-md text-muted-foreground">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
