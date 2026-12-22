import Link from "next/link";
import { publicData, type BlogPost } from "@/services/publicContent";
import { BlogTicker } from "@/components/blog/BlogTicker";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { BackToTop } from "@/components/blog/BackToTop";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Blog & Insights | Art Media Journal",
  description:
    "Editorial insights, campaign strategy, and industry perspectives on Outdoor (OOH), DOOH, Transit Media, Indoor Advertising, and Events from Art Media Ads.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const data = await publicData<{ blogs: BlogPost[] }>("/api/blogs", {
    revalidate: 60,
  });

  const posts = [...(data?.blogs ?? [])].sort((a, b) => {
    const featDiff = Number(b.isFeatured) - Number(a.isFeatured);
    if (featDiff !== 0) return featDiff;
    const dateA = new Date(a.publishedAt || a.createdAt).getTime();
    const dateB = new Date(b.publishedAt || b.createdAt).getTime();
    return dateB - dateA;
  });

  const todayLabel = new Date().toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="min-h-screen bg-white pt-[74px] text-[#0A0A0A]">
      {/* Editorial Publication Masthead */}
      <header className="border-b-2 border-[#0A0A0A] bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]"
          >
            <Link href="/" className="!text-[#475569] !no-underline hover:!text-[#1469b3]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0A0A0A]">Blog &amp; Insights</span>
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1469b3]">
                Art Media Editorial
              </p>
              <h1 className="mt-1 font-display text-3xl font-extrabold leading-none tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl lg:text-5xl">
                Blog &amp; Insights
              </h1>
              <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-[#475569] sm:text-base">
                Industry perspectives, OOH planning guides, and campaign
                breakdowns across India&apos;s outdoor, digital, transit, and
                experiential media landscape.
              </p>
            </div>
            <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.1em] text-[#64748B]">
              {todayLabel}
            </p>
          </div>
        </div>
      </header>

      {/* Latest Insights Scrolling Ticker */}
      <BlogTicker
        items={posts.slice(0, 6).map((p) => ({
          slug: p.slug,
          title: p.title,
          category: p.category,
        }))}
      />

      {/* Two-Column Publication Body (~70% Main / ~30% Sidebar) */}
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-8">
              <BlogIndexClient key={JSON.stringify([params.q ?? "", params.category ?? "All"])}
                posts={posts}
                initialQuery={params.q ?? ""}
                initialCategory={params.category ?? "All"}
              />
            </div>

            <div className="min-w-0 lg:col-span-4">
              <BlogSidebar posts={posts} initialQuery={params.q ?? ""} />
            </div>
          </div>
        ) : (
          <div className="border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-16 text-center">
            <h2 className="font-display text-xl font-bold text-[#0A0A0A]">
              {data
                ? "There are no published articles yet."
                : "Articles are temporarily unavailable."}
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Please check back shortly for fresh insights from the Art Media
              planning team.
            </p>
          </div>
        )}
      </div>

      <BackToTop />
    </main>
  );
}
