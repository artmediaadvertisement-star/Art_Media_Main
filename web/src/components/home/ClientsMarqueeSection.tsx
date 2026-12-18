"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";

interface ClientLogoItem {
  id: string;
  name: string;
  src: string;
}

const rowOneClients: ClientLogoItem[] = [
  { id: "bank-of-baroda", name: "Bank of Baroda", src: "/media/ampl-logos/bank-of-baroda-logo.webp" },
  { id: "hdfc-mutual-fund", name: "HDFC Mutual Fund", src: "/media/ampl-logos/hdfc-mutual-fund.webp" },
  { id: "icici-bank", name: "ICICI Bank", src: "/media/ampl-logos/icici-bank-logo-svg.webp" },
  { id: "idbi-bank", name: "IDBI Bank", src: "/media/ampl-logos/idbi-bank-logo.webp" },
  { id: "kotak", name: "Kotak", src: "/media/ampl-logos/kotak.png" },
  { id: "lic", name: "LIC", src: "/media/ampl-logos/lic-logo.webp" },
  { id: "new-india-assurance", name: "New India Assurance", src: "/media/ampl-logos/new-india-assurance-svg.webp" },
  { id: "ppfas", name: "PPFAS", src: "/media/ampl-logos/ppfas.png" },
  { id: "pnb", name: "Punjab National Bank", src: "/media/ampl-logos/punjab-national-bank-new-logo-svg.webp" },
  { id: "amul", name: "Amul", src: "/media/ampl-logos/amul.png" },
  { id: "mcdowells", name: "McDowell's", src: "/media/ampl-logos/mcdowell-s.webp" },
];

const rowTwoClients: ClientLogoItem[] = [
  { id: "mother-dairy", name: "Mother Dairy", src: "/media/ampl-logos/mother-dairy.webp" },
  { id: "parle", name: "Parle", src: "/media/ampl-logos/parle.webp" },
  { id: "hm-lifestyle", name: "Partner Brand", src: "/media/ampl-logos/images.png" },
  { id: "nike", name: "Nike", src: "/media/ampl-logos/nike-logo.webp" },
  { id: "tata", name: "Tata", src: "/media/ampl-logos/tata-logo.png" },
  { id: "under-armour", name: "Under Armour", src: "/media/ampl-logos/under-armour-logo-svg.webp" },
  { id: "disney-hotstar", name: "Disney+ Hotstar", src: "/media/ampl-logos/disney-hotstar.webp" },
  { id: "iifa", name: "IIFA", src: "/media/ampl-logos/iifa.webp" },
  { id: "sony", name: "Sony", src: "/media/ampl-logos/sony-logo.png" },
  { id: "zee", name: "Zee", src: "/media/ampl-logos/zee.webp" },
  { id: "house-of-hiranandani", name: "House of Hiranandani", src: "/media/ampl-logos/house-of-hiranandani.png" },
];

const rowThreeClients: ClientLogoItem[] = [
  { id: "kalpataru-shrishti", name: "Kalpataru Shrishti", src: "/media/ampl-logos/kalpataru-shrishti.webp" },
  { id: "oberoi-realty", name: "Oberoi Realty", src: "/media/ampl-logos/oberoi-realty.webp" },
  { id: "raheja-universal", name: "Raheja Universal", src: "/media/ampl-logos/raheja-universal-pvt-ltd.png" },
  { id: "rustomjee-reserve", name: "Rustomjee Reserve", src: "/media/ampl-logos/rustomjee-reserve.png" },
  { id: "jio", name: "Jio", src: "/media/ampl-logos/jio.webp" },
  { id: "vi", name: "Vi", src: "/media/ampl-logos/vi-new-logo-1024x1024.webp" },
  { id: "bookmyshow", name: "BookMyShow", src: "/media/ampl-logos/bookmyshow-logoid.png" },
  { id: "emirates", name: "Emirates", src: "/media/ampl-logos/emirates-logo-svg.webp" },
  { id: "makemytrip", name: "MakeMyTrip", src: "/media/ampl-logos/makemytrip-logo-svg.webp" },
  { id: "south-african-tourism", name: "South African Tourism", src: "/media/ampl-logos/south-african-tourism-logo.svg" },
];

function MarqueeRow({
  clients,
  direction,
}: {
  clients: ClientLogoItem[];
  direction: "left" | "right";
}) {
  return (
    <div className="clients-marquee group flex w-full overflow-hidden py-1.5">
      <div
        className={`flex w-max items-center gap-4 px-2 ${
          direction === "left"
            ? "clients-marquee-left"
            : "clients-marquee-right"
        }`}
      >
        {[...clients, ...clients].map((client, index) => (
          <div
            key={`${client.id}-${index}`}
            aria-hidden={index >= clients.length || undefined}
            className="flex h-16 shrink-0 items-center justify-center px-5 sm:px-7"
          >
            <img
              src={client.src}
              alt={client.name}
              loading="lazy"
              draggable={false}
              className="max-h-12 w-auto max-w-[140px] object-contain mix-blend-multiply select-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClientsMarqueeSection() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="relative overflow-hidden bg-white py-8 sm:py-10 lg:py-12"
    >
      <style>{`
        @keyframes clientsMarqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes clientsMarqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .clients-marquee-left {
          animation: clientsMarqueeLeft 55s linear infinite;
        }
        .clients-marquee-right {
          animation: clientsMarqueeRight 55s linear infinite;
        }
        .clients-marquee:hover .clients-marquee-left,
        .clients-marquee:hover .clients-marquee-right {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .clients-marquee-left,
          .clients-marquee-right {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Our Esteemed Clients"
          title="Trusted by Leading"
          accentWord="Brands"
          description="A diverse portfolio across retail, real estate, lifestyle, entertainment and more."
        />
      </div>

      <div className="mt-10 space-y-4">
        <MarqueeRow clients={rowOneClients} direction="left" />
        <MarqueeRow clients={rowTwoClients} direction="right" />
        <MarqueeRow clients={rowThreeClients} direction="left" />
      </div>
    </section>
  );
}
