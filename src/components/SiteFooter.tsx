export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between md:px-12">
        <div className="flex items-center gap-2 text-xl font-extrabold">
          <span className="text-primary">●</span>
          nova<span className="text-primary">.</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Nova Studio. Crafted with creativity, consistency & coffee.
        </p>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground">Instagram</a>
          <a href="#" className="hover:text-foreground">LinkedIn</a>
          <a href="#" className="hover:text-foreground">Behance</a>
        </div>
      </div>
    </footer>
  );
}
