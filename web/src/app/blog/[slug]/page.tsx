import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, Eye, RefreshCw } from "lucide-react";
import { ArticleBody } from "@/components/home/ArticleBody";
import { ArticleShare } from "@/components/blog/ArticleShare";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { BackToTop } from "@/components/blog/BackToTop";
import { publicData, type BlogPost } from "@/services/publicContent";

export const dynamic = "force-dynamic";

function safeUrl(value?: string) {
  return value && /^(https?:\/\/|\/(?!\/))/.test(value) ? value : null;
}

function formatDate(dateString?: string | null) {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function authorInitials(name: string) {
  return (name || "AM")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

const getArticle = cache(async (slug: string) => {
  const res = await publicData<{ blog: BlogPost }>(
    "/api/blogs/" + encodeURIComponent(slug),
    { revalidate: 60 }
  );
  if (!res?.blog) notFound();
  return res.blog;
});

const getAllArticles = cache(async () => {
  const res = await publicData<{ blogs: BlogPost[] }>("/api/blogs", {
    revalidate: 60,
  });
  return res?.blogs ?? [];
});

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const post = await getArticle((await params).slug);
  const canonicalUrl = `https://artmediaadvt.com/blog/${post.slug}`;
  const cover = safeUrl(post.coverImageUrl);
  const ogImages = cover ? [{ url: cover, alt: post.coverCaption || post.title }] : undefined;

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      publishedTime: post.publishedAt || post.createdAt,
      modifiedTime: post.updatedAt || post.publishedAt || post.createdAt,
      authors: post.authorName ? [post.authorName] : undefined,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      images: cover ? [cover] : undefined,
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getArticle(slug),
    getAllArticles(),
  ]);

  const cover = safeUrl(post.coverImageUrl);
  const publishedDate = formatDate(post.publishedAt || post.createdAt);
  const updatedDate = formatDate(post.updatedAt);
  const showUpdated =
    updatedDate && publishedDate && updatedDate !== publishedDate;

  // Related articles: prefer same category first, then newest
  const otherPosts = allPosts.filter((p) => p.slug !== post.slug);
  const sameCategory = otherPosts.filter((p) => p.category === post.category);
  const fallback = otherPosts.filter((p) => p.category !== post.category);
  const related = [...sameCategory, ...fallback].slice(0, 3);

  const canonicalUrl = `https://artmediaadvt.com/blog/${post.slug}`;
  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: cover ? [cover] : undefined,
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt || post.publishedAt || post.createdAt,
    author: {
      "@type": "Person",
      name: post.authorName || "Art Media Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "Art Media Ads (P) Limited",
      url: "https://artmediaadvt.com",
    },
    mainEntityOfPage: canonicalUrl,
  };

  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://artmediaadvt.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://artmediaadvt.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.category,
        item: `https://artmediaadvt.com/blog?category=${encodeURIComponent(post.category)}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white pt-[74px] text-[#0A0A0A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] print:hidden">
        <div className="mx-auto max-w-[1280px] px-4 py-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]"
          >
            <Link
              href="/"
              className="!text-[#475569] !no-underline hover:!text-[#1469b3]"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/blog"
              className="!text-[#475569] !no-underline hover:!text-[#1469b3]"
            >
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/blog?category=${encodeURIComponent(post.category)}`}
              className="!text-[#475569] !no-underline hover:!text-[#1469b3]"
            >
              {post.category}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate font-semibold text-[#0A0A0A]">
              {post.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Two-Column Article Layout (~70% Article / ~30% Sidebar) */}
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Article Column */}
          <article className="min-w-0 lg:col-span-8">
            {/* Article Header */}
            <header className="border-b border-[#E2E8F0] pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/blog?category=${encodeURIComponent(post.category)}`}
                  className="bg-[#1469b3] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white !no-underline transition-colors hover:bg-[#10518C]"
                >
                  {post.category}
                </Link>
                {post.isFeatured && (
                  <span className="border border-[#0A0A0A] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0A0A0A]">
                    Featured
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0A0A0A] sm:text-4xl lg:text-[2.65rem]">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="mt-3 text-base leading-relaxed text-[#475569] sm:text-lg">
                  {post.excerpt}
                </p>
              )}

              {/* Author + Date + Reading Time + Views + Quick Share */}
              <div className="mt-5 flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#081A2E] font-display text-xs font-bold text-white"
                  >
                    {authorInitials(post.authorName)}
                  </span>
                  <div className="text-xs leading-tight">
                    <p className="font-bold text-[#0A0A0A]">
                      {post.authorName || "Art Media Editorial"}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[#64748B]">
                      {publishedDate && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {publishedDate}
                        </span>
                      )}
                      {showUpdated && (
                        <span className="inline-flex items-center gap-1">
                          <RefreshCw className="h-3 w-3" aria-hidden="true" />
                          Updated {updatedDate}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.readingTimeMin || 1} min read
                      </span>
                      {post.views > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          {post.views.toLocaleString("en-IN")} views
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <ArticleShare
                  title={post.title}
                  slug={post.slug}
                  tags={[]}
                  compact
                />
              </div>
            </header>

            {/* Featured 16:9 Cover Image */}
            {cover && (
              <figure className="my-6">
                <div className="aspect-[16/9] w-full overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cover}
                    alt={post.coverCaption || post.title}
                    width={960}
                    height={540}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                {post.coverCaption && (
                  <figcaption className="border-x border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs text-[#64748B]">
                    {post.coverCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Main Article Body */}
            <div className="py-2">
              <ArticleBody post={post} hideCover />
            </div>

            {/* Bottom Share & Tags */}
            <div className="mt-8">
              <ArticleShare
                title={post.title}
                slug={post.slug}
                tags={post.tags ?? []}
              />
            </div>

            {/* Related Articles */}
            {related.length > 0 && (
              <section className="mt-10 print:hidden">
                <div className="mb-5 flex items-center justify-between border-b-2 border-[#0A0A0A] pb-2">
                  <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.16em] text-[#0A0A0A]">
                    Related Articles
                  </h2>
                  <Link
                    href="/blog"
                    className="text-xs font-bold uppercase tracking-[0.08em] text-[#1469b3] !no-underline hover:underline"
                  >
                    View all ↗
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {related.map((item) => {
                    const thumb = safeUrl(item.coverImageUrl);
                    return (
                      <article key={item.id} className="group flex flex-col">
                        <Link
                          href={`/blog/${item.slug}`}
                          className="flex h-full flex-col !no-underline"
                        >
                          {thumb && (
                            <div className="aspect-[16/10] w-full overflow-hidden bg-[#E2E8F0]">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={thumb}
                                alt={item.coverCaption || item.title}
                                width={400}
                                height={250}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            </div>
                          )}
                          <span className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#1469b3]">
                            {item.category}
                          </span>
                          <h3 className="mt-1 line-clamp-2 font-display text-[15px] font-extrabold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#1469b3]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                            {item.excerpt}
                          </p>
                          <p className="mt-auto pt-2 text-[11px] font-medium text-[#94A3B8]">
                            {formatDate(item.publishedAt || item.createdAt)}
                          </p>
                        </Link>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}
          </article>

          {/* Editorial Sidebar */}
          <div className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <BlogSidebar posts={allPosts} currentSlug={post.slug} />
            </div>
          </div>
        </div>
      </div>

      <BackToTop />
    </main>
  );
}
