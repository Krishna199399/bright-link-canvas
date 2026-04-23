import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Nova Creative Digital Agency" },
      { name: "description", content: "Selected case studies and clientfolio of work we've delivered across hospitality, SaaS, healthcare, retail and more." },
      { property: "og:title", content: "Work — Nova Creative Digital Agency" },
      { property: "og:description", content: "Selected case studies and clientfolio of work we've delivered across industries." },
    ],
  }),
  component: WorkPage,
});

const projects = [
  { n: "01", title: "Ayurvedic Hospital", year: "2024", img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&q=80" },
  { n: "02", title: "Japanese Cuisine", year: "2023", img: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=900&q=80" },
  { n: "03", title: "Saas Product", year: "2021", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80" },
  { n: "04", title: "Hotels & Tourism", year: "2021", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80" },
  { n: "05", title: "E – Commerce", year: "2021", img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900&q=80" },
  { n: "06", title: "Design Institute", year: "2018", img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&q=80" },
];

const brandsRow1 = ["Coldwell Banker", "Mercedes-Benz", "Peopleworks", "Keychron", "Biriyani Zone", "Chattels Design"];
const brandsRow2 = ["Sai Shishir Tours", "HKW Wealth", "TAC Security", "Humann", "Xperience Wave", "Leadrat"];
const brandsRow3 = ["Vedam", "Intoku", "Steadwork", "Fosmetic", "Advanced Grohair", "Pearlarc"];
const brandsRow4 = ["499", "S R Creations", "Shrivvi", "Sritara", "Twice"];

function WorkPage() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="px-6 pt-40 pb-20 md:px-12 md:pt-48">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-8 flex items-center gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Clientfolio</p>
            <span className="h-px flex-1 max-w-xs bg-border" />
          </div>
          <h1 className="text-[18vw] font-black leading-[0.85] tracking-tighter md:text-[15vw]">
            WORK
          </h1>
          <div className="mt-12 flex justify-center md:justify-end">
            <p className="max-w-md text-center text-muted-foreground md:text-left">
              While you work with us, you don't hire a team of digital marketing; conversely, you build an internal team to support the growth of your brand.
            </p>
          </div>
        </div>
      </section>

      {/* Project list with hover image */}
      <section className="relative px-6 py-20 md:px-12">
        <div className="mx-auto max-w-[1600px]">
          {projects.map((p, i) => (
            <div
              key={p.n}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className="group relative grid grid-cols-12 items-center gap-4 border-t border-border py-10 md:py-16 cursor-pointer transition-colors hover:bg-secondary/30"
            >
              <span className="col-span-2 text-sm text-muted-foreground md:col-span-1">{p.n}</span>
              <h2 className="col-span-10 text-3xl font-black uppercase tracking-tight md:col-span-8 md:text-6xl lg:text-7xl">
                {p.title}
              </h2>
              <div className="col-span-12 text-xs uppercase tracking-wider text-muted-foreground md:col-span-3 md:text-right">
                <p>Case Study</p>
                <p>Overview</p>
                <p className="mt-2">- {p.year}</p>
              </div>

              {/* Floating preview image */}
              <div
                className={`pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-[380px] w-[300px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg shadow-2xl transition-all duration-500 md:block ${
                  hover === i ? "opacity-100 scale-100" : "opacity-0 scale-90"
                }`}
              >
                <img src={p.img} alt={p.title} className="h-full w-full object-cover" />
              </div>
            </div>
          ))}
          <div className="border-t border-border" />
        </div>
      </section>

      {/* Partners In Growth */}
      <section className="px-6 py-32 md:px-12">
        <div className="mx-auto max-w-[1600px] text-center">
          <p className="text-sm text-muted-foreground">Partners In Growth</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
            FEW BRANDS WE HAVE WORKED WITH
          </h2>

          <div className="mt-20 space-y-16">
            {[brandsRow1, brandsRow2, brandsRow3, brandsRow4].map((row, ri) => (
              <div key={ri} className="grid grid-cols-2 items-center gap-10 md:grid-cols-3 lg:grid-cols-6">
                {row.map((b) => (
                  <div
                    key={b}
                    className="flex h-20 items-center justify-center text-lg font-semibold text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {b}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
