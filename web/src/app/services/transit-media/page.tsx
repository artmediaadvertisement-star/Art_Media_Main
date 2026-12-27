import { managedGalleries, managedCategory } from "@/services/galleryContent";
import { PageFrame } from "@/components/layout/PageFrame";
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";
import {
  TransitCategoryGallery,
  type TransitCategory,
} from "@/components/home/TransitCategoryGallery";
import { services } from "@/data/catalogue";

const transitItem = services.find((entry) => entry.slug === "transit-media")!;

const transitCategories: TransitCategory[] = [
  {
    id: "bqs",
    title: "Bus Queue Shelter (BQS)",
    subtitle: "High-visibility roadside bus shelter panels across prime city corridors",
    coverSrc: "/media/transit/transit-06.webp",
    coverAlt: "Bus Queue Shelter (BQS) branding - Hero Xtreme",
    photos: [
      {
        id: "transit-06",
        title: "Bus Shelter - Hero Xtreme 160R",
        imageSrc: "/media/transit/transit-06.webp",
        imageAlt: "Hero Xtreme 160R bus queue shelter branding",
        caption: "Bus Queue Shelter (BQS) - Hero Xtreme 160R campaign",
      },
      {
        id: "transit-12",
        title: "Bus Shelter - Godrej & Vijay Sales",
        imageSrc: "/media/transit/transit-12.webp",
        imageAlt: "Godrej Locks and Vijay Sales bus queue shelter branding",
        caption: "Bus Queue Shelter (BQS) - Godrej Locks & Vijay Sales co-branded shelter",
      },
      {
        id: "transit-37",
        title: "Bus Shelter - Ram Bandhu Masale (Deccan)",
        imageSrc: "/media/transit/transit-37.webp",
        imageAlt: "Ram Bandhu Masale bus queue shelter near Deccan Hardikar Hospital",
        caption: "Bus Queue Shelter (BQS) - Ram Bandhu Masale (Deccan Hardikar Hospital)",
      },
      {
        id: "transit-38",
        title: "Bus Shelter - Domino's Rice Bowls",
        imageSrc: "/media/transit/transit-38.webp",
        imageAlt: "Domino's Rice Bowls bus queue shelter branding",
        caption: "Bus Queue Shelter (BQS) - Domino's Rice Bowls",
      },
      {
        id: "transit-39",
        title: "Bus Shelter - KJ's Trinity Institute",
        imageSrc: "/media/transit/transit-39.webp",
        imageAlt: "KJ's Educational Institute Trinity bus queue shelter branding",
        caption: "Bus Queue Shelter (BQS) - KJ's Educational Institute Trinity",
      },
      {
        id: "transit-40",
        title: "Bus Shelter - Ram Bandhu Masale",
        imageSrc: "/media/transit/transit-40.webp",
        imageAlt: "Ram Bandhu Masale bus queue shelter full panel",
        caption: "Bus Queue Shelter (BQS) - Ram Bandhu Masale",
      },
      {
        id: "transit-41",
        title: "Bus Shelter - New India Assurance",
        imageSrc: "/media/transit/transit-41.webp",
        imageAlt: "The New India Assurance Co. Ltd bus queue shelter branding",
        caption: "Bus Queue Shelter (BQS) - The New India Assurance Co. Ltd",
      },
    ],
  },
  {
    id: "in-flight-media",
    title: "In-Flight Media",
    subtitle: "Cabin bulkhead, skyline overhead bin panels and seatback tray branding",
    coverSrc: "/media/transit/transit-02.webp",
    coverAlt: "In-Flight Media cabin bulkhead branding - Vedanta",
    photos: [
      {
        id: "transit-02",
        title: "Cabin Bulkhead (4 no's) - Vedanta",
        imageSrc: "/media/transit/transit-02.webp",
        imageAlt: "Vedanta aircraft cabin bulkhead advertising panels",
        caption: "In-Flight Media - Cabin Bulkhead branding for Vedanta",
      },
      {
        id: "transit-11",
        title: "Skyline Panels - Panasonic",
        imageSrc: "/media/transit/transit-11.webp",
        imageAlt: "Panasonic Inverter AC in-flight overhead bin panels",
        caption: "In-Flight Media - Skyline / overhead bin panels for Panasonic Inverter AC",
      },
      {
        id: "transit-15",
        title: "Seatback Devices - Danube Elitz",
        imageSrc: "/media/transit/transit-15.webp",
        imageAlt: "Danube Elitz 3 aircraft seat-back tray table ads",
        caption: "In-Flight Media - Seatback tray table branding for Danube Elitz 3",
      },
      {
        id: "transit-31",
        title: "Cabin Bulkhead - Suzlon",
        imageSrc: "/media/transit/transit-31.webp",
        imageAlt: "Suzlon cabin bulkhead aircraft branding",
        caption: "In-Flight Media - Cabin Bulkhead (Suzlon)",
      },
      {
        id: "transit-32",
        title: "Seatback Devices - Air India",
        imageSrc: "/media/transit/transit-32.webp",
        imageAlt: "Air India cabin seatback device branding",
        caption: "In-Flight Media - Seatback Devices (Air India)",
      },
    ],
  },
  {
    id: "mumbai-metro-trains",
    title: "Mumbai Metro Trains",
    subtitle: "Internal door, pillar, wall and external full-train wraps across high-frequency metro routes",
    coverSrc: "/media/transit/transit-16.webp",
    coverAlt: "Mumbai Metro Train Branding (Internal) - Samsung",
    photos: [
      {
        id: "transit-30",
        title: "External Train Wrap - Servo 4T Xtra",
        imageSrc: "/media/transit/transit-30.webp",
        imageAlt: "Servo 4T Xtra external wrap on Mumbai Metro train",
        caption: "Mumbai Metro Train Branding (External) - Servo 4T Xtra",
      },
      {
        id: "transit-45",
        title: "External Train Wrap - The Flash",
        imageSrc: "/media/transit/transit-45.webp",
        imageAlt: "The Flash movie external wrap on Mumbai Metro train",
        caption: "Mumbai Metro Train Branding (External) - The Flash",
      },
      {
        id: "transit-46",
        title: "External Train Wrap - SBI",
        imageSrc: "/media/transit/transit-46.webp",
        imageAlt: "SBI Savings & Current Account external wrap on Mumbai Metro train",
        caption: "Mumbai Metro Train Branding (External) - SBI Savings & Current Account",
      },
      {
        id: "transit-47",
        title: "External Train Wrap - Polycab",
        imageSrc: "/media/transit/transit-47.webp",
        imageAlt: "Polycab external wrap on Mumbai Metro train",
        caption: "Mumbai Metro Train Branding (External) - Polycab",
      },
      {
        id: "transit-16",
        title: "Internal Door Branding - Samsung",
        imageSrc: "/media/transit/transit-16.webp",
        imageAlt: "Samsung Galaxy A55 and A35 5G metro train door wrap",
        caption: "Mumbai Metro Train Branding (Internal) - Samsung Galaxy A55 | A35 5G",
      },
      {
        id: "transit-17",
        title: "Internal Pillar & Panel Wrap - Malabar Gold",
        imageSrc: "/media/transit/transit-17.webp",
        imageAlt: "Malabar Gold & Diamonds metro interior wrap",
        caption: "Mumbai Metro Train Branding (Internal) - Malabar Gold & Diamonds",
      },
      {
        id: "transit-18",
        title: "Internal Wall Branding - Tata Salt Plus",
        imageSrc: "/media/transit/transit-18.webp",
        imageAlt: "Tata Salt Plus metro coach interior wall branding",
        caption: "Mumbai Metro Train Branding (Internal) - Tata Salt Plus coach panels",
      },
    ],
  },
  {
    id: "metro-station-branding",
    title: "Metro Station Branding",
    subtitle: "Elevator, pillar, escalator, AFC gate, brand zone and platform story board branding",
    coverSrc: "/media/transit/transit-22.webp",
    coverAlt: "Metro Station Branding - Garnier platform panels",
    photos: [
      {
        id: "transit-28",
        title: "Elevator Branding",
        imageSrc: "/media/transit/transit-28.webp",
        imageAlt: "Metro station elevator door wrap branding",
        caption: "Mumbai Metro Station Branding - Elevator Branding",
      },
      {
        id: "transit-48",
        title: "PSD Gate Branding on Platforms - RuPay",
        imageSrc: "/media/transit/transit-48.webp",
        imageAlt: "RuPay NCMC Card PSD gate branding on metro platform",
        caption: "Mumbai Metro Station Branding - PSD Gate Branding on Platforms (RuPay)",
      },
      {
        id: "transit-29",
        title: "Platform Story Board - StarLife",
        imageSrc: "/media/transit/transit-29.webp",
        imageAlt: "StarLife illuminated panel at metro station staircase",
        caption: "Mumbai Metro Station Branding - Story Boards Branding (StarLife)",
      },
      {
        id: "transit-22",
        title: "Story Boards / Platform Panels - Garnier",
        imageSrc: "/media/transit/transit-22.webp",
        imageAlt: "Garnier backlit platform story boards at metro station",
        caption: "Mumbai Metro Station Branding - Story Boards Branding (Garnier)",
      },
      {
        id: "transit-21",
        title: "AFC Gate & Brand Zone - Garnier",
        imageSrc: "/media/transit/transit-21.webp",
        imageAlt: "Garnier AFC gate branding and brand zone wall at metro station",
        caption: "Mumbai Metro Station Branding - AFC Gate Branding & Brand Zone (Garnier)",
      },
      {
        id: "transit-20",
        title: "Escalator Branding",
        imageSrc: "/media/transit/transit-20.webp",
        imageAlt: "Metro station escalator side panel branding",
        caption: "Mumbai Metro Station Branding - Escalator Branding",
      },
      {
        id: "transit-19",
        title: "Pillar Branding",
        imageSrc: "/media/transit/transit-19.webp",
        imageAlt: "Metro station pillar wrap branding",
        caption: "Mumbai Metro Station Branding - Pillar Branding",
      },
    ],
  },
  {
    id: "local-trains",
    title: "AC & Non AC Local Trains",
    subtitle: "Internal panels, route maps and external full-train wraps across Mumbai's suburban rail network",
    coverSrc: "/media/transit/transit-27.webp",
    coverAlt: "Mumbai Local Train internal panel - Arun Icecreams",
    photos: [
      {
        id: "transit-27",
        title: "Internal Panel - Arun Icecreams",
        imageSrc: "/media/transit/transit-27.webp",
        imageAlt: "Arun Icecreams internal panel inside AC local train",
        caption: "Mumbai Local Train - Internal Panel (Arun Icecreams)",
      },
      {
        id: "transit-25",
        title: "External AC Train Wrap - Milton Pro Cook",
        imageSrc: "/media/transit/transit-25.webp",
        imageAlt: "Milton Pro Cook full exterior wrap on Western Railway AC local train",
        caption: "AC Local Train - External Full Wrap (Milton Pro Cook)",
      },
      {
        id: "transit-26",
        title: "External Local Train Wrap - Dairy Day",
        imageSrc: "/media/transit/transit-26.webp",
        imageAlt: "Dairy Day exterior panel branding on Central Railway local train",
        caption: "Non AC Local Train - External Panel Branding (Dairy Day)",
      },
      {
        id: "transit-24",
        title: "Internal Panels & Route Map - Milton Pro Cook",
        imageSrc: "/media/transit/transit-24.webp",
        imageAlt: "Milton Pro Cook internal panels and route map inside Mumbai local train",
        caption: "Mumbai Local Train - Internal Panels & Route Map (Milton Pro Cook)",
      },
      {
        id: "transit-23",
        title: "Internal Panel - Bank of Baroda",
        imageSrc: "/media/transit/transit-23.webp",
        imageAlt: "Bank of Baroda internal panel inside Mumbai local train",
        caption: "Mumbai Local Train - Internal Panels & Route Map (Bank of Baroda)",
      },
    ],
  },
  {
    id: "railway-station",
    title: "Railway Station Platform Boards",
    subtitle: "Commuter platform boards, foot over bridge glow signs and 3x5 backlit station pole kiosks",
    coverSrc: "/media/transit/transit-08.webp",
    coverAlt: "Railway Station Platform Boards - Rapido Auto",
    photos: [
      {
        id: "transit-08",
        title: "Platform Boards - Rapido Auto (Mira Road)",
        imageSrc: "/media/transit/transit-08.webp",
        imageAlt: "Rapido Auto railway station platform boards at Mira Road",
        caption: "Railway Station Platform Boards - Rapido Auto at Mira Road Station",
      },
      {
        id: "transit-33",
        title: "FOB Glow Sign Boards - Confirmtkt",
        imageSrc: "/media/transit/transit-33.webp",
        imageAlt: "Confirmtkt glow sign boards on railway foot over bridge",
        caption: "Railway Station Foot Over Bridge Glow Sign Boards - Confirmtkt",
      },
      {
        id: "transit-34",
        title: "FOB Glow Sign Boards - Arena Animation Pune",
        imageSrc: "/media/transit/transit-34.webp",
        imageAlt: "Arena Animation Pune glow sign boards at railway station",
        caption: "Railway Station Foot Over Bridge Glow Sign Boards - Arena Animation Pune",
      },
      {
        id: "transit-35",
        title: "Platform Boards - Night Illumination",
        imageSrc: "/media/transit/transit-35.webp",
        imageAlt: "Illuminated railway station platform boards at night",
        caption: "Railway Station Platform Boards - Night view",
      },
      {
        id: "transit-42",
        title: "Circulating Area Pole Kiosks - Nescafe",
        imageSrc: "/media/transit/transit-42.webp",
        imageAlt: "Nescafe backlit pole kiosks near Pune Metro & Railway Station",
        caption: "Pune Railway Stn and Circulating Area, 3x5 BL Pole Kiosk - Nescafe",
      },
      {
        id: "transit-43",
        title: "Circulating Area Pole Kiosks - Nescafe Row",
        imageSrc: "/media/transit/transit-43.webp",
        imageAlt: "Row of Nescafe pole kiosks outside railway station",
        caption: "Pune Railway Stn and Circulating Area, 3x5 BL Pole Kiosk - Nescafe",
      },
      {
        id: "transit-44",
        title: "Circulating Area Pole Kiosks - Nescafe Corridor",
        imageSrc: "/media/transit/transit-44.webp",
        imageAlt: "Nescafe backlit pole kiosks along busy station corridor",
        caption: "Pune Railway Stn and Circulating Area, 3x5 BL Pole Kiosk - Nescafe",
      },
      {
        id: "transit-36",
        title: "Station Pole Kiosks - Durashine (Night)",
        imageSrc: "/media/transit/transit-36.webp",
        imageAlt: "Durashine backlit pole kiosks at railway station at night",
        caption: "Pune Railway Stn and Circulating Area, 3x5 BL Pole Kiosk - Durashine",
      },
    ],
  },
  {
    id: "bus-branding",
    title: "Bus Branding",
    subtitle: "Solus and combo city bus side, back and full-wrap campaigns",
    coverSrc: "/media/transit/transit-03.webp",
    coverAlt: "City Bus Branding - Hero",
    photos: [
      {
        id: "transit-03",
        title: "Solus Bus Branding - Hero",
        imageSrc: "/media/transit/transit-03.webp",
        imageAlt: "Hero side and rear bus panel branding",
        caption: "Bus Branding - Hero side and rear panel transit campaign",
      },
      {
        id: "transit-04",
        title: "Combo / Full Bus Wrap - TVS Scooty",
        imageSrc: "/media/transit/transit-04.webp",
        imageAlt: "TVS Scooty full bus wrap on TMC city bus",
        caption: "Bus Branding - TVS Scooty full exterior wrap on TMC city bus",
      },
      {
        id: "transit-13",
        title: "AC City Bus Branding - Tata",
        imageSrc: "/media/transit/transit-13.webp",
        imageAlt: "Tata AC bus side and back panel branding",
        caption: "Bus Branding - Tata AC city bus side and rear panel branding",
      },
    ],
  },
  {
    id: "toll-booth",
    title: "Toll Booth",
    subtitle: "Illuminated LED ad poles and high-dwell toll plaza lane networks",
    coverSrc: "/media/transit/transit-05.webp",
    coverAlt: "Toll Booth LED Ad Poles - Art Media Pvt Ltd",
    photos: [
      {
        id: "transit-05",
        title: "Toll Booth, LED, Ad Poles - Art Media Pvt Ltd",
        imageSrc: "/media/transit/transit-05.webp",
        imageAlt: "Art Media Pvt Ltd backlit toll plaza lane displays day and night",
        caption: "Toll Booth LED Ad Poles - day & night illuminated lane displays",
      },
      {
        id: "transit-07",
        title: "Toll Booth, LED, Ad Poles - Tata Motors",
        imageSrc: "/media/transit/transit-07.webp",
        imageAlt: "Tata Motors backlit toll plaza panels day and night",
        caption: "Toll Booth LED Ad Poles - Tata Motors day & night campaign",
      },
    ],
  },
  {
    id: "uber-cabs-branding",
    title: "Uber Cabs Branding",
    subtitle: "4-door external cab fleet wraps for mobile city-wide visibility",
    coverSrc: "/media/transit/transit-01.webp",
    coverAlt: "Uber Cabs Branding (4 Door External) - AngelOne",
    photos: [
      {
        id: "transit-01",
        title: "4 Door External - AngelOne",
        imageSrc: "/media/transit/transit-01.webp",
        imageAlt: "AngelOne cab wrap branding in Mumbai",
        caption: "Uber Cabs Branding (4 Door External) - AngelOne",
      },
      {
        id: "transit-10",
        title: "4 Door External - Orchids International",
        imageSrc: "/media/transit/transit-10.webp",
        imageAlt: "Orchids The International School cab wrap branding",
        caption: "Uber Cabs Branding (4 Door External) - Orchids The International School",
      },
    ],
  },
  {
    id: "airport-media",
    title: "Airport Media",
    subtitle: "Domestic departure boarding gate LED networks and arrival luggage trolleys",
    coverSrc: "/media/transit/transit-09.webp",
    coverAlt: "Airport Media Boarding Gate LED Network - Kurl-on",
    photos: [
      {
        id: "transit-09",
        title: "Domestic Departure Gate LED - Kurl-on",
        imageSrc: "/media/transit/transit-09.webp",
        imageAlt: "Kurl-on digital LED screens at Delhi Airport gates",
        caption: "Airport Media - Domestic Departure Boarding Gate LED Network (Kurl-on)",
      },
      {
        id: "transit-14",
        title: "Trolley Branding - HDFC & Uber",
        imageSrc: "/media/transit/transit-14.webp",
        imageAlt: "HDFC Bank and Uber airport luggage trolley branding",
        caption: "Airport Media - Luggage Trolley Branding (HDFC Bank & Uber)",
      },
    ],
  },
];

