import type { NextConfig } from "next";
const redirects = {"/about-us":"/about","/contact-us":"/contact","/outdoor-advertising":"/services/outdoor-media","/indoor-advertising":"/services/indoor-media","/digital-marketing":"/services/digital-marketing","/events-entertainment":"/services/events-entertainment","/projects":"/portfolio"};
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async redirects(){return Object.entries(redirects).map(([source,destination])=>({source,destination,permanent:true}));},
  async headers(){return ["/media/:path*", "/brand/:path*", "/fonts/:path*"].map(source => ({ source, headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] }));}
};
export default nextConfig;
