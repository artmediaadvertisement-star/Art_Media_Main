import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import "./globals.css";
import "./editorial.css";
import "./responsive.css";
import {VisitCounter} from "@/components/layout/VisitCounter";
import { PostHogAnalytics } from "@/components/layout/PostHogAnalytics";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { PageTransition } from "@/components/layout/PageTransition";
import { Preloader } from "@/components/layout/Preloader";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.websiteUrl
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
        url: "/media/hero-poster.webp",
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
    images: ["/media/hero-poster.webp"],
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
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(sessionStorage.getItem("artmedia_preloader_seen")==="1"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.preloader="skip";}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen antialiased"><Preloader /><VisitCounter/><PostHogAnalytics /><SiteHeader /><PageTransition>{children}</PageTransition><SiteFooter /><FloatingActions /></body>
    </html>
  );
}
