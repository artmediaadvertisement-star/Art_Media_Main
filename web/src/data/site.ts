import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  companyName: "Art Media Ads (P) Limited",
  shortName: "Art Media",
  legalEntity: "Art Media Ads Private Limited",
  establishedYear: 1997,
  founder: "Mr. Sunil Sethi",
  city: "Mumbai, India",
  tagline: "Elevate your brand's visibility",
  description:
    "Mumbai-based media-owner company and 360-degree advertising agency established in 1997, executing Outdoor (OOH), Indoor, Digital Marketing, and Events & Entertainment campaigns across India.",
  logoColorSrc: "/brand/logo-color.png",
  logoWhiteSrc: "/brand/logo-white.png",
  footerBgSrc: "/brand/footer-bg.webp",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? null,
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@artmediaadvt.com",
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91 22 2806 5555",
  websiteUrl: "https://artmediaadvt.com",
  websiteLabel: "www.artmediaadvt.com",
  officeAddressLine1: "D-102, Krishna Nagari, S.V. Road",
  officeAddressLine2: "Borivali West, Mumbai – 400092",
  officeAddressLine3: "Maharashtra, India",
  officeAddress:
    "D-102, Krishna Nagari, S.V. Road, Borivali West, Mumbai – 400092, Maharashtra, India",
  socialLinks: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? null,
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? null,
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? null,
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? null,
  },
  navItems: [
    {
      label: "Home",
      href: "#top",
      sectionId: "top",
    },
    {
      label: "About Us",
      href: "#about",
      sectionId: "about",
    },
    {
      label: "Our Solutions",
      href: "#solutions",
      sectionId: "solutions",
      children: [
        {
          label: "Outdoor Advertising (OOH)",
          description:
            "Hoardings, gantries, bus shelters, pole kiosks, train media & transit formats across India.",
          href: "#solutions",
          verticalId: "outdoor-advertising",
          badge: "Core Ownership",
          previewSrc: "/media/ooh-hoardings.jpg",
          previewAlt: "Art Media large-format highway hoarding over dense urban traffic",
          previewCaption: "Commanding expressways, gantries & commuter corridors across India.",
        },
        {
          label: "Indoor Advertising",
          description:
            "High-dwell interior media across transit concourses, commercial hubs & ambient touchpoints.",
          href: "#solutions",
          verticalId: "indoor-advertising",
          previewSrc: "/media/ooh-train-media.jpg",
          previewAlt: "Illuminated Art Media commuter rail platform display",
          previewCaption: "Targeted visibility across high-footfall indoor concourses & transit hubs.",
        },
        {
          label: "Digital Marketing",
          description:
            "Search, social, performance & omnichannel amplification aligned with physical reach.",
          href: "#solutions",
          verticalId: "digital-marketing",
          previewSrc: "/media/hero-poster.jpg",
          previewAlt: "Dual illuminated Art Media screens overlooking the evening city skyline",
          previewCaption: "Omnichannel brand amplification linking physical presence to digital action.",
        },
        {
          label: "Events & Entertainment",
          description:
            "Brand activations, sponsored events & live experiential productions.",
          href: "#solutions",
          verticalId: "events-entertainment",
          previewSrc: "/media/ooh-pole-kiosks.jpg",
          previewAlt: "Art Media sequential kiosks along a bustling Mumbai heritage avenue",
          previewCaption: "Live activations, sponsored gatherings & experiential brand storytelling.",
        },
      ],
    },
    {
      label: "Projects",
      href: "#media-formats",
      sectionId: "media-formats",
    },
    {
      label: "Awards & Recognition",
      href: "#corporate-pillars",
      sectionId: "corporate-pillars",
    },
    {
      label: "Sponsored Events",
      href: "#corporate-pillars",
      sectionId: "corporate-pillars",
    },
    {
      label: "More",
      href: "#corporate-pillars",
      children: [
        {
          label: "CSR Initiatives",
          description: "Community responsibility and civic commitments.",
          href: "#corporate-pillars",
        },
        {
          label: "Careers",
          description: "Join our Mumbai media and campaign execution teams.",
          href: "#corporate-pillars",
        },
        {
          label: "Blogs & Insights",
          description: "Perspectives on OOH, urban media & 360° campaigns.",
          href: "#faq",
        },
        {
          label: "Privacy & Cookie Policies",
          description: "Data governance and cookie preferences.",
          href: "#footer",
        },
      ],
    },
    {
      label: "Contact Us",
      href: "#contact",
      sectionId: "contact",
    },
  ],
};
