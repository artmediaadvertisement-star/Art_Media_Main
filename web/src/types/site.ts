export type SolutionVerticalId =
  | "outdoor-advertising"
  | "indoor-advertising"
  | "digital-marketing"
  | "events-entertainment";

export interface NavChildItem {
  label: string;
  description: string;
  href: string;
  verticalId?: SolutionVerticalId;
  badge?: string;
  previewSrc?: string;
  previewAlt?: string;
  previewCaption?: string;
}

export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
  children?: NavChildItem[];
}

export interface HeroContent {
  headlinePrimary: string;
  headlineAccent: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
  videoLoopSrc: string;
  posterSrc: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface SolutionVertical {
  id: SolutionVerticalId;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  formats: string[];
  idealFor: string;
  imageSrc?: string;
  imageAlt?: string;
}

export type MediaFormatCategory = "all" | "roadside" | "transit" | "street";

export interface MediaFormatItem {
  id: string;
  title: string;
  category: Exclude<MediaFormatCategory, "all">;
  categoryLabel: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
}

export interface DealModelItem {
  title: string;
  subtitle: string;
  description: string;
  points: string[];
}

export interface CorporatePillarItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  statusNote: string;
  href: string;
  ctaLabel: string;
}

export interface ClientLogoItem {
  id: string;
  name: string;
  logoSrc: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type DealPreference = "standard" | "package-deal" | "barter-deal";

export interface ContactInquiryPayload {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  vertical: SolutionVerticalId | "integrated-360";
  dealPreference: DealPreference;
  cityOrMarket: string;
  message: string;
}

export interface ContactInquiryResponse {
  ok: boolean;
  mode: "api" | "mock";
  referenceId: string;
  message: string;
}

export interface SocialLinks {
  linkedin: string | null;
  instagram: string | null;
  facebook: string | null;
  youtube: string | null;
  threads: string | null;
}

export interface SiteConfig {
  companyName: string;
  shortName: string;
  legalEntity: string;
  establishedYear: number;
  founder: string;
  city: string;
  tagline: string;
  description: string;
  logoColorSrc: string;
  logoWhiteSrc: string;
  footerBgSrc: string;
  whatsappNumber: string | null;
  contactEmail: string;
  contactPhone: string;
  websiteUrl: string;
  websiteLabel: string;
  officeAddressLine1: string;
  officeAddressLine2: string;
  officeAddressLine3: string;
  officeAddress: string;
  socialLinks: SocialLinks;
  navItems: NavItem[];
}
