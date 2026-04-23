import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [solutionOpen, setSolutionOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links: { to: string; label: string }[] = [
    { to: "/agency", label: "Agency" },
    { to: "/solutions", label: "Solution" },
    { to: "/work", label: "Work" },
    { to: "/connect", label: "Connect" },
    { to: "/contact", label: "Contact" },
  ];

  const solutionItems = [
    { to: "/solutions/digital-marketing", label: "Digital Marketing" },
    { to: "/solutions/branding", label: "Branding Solution" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">
        <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
          <span className="text-primary">●</span>
          <span>nova<span className="text-primary">.</span></span>
        </Link>
        <nav className="hidden gap-10 md:flex">
          {links.map((l) =>
            l.label === "Solution" ? (
              <div
                key={l.label}
                className="relative"
                onMouseEnter={() => setSolutionOpen(true)}
                onMouseLeave={() => setSolutionOpen(false)}
              >
                <Link
                  to={l.to}
                  className="text-sm font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
                  activeProps={{ className: "text-foreground" }}
                >
                  {l.label}
                </Link>
                {solutionOpen && (
                  <div className="absolute left-1/2 top-full -translate-x-1/2 pt-4">
                    <div className="min-w-[220px] rounded-md border border-border bg-background/95 p-2 shadow-xl backdrop-blur-md">
                      {solutionItems.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="block rounded px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                          activeProps={{ className: "text-foreground bg-secondary" }}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={l.label}
                to={l.to}
                className="text-sm font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
                activeOptions={{ exact: true }}
                activeProps={{ className: "text-foreground" }}
              >
                {l.label}
              </Link>
            )
          )}
        </nav>
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border md:hidden"
        >
          <div className="space-y-1.5">
            <span className="block h-px w-5 bg-foreground" />
            <span className="block h-px w-5 bg-foreground" />
          </div>
        </button>
        <Link
          to="/contact"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 md:inline-flex"
        >
          Let's talk →
        </Link>
      </div>
      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium uppercase tracking-wider text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
            {solutionItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-6 py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                ↳ {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
