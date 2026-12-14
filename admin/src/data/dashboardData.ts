export type MenuKey =
  | 'home'
  | 'analytics'
  | 'customers'
  | 'meetings'
  | 'gallery'
  | 'blogs'
  | 'careers'
  | 'team'
  | 'settings';

export type TimeRangeKey = 'day' | 'week' | 'month' | 'year';

export type ChartPeriodKey = 'last_year' | 'last_6_months' | 'last_30_days';

export interface OverviewKpi {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  deltaLabel: string;
  deltaPositive: boolean;
  comparison: string;
}

export interface ChartPoint {
  label: string;
  fullDate: string;
  value: number;
  leads: number;
  growthPct: string;
  positive: boolean;
}

export interface ActivityItem {
  id: string;
  actor: string;
  initials: string;
  avatarBg: string;
  action: string;
  target: string;
  timeAgo: string;
  badgeColor: string;
}

export interface CustomerLead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: 'Outdoor (OOH)' | 'Indoor & Mall' | 'Digital Marketing' | 'Events';
  budget: string;
  status: 'New' | 'Contacted' | 'Proposal Sent' | 'Closed';
  receivedAt: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  status: 'PUBLISHED' | 'DRAFT';
  views: number;
  updatedAt: string;
}

export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Internship';
  experience: string;
  salary: string;
  description: string;
  applicants: number;
  status: 'Open' | 'Paused' | 'Closed';
  postedAt: string;
}

export interface CareerApplicant {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  currentCity: string;
  resumeUrl: string;
  resumeFileName: string;
  coverNote: string;
  status: 'New' | 'Shortlisted' | 'Interview' | 'Hired' | 'Rejected';
  appliedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Content Editor' | 'HR Manager' | 'Sales Lead';
  status: 'Active' | 'Pending';
  lastActive: string;
}

export type SalutationOption = "Sir/Ma'am" | 'Sir' | "Ma'am" | 'None';

export interface AdminProfile {
  name: string;
  email: string;
  avatarUrl?: string;
  salutation?: SalutationOption;
}

export const BRAND_TOKENS = {
  primaryBlue: '#1668B2',
  deepHover: '#10518C',
  softTint: '#EEF5FC',
  pureCanvas: '#FFFFFF',
  surfaceGray: '#F6F8FB',
  primaryInk: '#0A0A0A',
  bodySlate: '#4B5563',
  mutedText: '#6B7280',
  darkAccent: '#090D16',
  borderSubtle: '#E5E7EB',
  positiveBg: '#ECFDF5',
  positiveText: '#059669',
  negativeBg: '#FEF2F2',
  negativeText: '#DC2626',
};

