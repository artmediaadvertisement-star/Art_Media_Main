import type {
  ClientLogoItem,
  CorporatePillarItem,
  DealModelItem,
  FaqItem,
  HeroContent,
  MediaFormatItem,
  SolutionVertical,
  StatItem,
  TestimonialItem,
} from "@/types/site";

export const heroContent: HeroContent = {
  headlinePrimary: "Elevate Your Brand's",
  headlineAccent: "Visibility",
  subheadline:
    "Over 25 years of trusted media ownership and pan-India execution across Outdoor (OOH), Indoor Media, Digital Marketing, and Events & Entertainment.",
  ctaLabel: "View Our Projects",
  ctaHref: "#media-formats",
  videoLoopSrc: "/media/hero-loop-optimized.mp4",
  posterSrc: "/media/hero-poster.webp",
};

export const heritageStats: StatItem[] = [
  {
    value: "1997",
    label: "Established in Mumbai",
    detail: "Founded by Mr. Sunil Sethi with a long-term media ownership ethos.",
  },
  {
    value: "25+ Years",
    label: "Trusted Name in OOH",
    detail: "Consistent campaign delivery across changing urban skylines.",
  },
  {
    value: "4 Verticals",
    label: "360° Agency Scope",
    detail: "Outdoor, Indoor, Digital Marketing, and Events & Entertainment.",
  },
  {
    value: "Pan-India",
    label: "Campaign Execution",
    detail: "Multi-city rollout from Mumbai hubs to national arterial corridors.",
  },
];

export const solutionVerticals: SolutionVertical[] = [
  {
    id: "outdoor-advertising",
    number: "01",
    title: "Outdoor Advertising (OOH)",
    shortTitle: "Outdoor (OOH)",
    tagline: "Commanding city skylines, highways & daily commuter corridors.",
    description:
      "Direct media ownership and end-to-end outdoor campaign management across high-traffic urban arterials, transit routes, and pan-India networks.",
    formats: [
      "Highway & Urban Hoardings",
      "Bridge Gantries",
      "Bus Shelters & Transit Media",
      "Pole Kiosks",
      "Train Media",
      "Mobile Fleet Branding",
    ],
    idealFor: "High-reach brand launches, regional saturation & sustained recall",
    imageSrc: "/media/ooh-hoardings.webp",
    imageAlt: "Highway hoarding displaying Art Media branding over heavy traffic",
  },
  {
    id: "indoor-advertising",
    number: "02",
    title: "Indoor Advertising",
    shortTitle: "Indoor Media",
    tagline: "Targeted engagement inside high-footfall destinations.",
    description:
      "Strategic indoor placements engineered to capture focused audience attention during extended dwell times across commercial and commuter interiors.",
    formats: [
      "Transit Concourse Displays",
      "Retail & Commercial Interiors",
      "Ambient Illuminated Panels",
      "Point-of-Presence Branding",
    ],
    idealFor: "Contextual brand storytelling & high-dwell consumer touchpoints",
    imageSrc: "/media/ooh-train-media.webp",
    imageAlt: "Illuminated station display beside commuter rail platform",
  },
  {
    id: "digital-marketing",
    number: "03",
    title: "Digital Marketing",
    shortTitle: "Digital",
    tagline: "Extending physical impact into measurable digital action.",
    description:
      "Integrated digital planning and execution designed to complement outdoor visibility with targeted online reach, search presence, and audience conversion.",
    formats: [
      "Cross-Channel Brand Amplification",
      "Performance & Lead Campaigns",
      "Social & Content Strategy",
      "Omnichannel OOH-to-Digital Alignment",
    ],
    idealFor: "Bridging mass outdoor awareness with direct digital inquiry",
  },
  {
    id: "events-entertainment",
    number: "04",
    title: "Events & Entertainment",
    shortTitle: "Events",
    tagline: "Memorable live brand experiences & cultural sponsorships.",
    description:
      "On-ground activations, sponsorship integration, and entertainment productions that connect corporate brands directly with live audiences.",
    formats: [
      "Corporate Brand Activations",
      "Sponsored Cultural & Live Events",
      "Experiential Pavilions",
      "End-to-End Stage & Media Integration",
    ],
    idealFor: "Experiential engagement, stakeholder launches & community presence",
  },
];

export const mediaFormats: MediaFormatItem[] = [
  {
    id: "hoardings",
    title: "Urban & Highway Hoardings",
    category: "roadside",
    categoryLabel: "Roadside & Highway",
    summary:
      "Large-format skyline structures positioned along primary expressways and dense commercial intersections for continuous visibility.",
    imageSrc: "/media/ooh-hoardings.webp",
    imageAlt: "Art Media large-format highway hoarding over multi-lane traffic",
    highlights: ["Expressway Visibility", "High Daily Impressions", "Pan-India Rollout"],
  },
  {
    id: "gantries",
    title: "Arterial Bridge Gantries",
    category: "roadside",
    categoryLabel: "Roadside & Highway",
    summary:
      "Spanning overhead structures across major carriageways delivering unavoidable head-on exposure to fast-moving traffic.",
    imageSrc: "/media/ooh-gantries.webp",
    imageAlt: "Art Media overhead bridge gantry spanning an urban highway",
    highlights: ["Head-On Sightlines", "Zero Clutter Framing", "Corridor Dominance"],
  },
  {
    id: "bus-shelters",
    title: "Bus Shelters & Street Transit",
    category: "transit",
    categoryLabel: "Transit & Commuter",
    summary:
      "Eye-level illuminated panels integrated into busy public transit stops, reaching waiting commuters, pedestrians, and passing motorists.",
    imageSrc: "/media/ooh-bus-shelter.webp",
    imageAlt: "Art Media three-bay bus shelter advertising panels",
    highlights: ["Eye-Level Dwell Time", "Pedestrian & Traffic Reach", "Backlit Clarity"],
  },
  {
    id: "pole-kiosks",
    title: "Civic Boulevard Pole Kiosks",
    category: "street",
    categoryLabel: "Street Furniture",
    summary:
      "Repetitive sequential street-light kiosks along landmark avenues and civic corridors that reinforce campaign frequency.",
    imageSrc: "/media/ooh-pole-kiosks.webp",
    imageAlt: "Sequential Art Media pole kiosks along a Mumbai heritage boulevard",
    highlights: ["Sequential Frequency", "Landmark Corridors", "Directional Precision"],
  },
  {
    id: "train-media",
    title: "Rail & Commuter Station Media",
    category: "transit",
    categoryLabel: "Transit & Commuter",
    summary:
      "High-frequency station platform panels and commuter rail placements engaging daily working audiences across metropolitan networks.",
    imageSrc: "/media/ooh-train-media.webp",
    imageAlt: "Art Media station display board adjacent to commuter train",
    highlights: ["Daily Repeat Audience", "Metropolitan Density", "Platform & Transit Reach"],
  },
];

