import { useEffect, useRef, useState } from "react";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ x, y });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const headline = "We're unique.";

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-screen overflow-hidden bg-background pt-32"
      style={{ perspective: "1200px" }}
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 hero-gradient-bg" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Looping background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
        poster=""
      >
        <source
          src="https://cdn.coverr.co/videos/coverr-abstract-particle-network-2774/1080p.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-background/55" />

      {/* Floating glow orbs */}
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full blur-3xl float-slow"
        style={{
          background: "radial-gradient(circle, oklch(0.55 0.25 280 / 0.45), transparent 65%)",
          transform: `translate3d(${tilt.x * -40}px, ${tilt.y * -40}px, 0)`,
        }}
      />
      <div
        className="pointer-events-none absolute right-0 top-10 h-[32rem] w-[32rem] rounded-full blur-3xl float-slower"
        style={{
          background: "radial-gradient(circle, oklch(0.62 0.24 27 / 0.4), transparent 65%)",
          transform: `translate3d(${tilt.x * 40}px, ${tilt.y * 40}px, 0)`,
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full blur-3xl float-slow"
        style={{
          background: "radial-gradient(circle, oklch(0.65 0.22 220 / 0.35), transparent 65%)",
        }}
      />

      {/* Particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 8) * 0.6}s`,
              animationDuration: `${8 + (i % 6)}s`,
            }}
          />
        ))}
      </div>

      <div
        className="relative mx-auto flex max-w-[1600px] flex-col gap-8 px-6 pb-20 md:px-12"
        style={{
          transform: `rotateX(${tilt.y * -3}deg) rotateY(${tilt.x * 3}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.2s ease-out",
        }}
      >
        <div
          className={`flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground ${mounted ? "reveal-up" : "opacity-0"}`}
          style={{ animationDelay: "0.1s" }}
        >
          <span className="h-px w-12 bg-primary shadow-[0_0_12px_var(--primary)]" />
          Your Brand Growth, Our Passion
        </div>

        <h1 className="text-mega font-display">
          <span className="block">
            {"We're".split("").map((c, i) => (
              <span
                key={i}
                className={mounted ? "letter-reveal inline-block" : "opacity-0 inline-block"}
                style={{ animationDelay: `${0.2 + i * 0.05}s` }}
              >
                {c === " " ? "\u00A0" : c}
              </span>
            ))}
          </span>
          <span className="block">
            {"unique.".split("").map((c, i) => (
              <span
                key={i}
                className={`text-outline neon-glow ${mounted ? "letter-reveal inline-block" : "opacity-0 inline-block"}`}
                style={{ animationDelay: `${0.5 + i * 0.05}s` }}
              >
                {c}
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-8 grid max-w-3xl gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <p
            className={`text-lg leading-relaxed text-muted-foreground md:text-xl ${mounted ? "reveal-up" : "opacity-0"}`}
            style={{ animationDelay: "1.0s" }}
          >
            As the leading creative digital agency, we focus on brand aesthetics
            and the creation of unique digital content that not only delivers
            results — but feels effortless to work with.
          </p>
          <a
            href="#solution"
            className={`group glass-card relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-xs font-semibold uppercase tracking-wider cta-glow ${mounted ? "reveal-up" : "opacity-0"}`}
            style={{ animationDelay: "1.2s" }}
          >
            <span className="relative z-10 transition-transform duration-300 group-hover:translate-y-1">
              ↓
            </span>
          </a>
        </div>

        <div
          className={`mt-12 grid grid-cols-2 gap-4 border-t border-border/60 pt-8 md:grid-cols-4 ${mounted ? "reveal-up" : "opacity-0"}`}
          style={{ animationDelay: "1.4s" }}
        >
          {[
            ["120+", "Projects"],
            ["95%", "Retention"],
            ["8 yrs", "Experience"],
            ["12M+", "Ad spend"],
          ].map(([k, v], i) => (
            <div
              key={k}
              className="glass-card rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${1.4 + i * 0.1}s` }}
            >
              <div className="text-3xl font-bold md:text-4xl">{k}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
