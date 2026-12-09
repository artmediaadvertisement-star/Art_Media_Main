import { faqItems } from "@/data/home";
import { siteConfig } from "@/data/site";

export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "AdvertisingAgency",
    name: siteConfig.companyName,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    foundingDate: String(siteConfig.establishedYear),
    founder: {
      "@type": "Person",
      name: siteConfig.founder,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.officeAddressLine1}, ${siteConfig.officeAddressLine2}`,
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400092",
      addressCountry: "IN",
    },
    telephone: siteConfig.contactPhone,
    email: siteConfig.contactEmail,
    url: siteConfig.websiteUrl,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    knowsAbout: [
      "Outdoor Advertising (OOH)",
      "Indoor Advertising",
      "Digital Marketing",
      "Events and Entertainment",
      "Hoardings",
      "Gantries",
      "Bus Shelters",
      "Pole Kiosks",
      "Train Media",
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
