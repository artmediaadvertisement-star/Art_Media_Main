import { ManagedImg } from "@/components/media/ManagedMedia";
import Link from "next/link";
import { ArrowUpRight, Eye, Search } from "lucide-react";
import type { BlogPost } from "@/services/publicContent";
import { siteConfig } from "@/data/site";

function safeUrl(value?: string) {
  return value && /^(https?:\/\/|\/(?!\/))/.test(value) ? value : null;
}

function formatDate(dateString?: string | null) {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface BlogSidebarProps {
  posts: BlogPost[];
  currentSlug?: string;
  initialQuery?: string;
}

export function BlogSidebar({
  posts,
  currentSlug,
  initialQuery = "",
}: BlogSidebarProps) {
  const recentPosts = posts
    .filter((p) => p.slug !== currentSlug)
    .slice(0, 5);

  const popularPosts = [...posts]
    .filter((p) => p.slug !== currentSlug)
    .sort((a, b) => (b.views ?? 0) - (a.views ?? 0))
    .slice(0, 5);

  const categoryCounts = new Map<string, number>();
  for (const post of posts) {
    const key = post.category?.trim() || "Insights";
    categoryCounts.set(key, (categoryCounts.get(key) ?? 0) + 1);
  }
  const categories = [...categoryCounts.entries()].sort((a, b) => b[1] - a[1]);

  const socialItems = [
    { label: "LinkedIn", href: siteConfig.socialLinks.linkedin },
    { label: "Instagram", href: siteConfig.socialLinks.instagram },
    { label: "Facebook", href: siteConfig.socialLinks.facebook },
  ].filter((item): item is { label: string; href: string } => Boolean(item.href));

  return (
    <aside className="space-y-8 print:hidden">
      {/* A. Search Widget */}
      <section className="border border-[#E2E8F0] bg-white p-5">
        <h2 className="mb-3 border-b-2 border-[#0A0A0A] pb-2 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#0E4D8A]">
          Search Articles
        </h2>
        <form action="/blog" method="get" className="flex items-stretch">
          <input
            type="search"
            name="q"
            defaultValue={initialQuery}
            placeholder="Search OOH, DOOH, transit..."
            aria-label="Search blog articles"
            className="min-w-0 flex-1 border border-r-0 border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0A0A0A] placeholder:text-[#64748B] focus:border-[#1469b3] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Submit search"
            className="flex shrink-0 cursor-pointer items-center justify-center bg-[#1469b3] px-3.5 text-white transition-colors hover:bg-[#10518C]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </section>

      {/* B. Campaign Callout (replaces generic ad box with Art Media Pvt Ltd action) */}
      <section className="border-t-4 border-[#1469b3] bg-[#081A2E] p-6 text-white">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#38BDF8]">
          Art Media Pvt Ltd Planning Desk
        </p>
        <h2 className="mt-2 font-display text-xl font-extrabold leading-snug text-white">
          Turn insights into high-visibility campaigns.
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-white/75">
          Explore prime hoardings, transit media, indoor spaces, and integrated
          360° solutions across India.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-flex items-center gap-1.5 bg-[#1469b3] px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-white !no-underline transition-colors hover:bg-[#10518C]"
        >
          Plan a campaign
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </section>

      {/* C. Recent Posts */}
      {recentPosts.length > 0 && (
        <section className="border border-[#E2E8F0] bg-white p-5">
          <h2 className="mb-4 border-b-2 border-[#0A0A0A] pb-2 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#0E4D8A]">
            Recent Articles
          </h2>
          <ul className="divide-y divide-[#E2E8F0]">
            {recentPosts.map((post) => {
              const thumb = safeUrl(post.coverImageUrl);
              return (
                <li key={post.id} className="py-3 first:pt-0 last:pb-0">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex items-start gap-3 !no-underline"
                  >
                    {thumb && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <ManagedImg
                        src={thumb}
                        alt={post.coverCaption || post.title}
                        width={84}
                        height={60}
                        loading="lazy"
                        decoding="async"
                        className="h-[60px] w-[84px] shrink-0 object-cover"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 font-display text-[13px] font-bold leading-snug text-[#0E4D8A] transition-colors group-hover:text-[#1469b3]">
                        {post.title}
                      </h3>
                      <p className="mt-1 text-[11px] font-medium text-[#64748B]">
                        {formatDate(post.publishedAt || post.createdAt)}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* D. Popular Posts */}
      {popularPosts.length > 0 && (
        <section className="border border-[#E2E8F0] bg-white p-5">
          <h2 className="mb-4 border-b-2 border-[#0A0A0A] pb-2 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#0E4D8A]">
            Most Read
          </h2>
          <ol className="divide-y divide-[#E2E8F0]">
            {popularPosts.map((post, idx) => (
              <li key={post.id} className="py-3 first:pt-0 last:pb-0">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex items-start gap-3 !no-underline"
                >
                  <span className="font-display text-lg font-extrabold leading-none text-[#1469b3]/45">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 font-display text-[13px] font-bold leading-snug text-[#0E4D8A] transition-colors group-hover:text-[#1469b3]">
                      {post.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-2 text-[11px] text-[#64748B]">
                      <span>{post.category}</span>
                      {post.views > 0 && (
                        <>
                          <span aria-hidden="true">|</span>
                          <span className="inline-flex items-center gap-1">
                            <Eye className="h-3 w-3" aria-hidden="true" />
                            {post.views.toLocaleString("en-IN")}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* E. Categories Widget */}
      {categories.length > 0 && (
        <section className="border border-[#E2E8F0] bg-white p-5">
          <h2 className="mb-3 border-b-2 border-[#0A0A0A] pb-2 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#0E4D8A]">
            Categories
          </h2>
          <ul className="divide-y divide-[#F1F5F9]">
            {categories.map(([name, count]) => (
              <li key={name}>
                <Link
                  href={`/blog?category=${encodeURIComponent(name)}`}
                  className="flex items-center justify-between py-2 text-sm font-medium text-[#1E293B] !no-underline transition-colors hover:text-[#1469b3]"
                >
                  <span>{name}</span>
                  <span className="bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-bold text-[#475569]">
                    {count}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* F. Social Follow Widget */}
      {socialItems.length > 0 && (
        <section className="border border-[#E2E8F0] bg-white p-5">
          <h2 className="mb-3 border-b-2 border-[#0A0A0A] pb-2 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#0E4D8A]">
            Follow Art Media Pvt Ltd
          </h2>
          <div className="grid grid-cols-1 gap-2">
            {socialItems.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-bold uppercase tracking-[0.1em] text-[#0A0A0A] !no-underline transition-colors hover:border-[#1469b3] hover:text-[#1469b3]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      )}
    </aside>
  );
}
