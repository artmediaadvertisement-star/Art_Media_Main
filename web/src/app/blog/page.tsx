import { ManagedImg } from "@/components/media/ManagedMedia";
import { publicData, type BlogPost } from "@/services/publicContent";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { BackToTop } from "@/components/blog/BackToTop";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Blog & Insights | Art Media Pvt Ltd Journal",
  description:
    "Editorial insights, campaign strategy, and industry perspectives on Outdoor (OOH), DOOH, Transit Media, Indoor Advertising, and Events from Art Media Pvt Ltd",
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
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="min-h-screen bg-white text-[#0A0A0A]">
      {/* Full-Bleed Editorial Hero Banner */}
      <header className="relative flex min-h-[340px] w-full items-end overflow-hidden bg-[#081A2E] pt-28 pb-12 sm:min-h-[420px] sm:pb-14 lg:min-h-[460px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <ManagedImg
          src="/media/blog-hero.webp"
          alt="Art Media Pvt Ltd editorial desk and media planning journal"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#081A2E]/90 via-[#081A2E]/55 to-[#1469b3]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#081A2E]/85 to-transparent"
        />

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#BAE6FD]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-10 rounded-full bg-[#38BDF8]"
                />
                <span>Art Media Pvt Ltd Editorial</span>
              </div>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
                Blog &amp;{" "}
                <span className="font-serif-accent font-normal italic text-[#BAE6FD]">
                  Insights
                </span>
              </h1>
              <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
                Industry perspectives, OOH planning guides, and campaign
                breakdowns across India&apos;s outdoor, digital, transit, and
                experiential media landscape
              </p>
            </div>
            <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
              {todayLabel}
            </p>
          </div>
        </div>
      </header>

      {/* Two-Column Publication Body */}
      <div className="w-full px-5 py-10 sm:px-8 lg:px-12 lg:py-14 xl:px-16">
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-8">
              <BlogIndexClient
                key={JSON.stringify([params.q ?? "", params.category ?? "All"])}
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
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-16 text-center">
            <h2 className="font-display text-xl font-bold text-[#0E4D8A]">
              {data
                ? "There are no published articles yet"
                : "Articles are temporarily unavailable"}
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Please check back shortly for fresh insights from the Art Media Pvt Ltd
              planning team
            </p>
          </div>
        )}
      </div>

      <BackToTop />
    </main>
  );
}
