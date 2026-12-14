import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Briefcase, MapPin } from "lucide-react";
import { Apply } from "@/components/home/Apply";
import { publicData, type Opening } from "@/services/publicContent";

const read = cache(async (id: string) => {
  const data = await publicData<{ job: Opening }>(
    "/api/careers/" + encodeURIComponent(id)
  );
  if (!data) notFound();
  return data.job;
});

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const job = await read((await params).slug);
  return {
    title: job.title,
    description: job.description.slice(0, 160),
    alternates: { canonical: "/careers/" + job.id },
  };
}

export default async function Job({ params }: Props) {
  const job = await read((await params).slug);
  return (
    <main className="editorial font-sans">
      <header className="w-full border-b border-[#CDDFED] bg-gradient-to-br from-[#EAF3FB] via-[#F2F8FD] to-white pt-32 pb-14">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <nav
            aria-label="Breadcrumb"
            className="font-sans text-xs font-medium text-[#385369]"
          >
            <Link href="/">Home</Link>
            <span> / </span>
            <Link href="/careers">Careers</Link>
            <span> / </span>
            {job.title}
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-[#D4E3F0] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1668B2]">
              {job.department}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#DCE6EF] bg-white/80 px-3 py-1 text-xs font-semibold text-[#475569]">
              <MapPin className="h-3.5 w-3.5 text-[#1668B2]" aria-hidden="true" />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#DCE6EF] bg-white/80 px-3 py-1 text-xs font-semibold text-[#475569]">
              <Briefcase className="h-3.5 w-3.5 text-[#1668B2]" aria-hidden="true" />
              {job.type}
            </span>
          </div>

          <h1 className="font-display mt-5 text-[clamp(2.2rem,5.5vw,4.5rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A]">
            {job.title}
          </h1>

          <div className="mt-6">
            <Link
              href="/careers#openings"
              className="inline-flex items-center gap-1.5 text-sm font-semibold !text-[#1668B2] !no-underline hover:!text-[#10518C]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all openings
            </Link>
          </div>
        </div>
      </header>

      <div className="page-body w-full space-y-14 px-6 sm:px-10 lg:px-16 xl:px-20">
        <section className="rounded-3xl border border-[#DCE6EF] bg-[#F8FAFC] p-6 sm:p-8 lg:p-10">
          <h2 className="font-display font-bold tracking-tight text-[#0A0A0A]">
            About the{" "}
            <span className="font-serif-accent font-normal italic text-[#1668B2]">
              role
            </span>
          </h2>
          <p className="mt-4 max-w-[78ch] whitespace-pre-line text-sm leading-relaxed text-[#334155] sm:text-base">
            {job.description}
          </p>
        </section>

        <Apply jobId={job.id} profile={job.title} />
      </div>
    </main>
  );
}
