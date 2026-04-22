import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="relative bg-background pt-20">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          {/* LEFT: info columns */}
          <div className="grid gap-12 sm:grid-cols-3">
            {/* Brand + address */}
            <div className="sm:col-span-1">
              <div className="flex items-center gap-2 text-3xl font-extrabold tracking-tight">
                <span className="text-primary">●</span>
                nova<span className="text-primary">.</span>
              </div>
              <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted-foreground">
                826/17, 2nd floor, 41st Cross Rd, near Jain College, Putlanpalya,
                Jayanagara 9th Block, Jayanagar, Bangalore, Karnataka 560069
              </p>
              <p className="mt-6 text-sm text-foreground">business@novastudio.com</p>
            </div>

            {/* Information */}
            <div>
              <h4 className="text-lg font-semibold text-foreground">Information</h4>
              <ul className="mt-8 space-y-5 text-sm text-muted-foreground">
                <li><Link to="/solutions" className="hover:text-primary transition-colors">Agency</Link></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Career</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Faqs</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blogs</a></li>
              </ul>
            </div>

            {/* Next move */}
            <div>
              <h4 className="text-lg font-extrabold uppercase tracking-wide text-foreground">
                Next Move
              </h4>
              <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                While you work with us, you don't hire a team of digital marketing agency;
                conversely, you build an internal marketing team. Together we move faster.
              </p>
            </div>
          </div>

          {/* RIGHT: red CTA card */}
          <a
            href="#contact"
            className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-primary p-10 text-primary-foreground shadow-[var(--shadow-red)] transition-transform hover:scale-[1.01] lg:-mt-40 lg:mb-4"
          >
            {/* Decorative rings */}
            <div className="pointer-events-none absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full border border-primary-foreground/20" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-[300px] w-[300px] rounded-full border border-primary-foreground/20" />
            <div className="pointer-events-none absolute -bottom-10 -right-10 h-[180px] w-[180px] rounded-full border border-primary-foreground/30" />

            <h3 className="relative max-w-md text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
              Have a project in your mind?
            </h3>

            <div className="relative mt-10 flex items-end justify-between">
              <span className="text-base font-semibold uppercase tracking-[0.25em]">
                Let's talk
              </span>
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-foreground text-2xl text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </div>
          </a>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border py-8 text-sm text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Nova Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Instagram</a>
            <a href="#" className="hover:text-foreground">LinkedIn</a>
            <a href="#" className="hover:text-foreground">Behance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
