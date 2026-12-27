import { ManagedImg } from "@/components/media/ManagedMedia";
import { managedGalleries, managedEvent } from "@/services/galleryContent";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";

const YouTubeIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";
import {
  EventsPhotoGrid,
  type EventPhotoItem,
} from "@/components/events/EventsPhotoGrid";
import { YouTubeEmbedCard } from "@/components/events/YouTubeEmbedCard";
import { services } from "@/data/catalogue";
import { publicData, type BlogPost } from "@/services/publicContent";

export const dynamic = "force-dynamic";

const eventsItem = services.find(
  (entry) => entry.slug === "events-entertainment",
)!;

const API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "https://api-staging-a0654c4b.up.railway.app"
).replace(/\/$/, "");

interface GalleryApiItem {
  id: string;
  title: string;
  imageAlt?: string;
  summary?: string;
  category?: string;
  industry?: string;
  imagePath: string;
  removing?: boolean;
}

const YOUTUBE_CHANNEL_URL =
  "https://youtube.com/@artmediaentertainmentofficial?si=u537rQ1Ql0p36B6B";

const youtubeVideos = [
  {
    id: "XWguEqkpayI",
    title: "The Man Behind Indian Charlie Chaplin | Rajesh Puri on Cinema, Life & Legacy",
    series: "Art Media Entertainment",
  },
  {
    id: "oO6alw0-YmQ",
    title: "Anup Jalota on Bigg Boss | Full Podcast Video | The Simran Ahuja Show",
    series: "The Simran Ahuja Show",
  },
  {
    id: "kSAu_PKblqs",
    title: "Sameer Anjaan | From Janmabhoomi to Karma Bhoomi | The Simran Ahuja Show",
    series: "The Simran Ahuja Show",
  },
  {
    id: "bpRVN7_PyoI",
    title: "Padma Shri Dr Mukesh Batra | Toxicity, Health & Life | The Simran Ahuja Show",
    series: "The Simran Ahuja Show",
  },
  {
    id: "P9DlKSz1cpA",
    title: "Bollywood Unfiltered! Actor Ketan Karande | SRK, Salman | The Simran Ahuja Show",
    series: "The Simran Ahuja Show",
  },
  {
    id: "cRzFrrkAszI",
    title: "Vastu Special | Podcast | The Simran Ahuja Show",
    series: "The Simran Ahuja Show",
  },
];

function sanitizeEventTitle(item: GalleryApiItem) {
  if (/india\s*2030/i.test(item.title) || /india-2030/i.test(item.id)) {
    return {
      title: "Leadership Summit & Brand Showcase",
      alt: "Leadership summit outdoor media branding campaign beside multilane traffic",
      caption: "Event Branding - Leadership Summit & Outdoor Media Showcase",
    };
  }
  return {
    title: item.title,
    alt: item.imageAlt || item.title,
    caption: item.summary || item.title,
  };
}