export const metadata = {
  title: transitItem.title,
  description: transitItem.intro,
  alternates: { canonical: "/services/transit-media" },
};

export default async function TransitMediaPage() {
  const managed = await managedGalleries("transit-media");
  const visibleCategories = transitCategories.map(category => managedCategory(category, managed?.find(section => section.id === "transit-media:" + category.id))).filter(category => category.photos.length);
  return (
    <PageFrame
      title={transitItem.title}
      intro={transitItem.intro}
      parent={{ label: "Services", href: "/services" }}
      heroImageSrc="/media/transit-banner.webp"
      heroTheme="light"
    >
      <section className="grid grid-cols-1 items-center gap-10 border-b border-slate-200/80 pb-12 pt-4 sm:pb-14 sm:pt-6 lg:grid-cols-12 lg:gap-16 lg:pb-16 lg:pt-8">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
            />
            <span>Our Project Gallery</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0E4D8A] sm:text-4xl lg:text-[2.85rem]">
            Planning your campaign
            <span className="mt-1 block italic text-[#0EA5E9]">
              across transit touchpoints
            </span>
          </h2>
        </div>
        <div className="lg:col-span-6">
          <p className="text-base leading-relaxed text-[#36556d] sm:text-[1.05rem]">
            From railway station boards, commuter platforms, bus shelters and
            transit networks, our transit media solutions help your brand reach
            people on the move - with maximum visibility and impact
          </p>
          <div className="mt-7 [&_a]:!no-underline">
            <ArrowFillButton
              btnText="Plan a campaign"
              href={`/contact?service=${encodeURIComponent(transitItem.title)}`}
              bgColor="#EEF5FC"
              borderColor="#1668B2"
              textColor="#10518C"
              fillBgColor="#1668B2"
              fillTextColor="#FFFFFF"
              hoverFillBgColor="#10518C"
              hoverFillTextColor="#FFFFFF"
              arrowColor="#FFFFFF"
              hoverArrowColor="#FFFFFF"
            />
          </div>
        </div>
      </section>

      <section className="!mt-12 sm:!mt-14 lg:!mt-16">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0E4D8A] sm:text-3xl">
          Explore transit categories
        </h2>
        <p className="mt-2.5 text-sm text-[#36556d] sm:text-base">
          Select any category card below to open its full campaign gallery
        </p>
        <TransitCategoryGallery categories={visibleCategories} />
      </section>
    </PageFrame>
  );
}
