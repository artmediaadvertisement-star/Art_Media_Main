"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentPropsWithRef, type ReactNode } from "react";
import NextImage, { type ImageProps } from "next/image";
import { usePathname } from "next/navigation";
import { siteImageKey, type SiteImageOverrides } from "@/services/siteMediaConfig";

const MediaContext = createContext<{overrides:SiteImageOverrides;apiOrigin:string}>({overrides:{},apiOrigin:""});
export function SiteMediaProvider({children,initial,apiOrigin}:{children:ReactNode;initial:SiteImageOverrides;apiOrigin:string}) {
  const [overrides,setOverrides]=useState(initial);
  const pathname=usePathname();
  const lastPath=useRef(pathname);
  // Next layouts persist across navigation. Refresh once when moving to another page,
  // rather than fetching separately for every image. Original assets work offline.
  useEffect(()=>{
    if(lastPath.current===pathname||!apiOrigin)return;
    lastPath.current=pathname;
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),2500);
    fetch(apiOrigin+"/api/site-media",{cache:"no-store",signal:controller.signal})
      .then(r=>r.ok?r.json():null).then(data=>{if(data?.overrides&&!controller.signal.aborted)setOverrides(data.overrides);}).catch(()=>{})
      .finally(()=>clearTimeout(timer));
    return()=>{controller.abort();clearTimeout(timer);};
  },[pathname,apiOrigin]);
  return <MediaContext.Provider value={{overrides,apiOrigin}}>{children}</MediaContext.Provider>;
}

export function useSiteMediaResolver() {
  const {overrides,apiOrigin}=useContext(MediaContext);
  return useCallback((source:string,slot?:string)=>{
    const key=slot||siteImageKey(source);
    const entry=Object.hasOwn(overrides,key)?overrides[key]:undefined;
    return entry&&apiOrigin?{src:apiOrigin+entry.imagePath,alt:entry.alt,replaced:true}:{src:source,alt:null,replaced:false};
  },[overrides,apiOrigin]);
}
export function useSiteImage(source:string,slot?:string) {
  const resolve=useSiteMediaResolver();
  const result=resolve(source,slot);
  const [failed,setFailed]=useState("");
  return {...result,src:failed===result.src&&result.replaced?originalGalleryUrl(source):result.src,
    replaced:result.replaced&&failed!==result.src,fail:()=>setFailed(result.src)};
}
// The gallery route normally serves the chosen replacement; a failed replacement
// must bypass that redirect to recover the original image.
function originalGalleryUrl(source:string) {
  return /^\/api\/gallery\//.test(siteImageKey(source))?source+(source.includes("?")?"&":"?")+"original=1":source;
}
export function ManagedImg({src,alt,slot,onError,srcSet,...props}:ComponentPropsWithRef<"img">&{slot?:string}) {
  const image=useSiteImage(typeof src==="string"?src:"",slot);
  return <img {...props} src={image.src||src} alt={image.replaced&&image.alt!==null?image.alt:alt} srcSet={image.replaced?undefined:srcSet}
    onError={e=>{if(image.replaced)image.fail();else onError?.(e);}}/>;
}
export function ManagedNextImage({src,alt,onError,...props}:ImageProps) {
  const image=useSiteImage(typeof src==="string"?src:"");
  return <NextImage {...props} src={typeof src==="string"?(image.src||src):src} alt={image.replaced&&image.alt!==null?image.alt:alt}
    onError={e=>{if(image.replaced)image.fail();else onError?.(e);}}/>;
}
