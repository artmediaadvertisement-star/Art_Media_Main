"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Clock, Eye, Search, X } from "lucide-react";
import type { BlogPost } from "@/services/publicContent";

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

interface BlogIndexClientProps {
  posts: BlogPost[];
  initialQuery?: string;
  initialCategory?: string;
}

export function BlogIndexClient({
  posts,
  initialQuery = "",
  initialCategory = "All",
}: BlogIndexClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory || "All");

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const p of posts) {
      if (p.category) set.add(p.category);
    }
    return ["All", ...Array.from(set)];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch =
        activeCategory === "All" || !categories.includes(activeCategory) || post.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const hay = `${post.title} ${post.excerpt} ${post.category} ${(post.tags ?? []).join(" ")} ${post.authorName}`.toLowerCase();
      return hay.includes(q);
    });
  }, [posts, query, activeCategory, categories]);

  const leadPost = filtered[0] ?? null;
  const gridPosts = leadPost ? filtered.slice(1) : [];

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 border-b border-[#E2E8F0] pb-5">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={active}
                className={`cursor-pointer border px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                  active
                    ? "border-[#1469b3] bg-[#1469b3] text-white"
                    : "border-[#CBD5E1] bg-white text-[#1E293B] hover:border-[#1469b3] hover:text-[#1469b3]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full max-w-sm">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter articles by keyword or tag..."
              aria-label="Filter articles"
              className="w-full border border-[#CBD5E1] bg-[#F8FAFC] py-2 pl-9 pr-8 text-sm text-[#0A0A0A] placeholder:text-[#64748B] focus:border-[#1469b3] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#64748B] hover:text-[#0A0A0A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#64748B]">
            Showing {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          </p>
        </div>
      </div>

      {/* Empty State */}
      {!leadPost && (
        <div className="border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-12 text-center">
          <p className="font-display text-lg font-bold text-[#0A0A0A]">
            No matching articles found.
          </p>
          <p className="mt-1 text-sm text-[#4B5563]">
            Try clearing your search or choosing another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
            }}
            className="mt-4 cursor-pointer bg-[#1469b3] px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#10518C]"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Lead Featured Article */}
      {leadPost && (
        <article className="group border-b border-[#E2E8F0] pb-8">
          <Link
            href={`/blog/${leadPost.slug}`}
            className="block !no-underline"
          >
            {safeUrl(leadPost.coverImageUrl) && (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#E2E8F0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={safeUrl(leadPost.coverImageUrl)!}
                  alt={leadPost.coverCaption || leadPost.title}
                  width={960}
                  height={540}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="bg-[#1469b3] px-2.5 py-0.5 font-bold uppercase tracking-[0.1em] text-white">
                {leadPost.category}
              </span>
              {leadPost.isFeatured && (
                <span className="border border-[#0A0A0A] px-2 py-0.5 font-bold uppercase tracking-[0.1em] text-[#0A0A0A]">
                  Featured
                </span>
              )}
              <span className="text-[#64748B]">
                {formatDate(leadPost.publishedAt || leadPost.createdAt)}
              </span>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                •
              </span>
              <span className="inline-flex items-center gap-1 text-[#64748B]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {leadPost.readingTimeMin || 1} min read
              </span>
              {leadPost.views > 0 && (
                <>
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    •
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#64748B]">
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    {leadPost.views.toLocaleString("en-IN")} views
                  </span>
                </>
              )}
            </div>

            <h2 className="mt-3 font-display text-2xl font-extrabold leading-[1.16] tracking-[-0.02em] text-[#0A0A0A] transition-colors group-hover:text-[#1469b3] sm:text-3xl lg:text-[2.15rem]">
              {leadPost.title}
            </h2>

            <p className="mt-2.5 max-w-[68ch] text-sm leading-relaxed text-[#334155] sm:text-base">
              {leadPost.excerpt}
            </p>

            <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#1469b3]">
              <span className="text-[#475569]">By {leadPost.authorName}</span>
              <span className="inline-flex items-center gap-1 uppercase tracking-[0.08em]">
                Read full story
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </article>
      )}

      {/* Editorial Article Grid */}
      {gridPosts.length > 0 && (
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
          {gridPosts.map((post) => {
            const cover = safeUrl(post.coverImageUrl);
            return (
              <article
                key={post.id}
                className="group flex flex-col border-b border-[#E2E8F0] pb-6"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex h-full flex-col !no-underline"
                >
                  {cover && (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#E2E8F0]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cover}
                        alt={post.coverCaption || post.title}
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-bold uppercase tracking-[0.1em] text-[#1469b3]">
                      {post.category}
                    </span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      •
                    </span>
                    <span className="text-[#64748B]">
                      {formatDate(post.publishedAt || post.createdAt)}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-extrabold leading-snug tracking-[-0.01em] text-[#0A0A0A] transition-colors group-hover:text-[#1469b3]">
                    {post.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#475569]">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-3 text-xs font-medium text-[#64748B]">
                    <span>{post.readingTimeMin || 1} min read</span>
                    <span className="font-bold uppercase tracking-[0.06em] text-[#1469b3]">
                      Read ↗
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