export const OVERVIEW_BY_RANGE: Record<TimeRangeKey, OverviewKpi[]> = {
  day: [
    {
      id: 'views',
      label: 'Website Views',
      value: 2480,
      deltaLabel: '+312',
      deltaPositive: true,
      comparison: 'From 2,168 yesterday',
    },
    {
      id: 'visits',
      label: 'Unique Visitors',
      value: 940,
      deltaLabel: '+118',
      deltaPositive: true,
      comparison: 'From 822 yesterday',
    },
    {
      id: 'inquiries',
      label: 'Campaign Inquiries',
      value: 24,
      deltaLabel: '+6',
      deltaPositive: true,
      comparison: 'From 18 yesterday',
    },
    {
      id: 'response',
      label: 'Conversion Rate',
      value: 78,
      suffix: '%',
      deltaLabel: '+2.1%',
      deltaPositive: true,
      comparison: 'From 75.9% yesterday',
    },
  ],
  week: [
    {
      id: 'views',
      label: 'Website Views',
      value: 18420,
      deltaLabel: '+1,432',
      deltaPositive: true,
      comparison: 'From 16,988 (last 7 days)',
    },
    {
      id: 'visits',
      label: 'Unique Visitors',
      value: 6794,
      deltaLabel: '+545',
      deltaPositive: true,
      comparison: 'From 6,249 (last 7 days)',
    },
    {
      id: 'inquiries',
      label: 'Campaign Inquiries',
      value: 148,
      deltaLabel: '+24',
      deltaPositive: true,
      comparison: 'From 124 (last 7 days)',
    },
    {
      id: 'response',
      label: 'Conversion Rate',
      value: 78,
      suffix: '%',
      deltaLabel: '-0.6%',
      deltaPositive: false,
      comparison: 'From 78.6% (last 7 days)',
    },
  ],
  month: [
    {
      id: 'views',
      label: 'Website Views',
      value: 74650,
      deltaLabel: '+6,840',
      deltaPositive: true,
      comparison: 'From 67,810 (last 30 days)',
    },
    {
      id: 'visits',
      label: 'Unique Visitors',
      value: 26310,
      deltaLabel: '+2,190',
      deltaPositive: true,
      comparison: 'From 24,120 (last 30 days)',
    },
    {
      id: 'inquiries',
      label: 'Campaign Inquiries',
      value: 582,
      deltaLabel: '+68',
      deltaPositive: true,
      comparison: 'From 514 (last 30 days)',
    },
    {
      id: 'response',
      label: 'Conversion Rate',
      value: 81,
      suffix: '%',
      deltaLabel: '+3.2%',
      deltaPositive: true,
      comparison: 'From 77.8% (last 30 days)',
    },
  ],
  year: [
    {
      id: 'views',
      label: 'Website Views',
      value: 892400,
      deltaLabel: '+148K',
      deltaPositive: true,
      comparison: 'From 744K (last 12 months)',
    },
    {
      id: 'visits',
      label: 'Unique Visitors',
      value: 314800,
      deltaLabel: '+42.6K',
      deltaPositive: true,
      comparison: 'From 272.2K (last 12 months)',
    },
    {
      id: 'inquiries',
      label: 'Campaign Inquiries',
      value: 6420,
      deltaLabel: '+940',
      deltaPositive: true,
      comparison: 'From 5,480 (last 12 months)',
    },
    {
      id: 'response',
      label: 'Conversion Rate',
      value: 84,
      suffix: '%',
      deltaLabel: '+4.5%',
      deltaPositive: true,
      comparison: 'From 79.5% (last 12 months)',
    },
  ],
};

export const CHART_SERIES_BY_PERIOD: Record<
  ChartPeriodKey,
  {
    totalLabel: string;
    totalSubtext: string;
    points: ChartPoint[];
  }
> = {
  last_year: {
    totalLabel: '892,400',
    totalSubtext: 'You gained +42,600 monthly visits this quarter',
    points: [
      { label: 'Jan', fullDate: 'Jan 2026', value: 280, leads: 390, growthPct: '4.1%', positive: true },
      { label: 'Feb', fullDate: 'Feb 2026', value: 305, leads: 420, growthPct: '8.9%', positive: true },
      { label: 'Mar', fullDate: 'Mar 2026', value: 355, leads: 510, growthPct: '16.4%', positive: true },
      { label: 'Apr', fullDate: 'Apr 2026', value: 282, leads: 405, growthPct: '-4.2%', positive: false },
      { label: 'May', fullDate: 'May 2026', value: 286, leads: 430, growthPct: '1.4%', positive: true },
      { label: 'Jun', fullDate: 'Jun 2026', value: 332, leads: 495, growthPct: '16.1%', positive: true },
      { label: 'Jul', fullDate: 'Jul 2026', value: 325, leads: 482, growthPct: '2.2%', positive: true },
      { label: 'Aug', fullDate: 'Aug 2026', value: 358, leads: 530, growthPct: '10.1%', positive: true },
      { label: 'Sep', fullDate: 'Sep 2026', value: 395, leads: 610, growthPct: '10.3%', positive: true },
      { label: 'Oct', fullDate: 'Oct 2026', value: 342, leads: 545, growthPct: '3.8%', positive: true },
      { label: 'Nov', fullDate: 'Nov 2026', value: 372, leads: 590, growthPct: '8.7%', positive: true },
      { label: 'Dec', fullDate: 'Dec 2026', value: 392, leads: 640, growthPct: '5.4%', positive: true },
    ],
  },
  last_6_months: {
    totalLabel: '468,900',
    totalSubtext: 'Up +18.4% across Mumbai OOH & Digital inquiries',
    points: [
      { label: 'Jul', fullDate: 'Jul 2026', value: 325, leads: 482, growthPct: '2.2%', positive: true },
      { label: 'Aug', fullDate: 'Aug 2026', value: 358, leads: 530, growthPct: '10.1%', positive: true },
      { label: 'Sep', fullDate: 'Sep 2026', value: 395, leads: 610, growthPct: '10.3%', positive: true },
      { label: 'Oct', fullDate: 'Oct 2026', value: 342, leads: 545, growthPct: '3.8%', positive: true },
      { label: 'Nov', fullDate: 'Nov 2026', value: 372, leads: 590, growthPct: '8.7%', positive: true },
      { label: 'Dec', fullDate: 'Dec 2026', value: 392, leads: 640, growthPct: '5.4%', positive: true },
    ],
  },
  last_30_days: {
    totalLabel: '74,650',
    totalSubtext: 'You gained +6,840 views over the past 30 days',
    points: [
      { label: 'W1', fullDate: 'Nov 09 – Nov 15', value: 260, leads: 112, growthPct: '4.8%', positive: true },
      { label: 'W2', fullDate: 'Nov 16 – Nov 22', value: 318, leads: 138, growthPct: '11.2%', positive: true },
      { label: 'W3', fullDate: 'Nov 23 – Nov 29', value: 294, leads: 129, growthPct: '-2.1%', positive: false },
      { label: 'W4', fullDate: 'Nov 30 – Dec 06', value: 368, leads: 164, growthPct: '14.5%', positive: true },
      { label: 'Now', fullDate: 'Dec 07 – Dec 08', value: 392, leads: 178, growthPct: '6.5%', positive: true },
    ],
  },
};

