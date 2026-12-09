import { mediaFormats } from "./home";

const suppliedPhotos = [
  {
    "id": "evening-junction-film",
    "title": "Film campaign at an illuminated junction",
    "description": "A large illuminated film advert rises above a junction with moving evening traffic.",
    "category": "digital",
    "industry": "Entertainment"
  },
  {
    "id": "daytime-junction-retail",
    "title": "Daylight campaign at a junction",
    "description": "A roadside advertising display faces the afternoon traffic at a busy junction.",
    "category": "roadside",
    "industry": ""
  },
  {
    "id": "urban-roadside-day",
    "title": "Roadside panels during the day",
    "description": "Roadside advertising panels are visible across multiple lanes beside a commercial building.",
    "category": "roadside",
    "industry": ""
  },
  {
    "id": "commercial-street-evening",
    "title": "Commercial street after dark",
    "description": "An illuminated campaign display sits above shops on a busy commercial street.",
    "category": "digital",
    "industry": ""
  },
  {
    "id": "red-hoarding-day",
    "title": "Daytime arterial hoarding",
    "description": "A red roadside hoarding stands above cars and autorickshaws on a wide arterial road.",
    "category": "roadside",
    "industry": ""
  },
  {
    "id": "roadside-panel-street-level",
    "title": "Street-level roadside panel",
    "description": "An advertising panel faces pedestrians and slow-moving traffic along a tree-lined road.",
    "category": "street",
    "industry": ""
  },
  {
    "id": "junction-screen-day",
    "title": "Junction display in daylight",
    "description": "A digital screen faces a rain-wet road beside a commercial building during the day.",
    "category": "digital",
    "industry": ""
  },
  {
    "id": "junction-screen-night",
    "title": "Junction display after dark",
    "description": "A bright digital screen stands above evening traffic with the campaign visible at distance.",
    "category": "digital",
    "industry": ""
  },
  {
    "id": "midday-market-corridor",
    "title": "Hoarding on a market corridor",
    "description": "An outdoor advertising display faces autorickshaws and cars in a mixed commercial corridor.",
    "category": "roadside",
    "industry": ""
  }
] as const;

const formatLabels = { roadside: "Roadside", street: "Street furniture", digital: "Digital outdoor" };

const campaignPhotos = process.env.NEXT_PUBLIC_INCLUDE_CAMPAIGN_PHOTOS === "true" ? suppliedPhotos : [];

export const portfolio = [
  ...campaignPhotos.map(photo => ({
    id: photo.id,
    title: photo.title,
    summary: photo.description,
    category: photo.category,
    categoryLabel: formatLabels[photo.category],
    imageSrc: "/media/portfolio/" + photo.id + ".webp",
    imageAlt: photo.description,
    industry: photo.industry,
  })),
  ...mediaFormats.map(photo => ({ ...photo, industry: "" })),
];
