import Link from "next/link";
import { PageFrame } from "@/components/layout/PageFrame";
import { Gallery } from "@/components/home/Gallery";
import { PlacementCards } from "@/components/home/PlacementCards";
import { portfolioEntries } from "@/services/portfolioContent";

export const metadata = { title: "Portfolio", alternates: { canonical: "/portfolio" } };

const formats = [
  ["roadside", "Roadside"], ["transit", "Transit"], ["street", "Street furniture"],
  ["indoor", "Indoor"], ["digital", "Digital outdoor"], ["events", "Events & exhibitions"],
  ["podcasts", "Podcasts"],
];

export default async function Portfolio({
  searchParams,
}: {
  searchParams: Promise<{ format?: string; industry?: string }>;
}) {
  const [{ format = "", industry = "" }, entries] = await Promise.all([searchParams, portfolioEntries()]);
  const industries = [...new Set(entries.map(photo => photo.industry.trim()).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "en"));
  const groups = new Map<string, typeof entries>();

  for (const photo of entries) {
    const photoIndustry = photo.industry.trim();
    if ((format && photo.category !== format) || (industry && photoIndustry !== industry)) continue;

    const group = groups.get(photoIndustry) ?? [];
    group.push(photo);
    groups.set(photoIndustry, group);
  }

  const groupedPhotos = [...industries, ""].flatMap(name => {
    const photos = groups.get(name);
    return photos ? [{ name, photos }] : [];
  });
  const photos = groupedPhotos.flatMap(group => group.photos);

  return (
    <PageFrame title="Portfolio" intro="Explore placements from the Art Media network, from station platforms to arterial roads.">
      <form className="filter-row">
        <label>Format
          <select name="format" defaultValue={format}>
            <option value="">All formats</option>
            {formats.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
          </select>
        </label>
        <label>Industry
          <select name="industry" defaultValue={industry}>
            <option value="">All industries</option>
            {industries.map(value => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <button className="primary">Apply filters</button>
        <Link href="/portfolio">Clear</Link>
      </form>
      {photos.length > 0 ? (
        <>
          {groupedPhotos.map(({ name, photos }, index) => (
            <section className="portfolio-category" key={name} aria-labelledby={`portfolio-category-${index}`}>
              <h2 id={`portfolio-category-${index}`}>{name || "Other placements"}</h2>
              <PlacementCards photos={photos} />
            </section>
          ))}
          <div className="link-row"><Gallery photos={photos} /></div>
        </>
      ) : (
        <p>No published case studies match these filters. <Link href="/contact">Request relevant work</Link>.</p>
      )}
    </PageFrame>
  );
}