export const INVENTORY_SUMMARY = [
  { label: 'Published Blogs', count: 24, targetMenu: 'blogs' as MenuKey },
  { label: 'Active Job Openings', count: 6, targetMenu: 'careers' as MenuKey },
  { label: 'OOH Media Sites', count: 42, targetMenu: 'analytics' as MenuKey },
];

export const RECENT_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    actor: 'Reliance Retail',
    initials: 'RR',
    avatarBg: '#1668B2',
    action: 'submitted a Bandra-Worli',
    target: 'OOH campaign inquiry',
    timeAgo: '6 mins ago',
    badgeColor: '#1668B2',
  },
  {
    id: 'act-2',
    actor: 'Ananya Deshmukh',
    initials: 'AD',
    avatarBg: '#090D16',
    action: 'applied for',
    target: 'Senior Media Planner',
    timeAgo: '16 mins ago',
    badgeColor: '#059669',
  },
  {
    id: 'act-3',
    actor: 'Kalpataru Group',
    initials: 'KG',
    avatarBg: '#10518C',
    action: 'requested quote for',
    target: 'Airport Digital Screens',
    timeAgo: '28 mins ago',
    badgeColor: '#1668B2',
  },
  {
    id: 'act-4',
    actor: 'Editorial Team',
    initials: 'ET',
    avatarBg: '#374151',
    action: 'published article',
    target: 'Mumbai Metro OOH Guide',
    timeAgo: '45 mins ago',
    badgeColor: '#059669',
  },
];

export const TOP_PAGES_ANALYTICS = [
  { page: '/solutions/outdoor-ooh', title: 'Outdoor Advertising (OOH)', views: '48,920', avgTime: '3m 42s', bounce: '24%' },
  { page: '/projects', title: 'Campaign Portfolio', views: '36,410', avgTime: '4m 15s', bounce: '19%' },
  { page: '/contact', title: 'Book a Campaign / Contact', views: '22,180', avgTime: '2m 58s', bounce: '21%' },
  { page: '/solutions/digital-marketing', title: 'Digital Marketing & SEO', views: '18,640', avgTime: '3m 11s', bounce: '29%' },
  { page: '/careers', title: 'Careers at Art Media', views: '11,290', avgTime: '3m 05s', bounce: '31%' },
];

export const TRAFFIC_SOURCES = [
  { source: 'Organic Search (Google)', share: 54, visits: '40,311', color: '#1668B2' },
  { source: 'Direct & Branded', share: 26, visits: '19,409', color: '#090D16' },
  { source: 'LinkedIn & B2B Referrals', share: 13, visits: '9,704', color: '#38BDF8' },
  { source: 'Paid Search Campaigns', share: 7, visits: '5,226', color: '#6B7280' },
];

