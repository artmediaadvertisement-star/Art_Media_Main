import type { NextConfig } from "next";
const redirects = {"/about-us":"/about","/contact-us":"/contact","/outdoor-advertising":"/services/outdoor-media","/indoor-advertising":"/services/indoor-media","/digital-marketing":"/services/digital-marketing","/events-entertainment":"/services/events-entertainment","/projects":"/portfolio"};
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async redirects(){return Object.entries(redirects).map(([source,destination])=>({source,destination,permanent:true}));},
  async headers(){return [{source:"/:path*",headers:[{key:"Cache-Control",value:"no-store, max-age=0"}]}];}
};
export default nextConfig;
