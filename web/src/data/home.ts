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
    "Over 30 years of trusted media ownership and pan-India execution across Outdoor (OOH), Indoor Media, Transit, Digital Marketing, Events, Entertainment, and Exhibitions.",
  ctaLabel: "View Our Projects",
  ctaHref: "#media-formats",
  videoLoopSrc: "/media/hero-loop-optimized.mp4",
  posterSrc: "/media/hero-poster.webp",
};

export const heritageStats: StatItem[] = [
  {
    value: "1997",
    label: "Established in Mumbai",
    detail: "Founded by Mr Sunil Sethi with a long-term media ownership ethos",
  },
  {
    value: "30+ Years",
    label: "Trusted Name in OOH",
    detail: "Consistent campaign delivery across evolving urban skylines",
  },
  {
    value: "6 Verticals",
    label: "360° Agency Scope",
    detail: "Outdoor, Indoor, Transit, Digital, Events & Entertainment, and Exhibitions",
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
    imageAlt: "Highway hoarding displaying Art Media Pvt Ltd branding over heavy traffic",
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
    imageAlt: "Art Media Pvt Ltd large-format highway hoarding over multi-lane traffic",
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
    imageAlt: "Art Media Pvt Ltd overhead bridge gantry spanning an urban highway",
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
    imageAlt: "Art Media Pvt Ltd three-bay bus shelter advertising panels",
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
    imageAlt: "Sequential Art Media Pvt Ltd pole kiosks along a Mumbai heritage boulevard",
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
    imageAlt: "Art Media Pvt Ltd station display board adjacent to commuter train",
    highlights: ["Daily Repeat Audience", "Metropolitan Density", "Platform & Transit Reach"],
  },
];

export const dealModels: DealModelItem[] = [
  {
    title: "Customized Package Deals",
    subtitle: "Flexible Multi-Format Planning",
    description:
      "Value-driven media bundles combining hoardings, transit, street furniture, and digital touchpoints tailored to your target geographies and campaign goals",
    points: [
      "City-specific or pan-India media mix optimisation",
      "Transparent scheduling & centralised coordination",
      "Engineered for sustained recall and high-impact brand launches",
    ],
  },
  {
    title: "Strategic Media Partnerships",
    subtitle: "Tailored Corporate Collaborations",
    description:
      "Long-term media partnerships enabling brands to unlock prime outdoor inventory through dedicated planning and transparent commercial terms",
    points: [
      "Priority access to high-demand landmark sites",
      "Structured annual agreements backed by over three decades of trust",
      "Dedicated account oversight from strategy through final execution",
    ],
  },
];

export const corporatePillars: CorporatePillarItem[] = [
  {
    id: "awards",
    eyebrow: "Industry Standing",
    title: "Awards & Recognitions",
    description:
      "A curated archive celebrating industry honours, national partnerships, and leadership milestones earned across India and globally",
    statusNote: "Verified honours & recognitions",
    href: "/awards-recognition",
    ctaLabel: "Explore Awards",
  },
  {
    id: "sponsored-events",
    eyebrow: "Live Partnerships",
    title: "Sponsored Events & CSR",
    description:
      "Cultural collaborations paired with dedicated community welfare initiatives led through PARI Foundation",
    statusNote: "Event partnerships & community outreach",
    href: "/csr",
    ctaLabel: "View CSR Work",
  },
  {
    id: "careers-insights",
    eyebrow: "People & Perspectives",
    title: "Careers & Insights",
    description:
      "Discover open roles across our media teams and explore fresh perspectives on outdoor, transit, and integrated brand communication",
    statusNote: "Open positions & editorial journal",
    href: "/careers",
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
    question: "What advertising verticals does Art Media Pvt Ltd offer?",
    answer:
      "Art Media Pvt Ltd spans Outdoor Advertising (OOH & DOOH), Indoor Media, Transit Media, Digital Marketing, Events, Entertainment, and Exhibitions & Conferences — enabling focused bursts or fully integrated 360-degree campaigns under one roof",
  },
  {
    id: "pan-india",
    question: "Does Art Media Pvt Ltd execute outdoor campaigns outside Mumbai?",
    answer:
      "Yes — established in 1997, Art Media Pvt Ltd executes pan-India campaigns spanning major metros, arterial highways, and regional hubs across hoardings, gantries, bus shelters, pole kiosks, and rail media",
  },
  {
    id: "deals",
    question: "How do Customized Package Deals work?",
    answer:
      "We tailor multi-format media bundles around your target cities, preferred inventory, and flight duration — uniting outdoor, transit, indoor, and digital touchpoints inside one coordinated plan",
  },
  {
    id: "proposal",
    question: "How can we request site availability or a campaign proposal?",
    answer:
      "Submit your brief through the Contact page with your target markets, preferred formats, and launch window. Our planning desk responds promptly with curated site options and commercial details",
  },
  {
    id: "execution",
    question: "Does Art Media Pvt Ltd manage complete campaign execution?",
    answer:
      "Yes — from strategic site selection, creative adaptation, and production through mounting, illumination checks, and ongoing monitoring, our team delivers end-to-end stewardship across every format",
  },
  {
    id: "planning",
    question: "How early should we plan and book an advertising campaign?",
    answer:
      "We recommend starting 2 to 4 weeks before your target launch date — especially during festive seasons or for high-demand arterial hoardings — to secure prime inventory",
  },
];
