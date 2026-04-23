import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Nova Creative Digital Agency" },
      { name: "description", content: "Get in touch with Nova. Let's build your brand's growth story together." },
      { property: "og:title", content: "Contact — Nova Creative Digital Agency" },
      { property: "og:description", content: "Get in touch with Nova. Let's build your brand's growth story together." },
    ],
  }),
  component: ContactPage,
});

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(30).optional(),
  subject: z.string().trim().max(150).optional(),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

function FloatingInput({
  label,
  type = "text",
  value,
  onChange,
  required,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        className="peer block w-full border-0 border-b border-border bg-transparent px-0 pt-7 pb-2 text-base text-foreground focus:border-primary focus:outline-none focus:ring-0"
      />
      <label className="pointer-events-none absolute left-0 top-2 text-sm text-muted-foreground transition-all peer-placeholder-shown:top-7 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm peer-focus:text-primary">
        {label}
      </label>
    </div>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }
    toast.success("Thanks! We'll be in touch within 24 hours.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="pt-40 pb-16">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-[1.4fr_1fr] md:px-12">
          <h1 className="text-[12vw] font-extrabold leading-[0.95] tracking-tight md:text-[7rem]">
            Our Expertise,<br />Your Growth
          </h1>
          <p className="self-end max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            Any brand without a digital connect feels incomplete. Nowadays,
            digital marketing has become an indispensable part of everyone's
            life, as media plays an important role that makes the brand elegant
            with its presence.
          </p>
        </div>
      </section>

      {/* Info + Form */}
      <section className="pb-32">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 md:grid-cols-2 md:px-12">
          {/* Left info */}
          <div>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Your Beginning towards<br />Growth
            </h2>
            <div className="mt-12 space-y-5">
              <a href="tel:+918904909955" className="block text-xl underline underline-offset-4 hover:text-primary">
                +91-8904909955
              </a>
              <a href="mailto:business@nova.agency" className="block text-xl underline underline-offset-4 hover:text-primary">
                business@nova.agency
              </a>
              <p className="max-w-md pt-4 text-base text-muted-foreground">
                826/17, 2nd floor, 41st Cross Rd, near Jain College, Putlanpalya,
                Jayanagara 9th Block, Jayanagar, Bengaluru, Karnataka - 560069
              </p>
            </div>
          </div>

          {/* Right form */}
          <form onSubmit={onSubmit} className="space-y-2">
            <div className="grid gap-x-10 gap-y-2 md:grid-cols-2">
              <FloatingInput label="Name" value={form.name} onChange={set("name")} required />
              <FloatingInput label="Email" type="email" value={form.email} onChange={set("email")} required />
              <FloatingInput label="Phone" value={form.phone} onChange={set("phone")} />
              <FloatingInput label="Subject" value={form.subject} onChange={set("subject")} />
            </div>

            <div className="relative pt-6">
              <textarea
                value={form.message}
                required
                onChange={(e) => set("message")(e.target.value)}
                placeholder=" "
                rows={3}
                className="peer block w-full resize-y border-0 border-b border-border bg-transparent px-0 pt-7 pb-2 text-base focus:border-primary focus:outline-none focus:ring-0"
              />
              <label className="pointer-events-none absolute left-0 top-8 text-sm text-muted-foreground transition-all peer-placeholder-shown:top-14 peer-placeholder-shown:text-base peer-focus:top-8 peer-focus:text-sm peer-focus:text-primary">
                Messages
              </label>
            </div>

            <p className="pt-8 text-base text-muted-foreground">
              For Business Enquiries Only (For jobs, Please visit{" "}
              <a href="#" className="text-primary underline underline-offset-4">Careers page</a>)
            </p>

            <div className="pt-6">
              <button
                type="submit"
                className="group inline-flex h-16 items-center justify-center rounded-full border border-foreground px-12 text-sm font-semibold uppercase tracking-[0.25em] transition-colors hover:bg-foreground hover:text-background"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