export const CUSTOMER_LEADS: CustomerLead[] = [
  {
    id: 'LEAD-1042',
    name: 'Vikram Mehta',
    company: 'Reliance Retail',
    email: 'vikram.mehta@ril.com',
    phone: '+91 98201 44120',
    service: 'Outdoor (OOH)',
    budget: '₹18L – ₹25L',
    status: 'New',
    receivedAt: '6 mins ago',
  },
  {
    id: 'LEAD-1041',
    name: 'Neha Kulkarni',
    company: 'Kalpataru Group',
    email: 'n.kulkarni@kalpataru.com',
    phone: '+91 98195 32018',
    service: 'Outdoor (OOH)',
    budget: '₹12L – ₹15L',
    status: 'Contacted',
    receivedAt: '28 mins ago',
  },
  {
    id: 'LEAD-1040',
    name: 'Rohan Kapoor',
    company: 'State Bank of India',
    email: 'rohan.kapoor@sbi.co.in',
    phone: '+91 98330 77812',
    service: 'Indoor & Mall',
    budget: '₹8L – ₹12L',
    status: 'Proposal Sent',
    receivedAt: '3 hrs ago',
  },
  {
    id: 'LEAD-1039',
    name: 'Priya Nair',
    company: 'Rustomjee Developers',
    email: 'priya@rustomjee.com',
    phone: '+91 99208 61490',
    service: 'Digital Marketing',
    budget: '₹5L – ₹8L',
    status: 'Closed',
    receivedAt: 'Yesterday',
  },
  {
    id: 'LEAD-1038',
    name: 'Siddharth Joshi',
    company: 'Sony Pictures Networks',
    email: 'siddharth.j@setindia.com',
    phone: '+91 98672 19544',
    service: 'Events',
    budget: '₹20L+',
    status: 'Contacted',
    receivedAt: '2 days ago',
  },
];

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'BLG-24',
    title: 'Mumbai Metro Line 3: High-Impact Transit Branding Guide 2026',
    slug: 'mumbai-metro-line-3-transit-branding-2026',
    category: 'Outdoor (OOH)',
    author: 'Editorial Team',
    status: 'PUBLISHED',
    views: 4820,
    updatedAt: 'Dec 08, 2026',
  },
  {
    id: 'BLG-23',
    title: 'How Digital Billboards Drive 3.2x Brand Recall on Western Express Highway',
    slug: 'digital-billboards-western-express-highway',
    category: 'DOOH Insights',
    author: 'Aarav Shah',
    status: 'PUBLISHED',
    views: 3190,
    updatedAt: 'Dec 04, 2026',
  },
  {
    id: 'BLG-22',
    title: 'Festive Mall Atrium Activations: Checklist for Retail Brands',
    slug: 'festive-mall-atrium-activations-checklist',
    category: 'Indoor Media',
    author: 'Editorial Team',
    status: 'DRAFT',
    views: 0,
    updatedAt: 'Dec 02, 2026',
  },
  {
    id: 'BLG-21',
    title: 'Integrating OOH Hoardings with Hyperlocal Search Ads',
    slug: 'integrating-ooh-with-hyperlocal-search',
    category: '360° Campaigns',
    author: 'Meera Iyer',
    status: 'DRAFT',
    views: 0,
    updatedAt: 'Nov 28, 2026',
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'JOB-01',
    title: 'Senior OOH Media Planner',
    department: 'Outdoor Operations',
    location: 'Borivali West, Mumbai',
    type: 'Full-time',
    experience: '4–7 yrs',
    salary: '₹9L – ₹13L PA',
    description:
      'Lead site planning, inventory allocation, and client media decks across 40+ Mumbai OOH corridors including Western Express Highway, Metro stations, and Airport zones.',
    applicants: 4,
    status: 'Open',
    postedAt: 'Dec 01, 2026',
  },
  {
    id: 'JOB-02',
    title: 'Client Servicing Executive — Real Estate & BFSI',
    department: 'Client Partnerships',
    location: 'Mumbai',
    type: 'Full-time',
    experience: '2–4 yrs',
    salary: '₹6L – ₹8.5L PA',
    description:
      'Manage end-to-end campaign execution, client reporting, and renewal cycles for marquee BFSI and real estate accounts.',
    applicants: 2,
    status: 'Open',
    postedAt: 'Dec 03, 2026',
  },
  {
    id: 'JOB-03',
    title: 'Performance & SEO Specialist',
    department: 'Digital Marketing',
    location: 'Mumbai (Hybrid)',
    type: 'Full-time',
    experience: '2–5 yrs',
    salary: '₹6.5L – ₹9.5L PA',
    description:
      'Drive organic search growth, keyword strategy, Meta/Google paid campaigns, and lead-generation funnels for Art Media digital clients.',
    applicants: 2,
    status: 'Open',
    postedAt: 'Nov 26, 2026',
  },
  {
    id: 'JOB-04',
    title: 'Event Production Coordinator',
    department: 'Events & Entertainment',
    location: 'Mumbai / Pune',
    type: 'Contract',
    experience: '3–5 yrs',
    salary: '₹5.5L – ₹7.5L PA',
    description:
      'Coordinate B2B exhibitions, stage fabrication, vendor logistics, and on-ground brand activations across Maharashtra.',
    applicants: 1,
    status: 'Paused',
    postedAt: 'Nov 18, 2026',
  },
];

