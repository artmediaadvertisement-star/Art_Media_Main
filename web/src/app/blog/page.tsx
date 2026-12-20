import Link from "next/link";
import { PageFrame } from "@/components/layout/PageFrame";
import { publicData, type BlogPost } from "@/services/publicContent";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Blog & insights",
  description: "Explore practical insights on outdoor advertising, digital media and campaign planning from Art Media.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const data = await publicData<{ blogs: BlogPost[] }>("/api/blogs");
  const posts = [...(data?.blogs ?? [])].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));

  return (
    <PageFrame
      title="Blog & Insights"
      intro="Ideas, industry perspectives and practical strategies for creating more impactful outdoor advertising campaigns."
      heroImageSrc="/media/outdoor-banner.webp"
      heroTheme="light"
    >
      {posts.length ? (
        <div className="content-grid">
          {posts.map((post) => {
            const cover = /^(https?:\/\/|\/(?!\/))/.test(post.coverImageUrl) ? post.coverImageUrl : null;
            return (
              <Link className="content-card min-w-0" href={"/blog/" + post.slug} key={post.id}>
                {cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={cover} alt={post.coverCaption || post.title} width={640} height={400} loading="lazy" decoding="async" />
                )}
                <small>{post.category}{post.isFeatured ? " · Featured" : ""} · {post.readingTimeMin || 1} min read</small>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="mt-auto pt-2 font-semibold text-[#1469b3]">Read article <span aria-hidden="true">↗</span></span>
              </Link>
            );
          })}
        </div>
      ) : (
        <p>{data ? "There are no published articles yet." : "Articles are temporarily unavailable. Please try again shortly."}</p>
      )}
    </PageFrame>
  );
}
