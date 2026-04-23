import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";
import blog4 from "@/assets/blog-4.jpg";
import blog5 from "@/assets/blog-5.jpg";
import blog6 from "@/assets/blog-6.jpg";
import blog7 from "@/assets/blog-7.jpg";
import blog8 from "@/assets/blog-8.jpg";
import blog9 from "@/assets/blog-9.jpg";
import blog10 from "@/assets/blog-10.jpg";

export const Route = createFileRoute("/connect")({
  head: () => ({
    meta: [
      { title: "Blog — Latest Insights from Nova" },
      { name: "description", content: "Latest blogs on digital marketing, AI, branding, and growth from Nova." },
      { property: "og:title", content: "Blog — Latest Insights from Nova" },
      { property: "og:description", content: "Latest blogs on digital marketing, AI, branding, and growth from Nova." },
    ],
  }),
  component: ConnectPage,
});

type Post = {
  img: string;
  date: string;
  title: string;
};

const posts: Post[] = [
  { img: blog1, date: "February 4, 2026", title: "UGC vs Influencer Marketing: What Works Best for Your Brand in 2026" },
  { img: blog2, date: "February 1, 2026", title: "The Future of Performance Marketing — Smarter, Faster, AI-Powered" },
  { img: blog3, date: "January 30, 2026", title: "How to Rank in the Age of Generative AI" },
  { img: blog4, date: "January 28, 2026", title: "Building a Brand Identity: A Step-by-Step Guide from Design to Execution" },
  { img: blog5, date: "January 22, 2026", title: "From SEO to GEO: How Businesses Must Adapt to AI-Powered Search" },
  { img: blog6, date: "January 22, 2026", title: "Instagram, YouTube & LinkedIn Updates Every Business Owner Must Know in 2026" },
  { img: blog7, date: "January 10, 2026", title: "Top Digital Trends Every Marketer Should Know About for Digital Marketing in 2026" },
  { img: blog8, date: "January 4, 2026", title: "How Google Search Has Changed: AI Overviews, Zero-Click & SGE Explained" },
  { img: blog9, date: "January 2, 2026", title: "The Future of Digital Marketing: Key Insights and Predictions" },
  { img: blog10, date: "December 30, 2025", title: "Zero-Click Searches: Why More Than 50% of Searches End Without a Click" },
];

function ConnectPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="border-b border-border pt-40 pb-20">
        <div className="mx-auto flex max-w-[1600px] items-end justify-between px-6 md:px-12">
          <h1 className="text-[18vw] font-extrabold leading-none tracking-tight md:text-[12rem]">
            Blog
          </h1>
          <nav className="hidden items-center gap-3 text-sm text-muted-foreground md:flex">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <span className="text-foreground">Blogs</span>
          </nav>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <div className="grid gap-x-10 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <article key={i} className="group flex flex-col">
                <div className="overflow-hidden rounded-lg bg-muted">
                  <img
                    src={p.img}
                    alt={p.title}
                    width={800}
                    height={800}
                    loading={i < 3 ? "eager" : "lazy"}
                    className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-6 text-sm text-muted-foreground">
                  Blog · {p.date}
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight md:text-[1.6rem]">
                  {p.title}
                </h2>
                <div className="mt-6 border-t border-border pt-5">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-base font-medium transition-colors hover:text-primary"
                  >
                    Read More
                    <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