export const CAREER_APPLICANTS: CareerApplicant[] = [
  {
    id: 'APP-201',
    jobId: 'JOB-01',
    jobTitle: 'Senior OOH Media Planner',
    name: 'Ananya Deshmukh',
    email: 'ananya.deshmukh@gmail.com',
    phone: '+91 98204 51290',
    experience: '5 yrs',
    currentCity: 'Andheri West, Mumbai',
    resumeUrl: 'https://cdn.artmediaadvt.com/resumes/ananya-deshmukh-cv.pdf',
    resumeFileName: 'Ananya_Deshmukh_OOH_Planner.pdf',
    coverNote:
      'Led Western Suburbs hoarding and Metro Line 2A transit campaigns for two Tier-1 real estate developers over the last 3 years.',
    status: 'Shortlisted',
    appliedAt: '16 mins ago',
  },
  {
    id: 'APP-202',
    jobId: 'JOB-01',
    jobTitle: 'Senior OOH Media Planner',
    name: 'Siddharth Rao',
    email: 'siddharth.rao@outlook.com',
    phone: '+91 98192 77341',
    experience: '6 yrs',
    currentCity: 'Bandra East, Mumbai',
    resumeUrl: 'https://cdn.artmediaadvt.com/resumes/siddharth-rao-cv.pdf',
    resumeFileName: 'Siddharth_Rao_Media_Strategy.pdf',
    coverNote:
      'Specialized in DOOH programmatic buying, traffic audit metrics, and airport backlit media inventories.',
    status: 'Interview',
    appliedAt: '2 hrs ago',
  },
  {
    id: 'APP-203',
    jobId: 'JOB-03',
    jobTitle: 'Performance & SEO Specialist',
    name: 'Rhea Fernandes',
    email: 'rhea.fernandes@gmail.com',
    phone: '+91 99201 34812',
    experience: '3.5 yrs',
    currentCity: 'Borivali West, Mumbai',
    resumeUrl: 'https://cdn.artmediaadvt.com/resumes/rhea-fernandes-seo.pdf',
    resumeFileName: 'Rhea_Fernandes_SEO_2026.pdf',
    coverNote:
      'Scaled B2B organic impressions by 240% and managed ₹40L+ monthly Google & Meta ad spends.',
    status: 'New',
    appliedAt: '4 hrs ago',
  },
  {
    id: 'APP-204',
    jobId: 'JOB-02',
    jobTitle: 'Client Servicing Executive — Real Estate & BFSI',
    name: 'Kabir Malhotra',
    email: 'kabir.malhotra@yahoo.in',
    phone: '+91 97691 88420',
    experience: '3 yrs',
    currentCity: 'Lower Parel, Mumbai',
    resumeUrl: 'https://cdn.artmediaadvt.com/resumes/kabir-malhotra-cs.pdf',
    resumeFileName: 'Kabir_Malhotra_Client_Servicing.pdf',
    coverNote:
      'Managed BFSI outdoor & branch branding rollouts across MMR with 98% on-time mounting SLA.',
    status: 'New',
    appliedAt: 'Yesterday',
  },
  {
    id: 'APP-205',
    jobId: 'JOB-01',
    jobTitle: 'Senior OOH Media Planner',
    name: 'Nikhil Joshi',
    email: 'nikhil.joshi@gmail.com',
    phone: '+91 98670 11209',
    experience: '4 yrs',
    currentCity: 'Thane West',
    resumeUrl: 'https://cdn.artmediaadvt.com/resumes/nikhil-joshi-cv.pdf',
    resumeFileName: 'Nikhil_Joshi_Resume.pdf',
    coverNote:
      'Handled municipal permissions, vendor negotiations, and highway gantry scheduling across MMR.',
    status: 'New',
    appliedAt: 'Yesterday',
  },
  {
    id: 'APP-206',
    jobId: 'JOB-03',
    jobTitle: 'Performance & SEO Specialist',
    name: 'Tanvi Kulkarni',
    email: 'tanvi.k@gmail.com',
    phone: '+91 98331 60542',
    experience: '4 yrs',
    currentCity: 'Dadar, Mumbai',
    resumeUrl: 'https://cdn.artmediaadvt.com/resumes/tanvi-kulkarni-cv.pdf',
    resumeFileName: 'Tanvi_Kulkarni_Digital.pdf',
    coverNote:
      'Technical SEO, schema markup, and Google Ads lead-gen specialist for consumer & real estate brands.',
    status: 'Hired',
    appliedAt: '3 days ago',
  },
  {
    id: 'APP-207',
    jobId: 'JOB-02',
    jobTitle: 'Client Servicing Executive — Real Estate & BFSI',
    name: 'Aditya Verma',
    email: 'aditya.verma@gmail.com',
    phone: '+91 98924 72015',
    experience: '2.5 yrs',
    currentCity: 'Malad West, Mumbai',
    resumeUrl: 'https://cdn.artmediaadvt.com/resumes/aditya-verma-cv.pdf',
    resumeFileName: 'Aditya_Verma_Account_Exec.pdf',
    coverNote:
      'Experience coordinating multi-location mall atrium & hoarding campaigns for luxury developers.',
    status: 'Shortlisted',
    appliedAt: '4 days ago',
  },
  {
    id: 'APP-208',
    jobId: 'JOB-01',
    jobTitle: 'Senior OOH Media Planner',
    name: 'Pooja Sawant',
    email: 'pooja.sawant@gmail.com',
    phone: '+91 97021 49318',
    experience: '2 yrs',
    currentCity: 'Goregaon East, Mumbai',
    resumeUrl: 'https://cdn.artmediaadvt.com/resumes/pooja-sawant-cv.pdf',
    resumeFileName: 'Pooja_Sawant_CV.pdf',
    coverNote:
      'Media buying assistant looking to step up into senior OOH planning.',
    status: 'Rejected',
    appliedAt: '5 days ago',
  },
  {
    id: 'APP-209',
    jobId: 'JOB-04',
    jobTitle: 'Event Production Coordinator',
    name: 'Vikrant Nair',
    email: 'vikrant.nair@gmail.com',
    phone: '+91 98218 33904',
    experience: '4 yrs',
    currentCity: 'Powai, Mumbai',
    resumeUrl: 'https://cdn.artmediaadvt.com/resumes/vikrant-nair-events.pdf',
    resumeFileName: 'Vikrant_Nair_Events_Prod.pdf',
    coverNote:
      'Executed 20+ corporate conferences and exhibition pavilions in Mumbai and Pune.',
    status: 'Interview',
    appliedAt: '6 days ago',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'USR-01',
    name: 'Raj Mane',
    email: 'raj@artmediaadvt.com',
    role: 'Super Admin',
    status: 'Active',
    lastActive: 'Online now',
  },
  {
    id: 'USR-02',
    name: 'Meera Iyer',
    email: 'meera@artmediaadvt.com',
    role: 'Content Editor',
    status: 'Active',
    lastActive: '14 mins ago',
  },
  {
    id: 'USR-03',
    name: 'Karan Desai',
    email: 'karan@artmediaadvt.com',
    role: 'Sales Lead',
    status: 'Active',
    lastActive: '1 hr ago',
  },
  {
    id: 'USR-04',
    name: 'Sneha Patil',
    email: 'sneha@artmediaadvt.com',
    role: 'HR Manager',
    status: 'Pending',
    lastActive: 'Awaiting approval',
  },
];
