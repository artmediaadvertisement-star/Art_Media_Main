import { ManagedImg } from "@/components/media/ManagedMedia";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/services/publicContent";

function safeUrl(value: string) {
  return /^(https?:\/\/|\/(?!\/))/.test(value) ? value : undefined;
}

function sanitizeRichHtml(input: string): string {
  const allowedTags = new Set([
    "p",
    "br",
    "strong",
    "b",
    "em",
    "i",
    "u",
    "ul",
    "ol",
    "li",
    "a",
  ]);
  return input
    .replace(/<(script|style|iframe|object|embed)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, (match, rawTag: string, attrs: string) => {
      const tag = rawTag.toLowerCase();
      if (!allowedTags.has(tag)) return "";
      if (match.startsWith("</")) return `</${tag}>`;
      if (tag === "br") return "<br />";
      if (tag === "a") {
        const hrefMatch = attrs.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const rawHref = (hrefMatch?.[1] ?? hrefMatch?.[2] ?? hrefMatch?.[3] ?? "").trim();
        const href = safeUrl(rawHref);
        if (!href) return "<a>";
        const external = /^https?:\/\//i.test(href);
        const escaped = href.replace(/"/g, "&quot;");
        return external
          ? `<a href="${escaped}" target="_blank" rel="noopener noreferrer">`
          : `<a href="${escaped}">`;
      }
      return `<${tag}>`;
    });
}

export function ArticleBody({
  post,
  hideCover = false,
}: {
  post: BlogPost;
  hideCover?: boolean;
}) {
  const coverUrl = post.coverImageUrl ? safeUrl(post.coverImageUrl) : undefined;

  return (
    <div className="space-y-6 text-[16px] leading-[1.78] text-[#1E293B] sm:text-[17px]">
      {!hideCover && coverUrl && (
        <figure className="overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <ManagedImg
            src={coverUrl}
            alt={post.coverCaption || post.title}
            className="aspect-[16/9] w-full object-cover"
          />
          {post.coverCaption && (
            <figcaption className="border-t border-[#E2E8F0] px-4 py-2 text-xs text-[#64748B]">
              {post.coverCaption}
            </figcaption>
          )}
        </figure>
      )}

      {post.blocks.map((b, i) => {
        switch (b.type) {
          case "heading":
            return b.level === 3 ? (
              <h3
                key={b.id || i}
                className="pt-3 font-display text-xl font-bold leading-snug tracking-tight text-[#0E4D8A] sm:text-2xl"
              >
                {b.text}
              </h3>
            ) : (
              <h2
                key={b.id || i}
                className="border-b border-[#E2E8F0] pb-2 pt-5 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0E4D8A] sm:text-[1.7rem]"
              >
                {b.text}
              </h2>
            );

          case "paragraph": {
            const safeHtml = sanitizeRichHtml(b.html || "").trim();
            if (!safeHtml) return null;
            return (
              <div
                key={b.id || i}
                className="space-y-3 text-[#1E293B] [&_a]:font-medium [&_a]:text-[#1469b3] [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-[#10518C] [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"
                dangerouslySetInnerHTML={{ __html: safeHtml }}
              />
            );
          }

          case "quote":
            return (
              <blockquote
                key={b.id || i}
                className={`my-6 border-l-4 px-6 py-5 ${
                  b.theme === "dark"
                    ? "border-[#38BDF8] bg-[#081A2E] text-white"
                    : "border-[#1469b3] bg-[#F8FAFC] text-[#0A0A0A]"
                }`}
              >
                <p className="font-display text-lg font-semibold italic leading-relaxed sm:text-xl">
                  &ldquo;{b.text}&rdquo;
                </p>
                {b.attribution && (
                  <footer
                    className={`mt-2 text-xs font-bold uppercase tracking-[0.12em] ${
                      b.theme === "dark" ? "text-[#93C5FD]" : "text-[#1469b3]"
                    }`}
                  >
                    — {b.attribution}
                  </footer>
                )}
              </blockquote>
            );

          case "image": {
            const url = safeUrl(b.url);
            if (!url) return null;
            return (
              <figure key={b.id || i} className="my-6">
                <div className="overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <ManagedImg
                    src={url}
                    alt={b.alt || post.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full object-cover"
                  />
                </div>
                {b.caption && (
                  <figcaption className="mt-2 text-xs italic text-[#64748B]">
                    {b.caption}
                  </figcaption>
                )}
              </figure>
            );
          }

          case "gallery": {
            const images = b.images.filter((im) => safeUrl(im.url));
            if (!images.length) return null;
            return (
              <div
                key={b.id || i}
                className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {images.map((im, n) => (
                  <figure key={n} className="overflow-hidden border border-[#E2E8F0]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <ManagedImg
                      src={im.url}
                      alt={im.alt || post.title}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    {im.caption && (
                      <figcaption className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs text-[#64748B]">
                        {im.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            );
          }

          case "callout":
            return (
              <aside
                key={b.id || i}
                className="my-6 flex flex-col gap-1 border border-[#DCE6EF] border-l-4 border-l-[#1469b3] bg-[#F8FAFC] p-5 sm:flex-row sm:items-center sm:gap-5"
              >
                {b.metric && (
                  <span className="shrink-0 font-display text-3xl font-extrabold text-[#1469b3] sm:text-4xl">
                    {b.metric}
                  </span>
                )}
                <div>
                  <h4 className="font-display text-base font-bold text-[#0E4D8A]">
                    {b.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    {b.description}
                  </p>
                </div>
              </aside>
            );

          case "cta": {
            const href = safeUrl(b.buttonHref);
            return (
              <section
                key={b.id || i}
                className="my-8 border-t-4 border-[#1469b3] bg-[#081A2E] p-6 text-white sm:p-8"
              >
                <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                  {b.heading}
                </h3>
                {b.subtext && (
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-white/80">
                    {b.subtext}
                  </p>
                )}
                {href && (
                  <a
                    href={href}
                    className="mt-4 inline-flex items-center gap-1.5 bg-[#1469b3] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-white !no-underline transition-colors hover:bg-[#10518C]"
                  >
                    {b.buttonLabel || "Learn more"}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </section>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}
