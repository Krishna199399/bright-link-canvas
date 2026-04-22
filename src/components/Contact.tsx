export function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-card py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">— Get in touch</p>
        <h2 className="mt-6 text-mega leading-[0.9] tracking-[0.05em]">
          Let's <br /> <span className="text-outline">connect.</span>
        </h2>

        <div className="mt-20 grid gap-16 md:grid-cols-2">
          <div>
            <p className="max-w-md text-lg text-muted-foreground">
              You're a progressive leader who wants to grow your organisation
              and realise its full potential. If you're open to new ideas — we've
              been looking for someone like you.
            </p>

            <div className="mt-12 space-y-6">
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Phone</div>
                <a href="tel:+918904909955" className="mt-1 block text-xl font-semibold hover:text-primary">
                  +91 89049 09955
                </a>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Email</div>
                <a href="mailto:hello@nova.agency" className="mt-1 block text-xl font-semibold hover:text-primary">
                  hello@nova.agency
                </a>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Studio</div>
                <p className="mt-1 max-w-xs text-base">
                  41st Cross Rd, Jayanagar 9th Block, Bengaluru, Karnataka 560069
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks! We'll be in touch within 24 hours.");
            }}
            className="space-y-5"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <input
                required
                placeholder="Your name"
                className="h-14 w-full rounded-xl border border-border bg-background px-5 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="h-14 w-full rounded-xl border border-border bg-background px-5 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>
            <input
              placeholder="Company"
              className="h-14 w-full rounded-xl border border-border bg-background px-5 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            <textarea
              required
              rows={5}
              placeholder="Tell us about your project…"
              className="w-full rounded-xl border border-border bg-background p-5 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-14 items-center gap-2 rounded-full bg-primary px-8 font-semibold text-primary-foreground transition-transform hover:scale-105"
            >
              Submit request →
            </button>
            <p className="text-xs text-muted-foreground">
              For business enquiries only. For jobs, see our careers page.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
