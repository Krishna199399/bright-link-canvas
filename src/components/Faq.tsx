import { useState } from "react";

const faqs = [
  {
    q: "Do I really need digital marketing services?",
    a: "Yes. Digital marketing is where your customers spend their time — searching on Google, discovering brands on Instagram, reading reviews. A strategic digital presence ensures you're found, considered, and chosen.",
  },
  {
    q: "How do I know which platforms are right for my business?",
    a: "It depends on where your audience lives. Fashion brands thrive on Instagram and Pinterest; B2B software finds leads on LinkedIn. We start with deep research into your industry and competitors to identify the highest-ROI channels for you.",
  },
  {
    q: "Is an agency necessary if my business already gets referrals?",
    a: "Referrals are your strongest asset — proof you do great work. But an agency doesn't replace referrals, it scales them. We systematically reach new audiences and create a predictable lead pipeline alongside your organic growth.",
  },
  {
    q: "What ROI should I expect from a strategic agency partnership?",
    a: "Expect measurable lift across awareness, engagement, and conversions within 90 days, with compounding returns over 6–12 months. We benchmark every campaign and report transparently — no vanity metrics.",
  },
  {
    q: "How quickly can we get started?",
    a: "Discovery kicks off within a week of signing. Strategy is delivered in 2 weeks, with the first campaigns going live within 30 days.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-background py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">— FAQs</p>
          <h2 className="mt-4 text-display tracking-[0.15em]">F A Q's</h2>
        </div>

        <div className="mx-auto max-w-4xl divide-y divide-border border-y border-border">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-primary"
                >
                  <span className="text-lg font-semibold md:text-xl">{f.q}</span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-xl transition-all ${
                      isOpen ? "rotate-45 border-primary bg-primary text-primary-foreground" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-8 pr-16 text-muted-foreground">{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