export const dealModels: DealModelItem[] = [
  {
    title: "Customized Package Deals",
    subtitle: "Flexible Multi-Format Planning",
    description:
      "Cost-effective media bundles combining hoardings, transit, street furniture, and digital touchpoints tailored to campaign geographies and budgets.",
    points: [
      "City-specific or pan-India media mix optimization",
      "Transparent scheduling & centralized coordination",
      "Designed for sustained visibility and brand launch bursts",
    ],
  },
  {
    title: "Barter Deals",
    subtitle: "Strategic Value-Exchange Partnerships",
    description:
      "Structured corporate barter arrangements enabling brands to unlock high-impact outdoor media inventory through mutually beneficial commercial terms.",
    points: [
      "Preserve cash flow while scaling OOH presence",
      "Structured corporate agreements backed by 25+ years of trust",
      "Dedicated account oversight from planning to execution",
    ],
  },
];

export const corporatePillars: CorporatePillarItem[] = [
  {
    id: "awards",
    eyebrow: "Industry Standing",
    title: "Awards & Recognitions",
    description:
      "Our dedicated Awards & Recognitions showcase is structured for verified industry honours and leadership milestones.",
    statusNote: "Verified honours archive — Phase 8 page",
    href: "#contact",
    ctaLabel: "Request Credentials Deck",
  },
  {
    id: "sponsored-events",
    eyebrow: "Live Partnerships",
    title: "Sponsored Events & CSR",
    description:
      "Connecting brands with cultural events alongside Art Media's corporate social responsibility initiatives across communities.",
    statusNote: "Event sponsorships & CSR — Phase 8 pages",
    href: "#contact",
    ctaLabel: "Discuss Sponsorships",
  },
  {
    id: "careers-insights",
    eyebrow: "People & Perspectives",
    title: "Careers & Insights",
    description:
      "Explore opportunities with our Mumbai media teams and read upcoming agency perspectives on OOH and integrated marketing.",
    statusNote: "Openings & editorial insights — Phase 8 pages",
    href: "#contact",
    ctaLabel: "Connect With Our Team",
  },
];

/**
 * Approved client logos and testimonials must only be populated after explicit
 * client sign-off (Master Instructions Sections 5 & 8). Keeping empty arrays
 * ensures zero fabricated claims while preserving typed component readiness.
 */
export const approvedClients: ClientLogoItem[] = [];
export const approvedTestimonials: TestimonialItem[] = [];

export const faqItems: FaqItem[] = [
  {
    id: "verticals",
    question: "What advertising verticals does Art Media Ads (P) Limited offer?",
    answer:
      "Art Media operates across four primary verticals: Outdoor Advertising (OOH), Indoor Advertising, Digital Marketing, and Events & Entertainment—allowing brands to run focused OOH bursts or integrated 360-degree campaigns through a single partner.",
  },
  {
    id: "pan-india",
    question: "Does Art Media execute outdoor campaigns outside Mumbai?",
    answer:
      "Yes. While headquartered in Mumbai since 1997, Art Media executes pan-India outdoor campaigns spanning metropolitan centres, highway corridors, and regional markets across hoardings, gantries, bus shelters, pole kiosks, and train media.",
  },
  {
    id: "deals",
    question: "How do Customized Package Deals and Barter Deals work?",
    answer:
      "We structure cost-effective Customized Package Deals tailored to your target cities, formats, and campaign duration, as well as Barter Deals for eligible corporate partners seeking media inventory through structured value exchange.",
  },
  {
    id: "proposal",
    question: "How can we request site availability or a campaign proposal?",
    answer:
      "Use the campaign inquiry form below (or click any vertical's inquiry button) with your preferred vertical, target markets, and timeline. Our planning team responds with tailored site options and commercial structures.",
  },
  {
    id: "execution",
    question: "Does Art Media manage complete campaign execution?",
    answer:
      "Yes. From site selection, creative adaptation, and printing to mounting, illumination checks, and campaign monitoring, our team manages end-to-end execution across all four verticals.",
  },
  {
    id: "planning",
    question: "How early should we plan and book an advertising campaign?",
    answer:
      "We recommend initiating planning 2 to 4 weeks ahead of your target launch date—especially for peak festive windows or high-demand arterial hoardings—to lock in prime inventory.",
  },
];