function buildApiImageUrl(imagePath: string) {
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  return `${API_BASE}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
}

export const metadata = {
  title: eventsItem.title,
  description: eventsItem.intro,
  alternates: { canonical: "/services/events-entertainment" },
};

export default async function EventsEntertainmentPage() {
  const blogsRes = await publicData<{ blogs: BlogPost[] }>("/api/blogs", {
    revalidate: 60,
  }).catch(() => null);

  const sections = await managedGalleries("events-entertainment");
  const allEventPhotos: EventPhotoItem[] = Array.from(
    { length: 19 },
    (_, i) => {
      const num = String(i + 1).padStart(2, "0");
      return {
        id: `event-local-${num}`,
        src: `/media/events-gallery/event-${num}.webp`,
        alt: `Art Media live event and brand showcase moment ${i + 1}`,
        caption: "Live Event & Brand Showcase",
      };
    },
  );

  const latestBlogs = (blogsRes?.blogs ?? []).slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-[#081A2E]">
      {/* Split Hero Header */}
      <header className="relative w-full overflow-hidden bg-gradient-to-br from-[#081A2E] via-[#0F365E] to-[#1469b3] pt-24 pb-12 text-white sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
        />
        <div className="relative z-10 grid w-full items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 xl:px-16">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(2.2rem,4.8vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white">
              Events &amp;{" "}
              <span className="font-serif-accent block font-normal italic text-[#BAE6FD]">
                Entertainment
              </span>
            </h1>

            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
              {eventsItem.intro} - connecting brands with live audiences,
              cultural moments, original video storytelling, and celebrity
              conversations
            </p>

            <div className="mt-7 flex flex-nowrap items-center gap-2 sm:flex-wrap sm:gap-3.5">
              <a
                href="#events"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-[#081A2E] shadow-md transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#EEF5FC] !no-underline sm:gap-2 sm:px-6 sm:py-3 sm:text-sm sm:tracking-wider"
              >
                Explore Events
                <ArrowRight className="h-3.5 w-3.5 text-[#1469b3] sm:h-4 sm:w-4" aria-hidden="true" />
              </a>
              <a
                href="#entertainment"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/35 bg-white/10 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-white/20 !text-white !no-underline sm:gap-2 sm:px-6 sm:py-3 sm:text-sm sm:tracking-wider"
              >
                <Play className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                Watch Channel
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-[#081A2E] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.45)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <ManagedImg
                src="/media/showcase/showcase-events.webp"
                alt="Outdoor brand launch event stage and audience"
                className="aspect-square max-h-[380px] w-full object-cover object-center lg:max-h-[420px]"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Events Section (matching Transit Media layout) */}
      <section
        id="events"
        className="w-full px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16"
      >
        <div className="grid grid-cols-1 items-center gap-10 border-b border-slate-200/80 pb-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
              />
              <span>Live Experiences &amp; Sponsorships</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.85rem]">
              High-impact events
              <span className="mt-1 block italic text-[#1469b3]">
                built around audiences
              </span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base leading-relaxed text-[#36556d] sm:text-[1.05rem]">
              From large-format outdoor event promotions and industry conclaves
              to cultural festivals and brand activations, we plan and execute
              end-to-end event branding that amplifies your reach before,
              during, and after show day
            </p>
            <div className="mt-7 [&_a]:!no-underline">
              <ArrowFillButton
                btnText="Plan an event"
                href={`/contact?service=${encodeURIComponent(eventsItem.title)}`}
                bgColor="#EEF5FC"
                borderColor="#1469b3"
                textColor="#10518C"
                fillBgColor="#1469b3"
                fillTextColor="#FFFFFF"
                hoverFillBgColor="#081A2E"
                hoverFillTextColor="#FFFFFF"
                arrowColor="#FFFFFF"
                hoverArrowColor="#FFFFFF"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Event Photo Gallery */}
        {(sections===null?[{id:"fallback",label:"Events & Entertainment Gallery",photos:allEventPhotos,coverId:null}]:sections.filter(s=>s.images.length).map(s=>({id:s.id,label:s.id==="events-entertainment:showcases"?"Events & Entertainment Gallery":s.label,photos:managedEvent(s,[]),coverId:s.coverId}))).map(gallery=><div key={gallery.id} className="mt-12">
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#081A2E] sm:text-3xl">
            {gallery.label}
          </h3>
          <p className="mt-2 text-sm text-[#36556d] sm:text-base">
            Click any photograph to view it full screen
          </p>
          <EventsPhotoGrid photos={gallery.photos} coverId={gallery.coverId} />
        </div>)}
      </section>

      {/* Art Media Entertainment - YouTube Channel & Popular Videos */}
      <section
        id="entertainment"
        className="w-full border-y border-[#DCE6EF] bg-[#F6F8FB] py-14 sm:py-16 lg:py-20"
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          {/* Channel Spotlight Card */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#081A2E] via-[#0F3A68] to-[#1469b3] p-7 text-white shadow-lg sm:flex-row sm:items-center sm:p-10">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#DCEEFF]">
                <YouTubeIcon className="h-4 w-4" />
                <span>Official YouTube Channel</span>
              </div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Art Media{" "}
                <span className="font-serif-accent font-normal italic text-[#BAE6FD]">
                  Entertainment
                </span>
              </h2>
              <p className="max-w-[54ch] text-sm text-white/80 sm:text-base">
                Celebrity conversations, candid podcasts from The Simran Ahuja
                Show, cinema stories, and original digital entertainment
              </p>
            </div>

            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#081A2E] shadow-md transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#EEF5FC] !no-underline"
            >
              <YouTubeIcon className="h-4 w-4 text-[#FF0000]" />
              Visit Channel
              <ArrowUpRight className="h-4 w-4 text-[#1469b3]" aria-hidden="true" />
            </a>
          </div>

          {/* Popular Videos Grid */}
          <div className="mt-10">
            <div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-10 rounded-full bg-[#1469b3]"
              />
              <span>Popular Videos &amp; Podcasts</span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
              {youtubeVideos.map((video) => (
                <article
                  key={video.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE6EF] bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1469b3]/45 hover:shadow-md"
                >
                  <YouTubeEmbedCard id={video.id} title={video.title} />
                  <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-4">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#1469b3] sm:text-[10px] sm:tracking-[0.16em]">
                        {video.series}
                      </p>
                      <h3 className="font-display mt-1 line-clamp-2 text-xs font-bold leading-snug text-[#081A2E] sm:mt-1.5 sm:text-sm sm:line-clamp-none lg:text-[0.95rem]">
                        {video.title}
                      </h3>
                    </div>
                    <a
                      href={`https://www.youtube.com/watch?v=${video.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1469b3] hover:underline !no-underline"
                    >
                      Watch on YouTube
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Blogs Section */}
      {latestBlogs.length > 0 ? (
        <section
          id="blogs"
          className="w-full bg-white py-14 sm:py-16 lg:py-20"
        >
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[2px] w-10 rounded-full bg-[#1469b3]"
                  />
                  <span>From Our Journal</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#081A2E] sm:text-3xl lg:text-4xl">
                  Latest <span className="italic text-[#1469b3]">Blogs</span>
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1469b3] hover:underline !no-underline"
              >
                View all articles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {latestBlogs.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE6EF] bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1469b3]/45 hover:shadow-md !no-underline"
                >
                  {post.coverImageUrl ? (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <ManagedImg
                        src={post.coverImageUrl}
                        alt={post.coverCaption || post.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#1469b3]">
                      {post.category}
                    </span>
                    <h3 className="font-display mt-2 text-base font-bold leading-snug text-[#081A2E] transition-colors group-hover:text-[#1469b3] sm:text-lg">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                      {post.excerpt}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-bold uppercase tracking-[0.08em] text-[#1469b3]">
                      Read article
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
