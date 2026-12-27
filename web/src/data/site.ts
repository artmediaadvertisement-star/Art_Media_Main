import { services } from "./catalogue";
import type { SiteConfig } from "@/types/site";

const solutionPreviewImages: Record<string, string> = {
  "outdoor-media": "/media/nav-v2-outdoor-media.webp",
  "indoor-media": "/media/nav-v2-indoor-media.webp",
  "transit-media": "/media/nav-v2-transit-media.webp",
  "digital-marketing": "/media/nav-v2-digital-marketing.webp",
  "events": "/media/showcase/showcase-events.webp",
  "entertainment": "/media/showcase/showcase-entertainment.webp",
  "events-entertainment": "/media/nav-v2-events-entertainment.webp",
  "exhibitions-conferences": "/media/nav-v2-exhibitions-conferences.webp",
};

export const siteConfig: SiteConfig = {
  companyName: "Art Media Pvt Ltd",
  shortName: "Art Media Pvt Ltd",
  legalEntity: "Art Media Pvt Ltd",
  establishedYear: 1997,
  founder: "Mr Sunil Sethi",
  city: "Mumbai, India",
  tagline: "Elevate your brand's visibility",
  description:
    "Pan-India media-owner company and 360-degree advertising agency established in 1997, delivering Outdoor (OOH & DOOH), Indoor, Transit, Digital Marketing, Events, Entertainment, and Exhibitions & Conferences",
  logoColorSrc: "/brand/logo-color.webp",
  logoWhiteSrc: "/brand/logo-white.webp",
  footerBgSrc: "/brand/footer-bg.webp",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919833391905",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@artmediaadvt.com",
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91 22 2806 5555",
  websiteUrl: "https://artmediaadvt.com",
  websiteLabel: "www.artmediaadvt.com",
  officeAddressLine1: "D-102, Krishna Nagari, S.V. Road",
  officeAddressLine2: "Borivali West, Mumbai - 400092",
  officeAddressLine3: "Maharashtra, India",
  officeAddress:
    "D-102, Krishna Nagari, S.V. Road, Borivali West, Mumbai - 400092, Maharashtra, India",
  socialLinks: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/art-media-advertising",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/artmediaadvertising",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/artmediaadvertisement",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com/@artmediaentertainmentofficial?si=u537rQ1Ql0p36B6B",
    threads: process.env.NEXT_PUBLIC_THREADS_URL ?? null,
  },
  navItems: [
    {label:"Home",href:"/"},{label:"About Us",href:"/about"},
    {label:"Our Solutions",href:"/services",children:[
      {label:"All services",description:"Browse the complete service directory",href:"/services",previewSrc:"/media/nav-v2-all-services.webp",previewAlt:"Integrated OOH, transit, and digital media network"},
      ...services.slice(0,7).map(service=>({label:service.title,description:service.intro,href:"/services/"+service.slug,previewSrc:solutionPreviewImages[service.slug] ?? "/media/"+service.image+".webp",previewAlt:service.title,previewCaption:service.planning}))
    ]},
    {label:"Projects",href:"/projects"},{label:"Blogs",href:"/blog"},{label:"Awards",href:"/awards-recognition"},
    {label:"Contact Us",href:"/contact"}
  ]
};
