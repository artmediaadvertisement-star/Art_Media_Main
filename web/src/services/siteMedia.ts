import "server-only";
import { cache } from "react";
import type { SiteImageOverrides } from "./siteMediaConfig";
import { publicApiOrigin } from "./publicContent";
export const siteMediaOverrides=cache(async():Promise<SiteImageOverrides>=>{
  const origin=(process.env.API_BASE_URL||publicApiOrigin()).replace(/\/$/,"");
  if(!origin)return {};
  try {
    const response=await fetch(origin+"/api/site-media",{cache:"no-store",signal:AbortSignal.timeout(1800)});
    if(response.ok)return (await response.json()).overrides??{};
  }catch{/* Preserve the fast static images if the API is unavailable. */}
  return {};
});
