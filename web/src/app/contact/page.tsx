import { PageFrame } from "@/components/layout/PageFrame";
import { IntakeForm } from "@/components/home/IntakeForm";
import { Booking } from "@/components/home/Booking";
import { siteConfig as site } from "@/data/site";

export const metadata = {
  title: "Contact & campaign planning",
  alternates: { canonical: "/contact" },
};

function bookingOptions(setting: string) {
  const links = new Map<string, string>();
  for (const line of setting.split("\n")) {
    const [title, url, extra] = line.split("|").map(value => value.trim());
    if (
      !extra && title &&
      /^https:\/\/(?:www\.)?cal\.com\/(?:team\/)?[\w-]+\/[\w-]+\/?$/.test(url || "")
    ) {
      const normalized = url.replace(/\/$/, "");
      if (!links.has(normalized)) links.set(normalized, title);
    }
  }
  return Array.from(links, ([url, title]) => ({ title, url }));
}

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const links = bookingOptions(process.env.CAL_BOOKING_OPTIONS || "");
  const officePhone = site.contactPhone.replace(/[^+0-9]/g, "");
  return (
    <PageFrame title="Plan a campaign" intro="Tell us where you want to be seen, who you want to reach and when you want to go live.">
      <section className="split">
        <div>
          <h2>Send a brief</h2>
          <address>
            <p>{site.officeAddress}</p>
            <div className="link-row">
              <a href="https://share.google/Eg0IbEeFFWfq0HQZf">Get directions</a>
              <a href={`tel:${officePhone}`}>{site.contactPhone}</a>
            </div>
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </address>
          <div className="link-row">
            <a href="#book">Arrange a meeting</a>
            {site.whatsappNumber && <a href={`https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}`}>WhatsApp</a>}
          </div>
        </div>
        <IntakeForm service={service} />
      </section>
      <Booking links={links} />
    </PageFrame>
  );
}
