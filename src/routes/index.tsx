import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { BrandMarquee } from "@/components/BrandMarquee";
import { Solution } from "@/components/Solution";
import { Core } from "@/components/Core";
import { Work } from "@/components/Work";
import { Testimonials } from "@/components/Testimonials";
import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nova — Creative Digital Agency" },
      {
        name: "description",
        content:
          "Nova is a creative digital agency building bold brands and full-funnel marketing campaigns that drive real growth.",
      },
      { property: "og:title", content: "Nova — Creative Digital Agency" },
      {
        property: "og:description",
        content: "Bold brands. Full-funnel marketing. Real growth.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <BrandMarquee />
        <Solution />
        <Core />
        <Work />
        <Testimonials />
        <CtaBanner />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
