import type { Metadata } from "next";
import { Instrument_Serif, Manrope, Syne } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: `${siteConfig.companyName} | Elevate Your Brand's Visibility`,
    template: `%s | ${siteConfig.companyName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Art Media Ads",
    "Art Media Ads Pvt Ltd",
    "Outdoor Advertising Mumbai",
    "OOH Advertising India",
    "Hoardings Gantries Bus Shelters",
    "Indoor Advertising",
    "Digital Marketing Agency Mumbai",
    "Events and Entertainment India",
    "360 Advertising Agency",
  ],
  openGraph: {
    title: `${siteConfig.companyName} | Elevate Your Brand's Visibility`,
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.companyName,
    images: [
      {
        url: "/media/hero-poster.jpg",
        width: 1920,
        height: 823,
        alt: "Art Media Ads (P) Limited — Elevate Your Brand's Visibility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.companyName} | Elevate Your Brand's Visibility`,
    description: siteConfig.description,
    images: ["/media/hero-poster.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${instrumentSerif.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
