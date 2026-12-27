import "server-only";
import { cache } from "react";
import type { GalleryImage } from "../../../shared/types";
import type { TransitCategory } from "@/components/home/TransitCategoryGallery";
import { publicData, publicApiOrigin } from "./publicContent";

export const galleryImages = cache(async (service?: string) => {
  const api = publicApiOrigin();
  if (!api) return [];

  try {
    const filter = service ? "?service=" + encodeURIComponent(service) : "";
    const data = await publicData<{ images: GalleryImage[] }>("/api/gallery" + filter, { revalidate: 60 });
    return (data?.images ?? []).map(({ imagePath, ...image }) => ({
      ...image,
      imageSrc: api + imagePath,
    }));
  } catch (error) {
    console.error("Gallery images are temporarily unavailable", error);
    return [];
  }
});


export type ManagedImage = GalleryImage & { imageSrc:string; isCover:boolean; positionAt:string };
export type ManagedSection = { id:string; group:string; label:string; images:ManagedImage[]; coverId:string|null };
export const managedGalleries = cache(async (group:string):Promise<ManagedSection[]|null>=>{
  const api=publicApiOrigin();
  if(!api)return null;
  const data=await publicData<{sections: Array<Omit<ManagedSection,'images'> & {images: Array<Omit<ManagedImage,'imageSrc'>>}>}>('/api/gallery/sections?group='+encodeURIComponent(group));
  if(!data?.sections)return null;
  return data.sections.map(section=>({...section,images:section.images.map(photo=>({...photo,imageSrc:api+photo.imagePath}))}));
});
export function managedPhotos(section:ManagedSection) {
  return section.images.map(photo=>({id:photo.id,title:photo.title,imageSrc:photo.imageSrc,imageAlt:photo.imageAlt,caption:photo.summary||photo.title}));
}
export function managedCategory<T extends {id:string;title:string;subtitle:string;coverSrc:string;coverAlt:string;photos:Array<{id:string;title:string;imageSrc:string;imageAlt:string;caption?:string}>}>(category:T,section:ManagedSection|undefined) {
  if(!section)return category;
  const photos=managedPhotos(section);
  const cover=photos.find(p=>p.id===section.coverId)??photos[0];
  return {...category,photos,coverSrc:cover?.imageSrc??'',coverAlt:cover?.imageAlt??category.title};
}
export function managedEvent(section: ManagedSection|undefined, fallback: Array<{id:string;src:string;alt:string;caption?:string}>) {
  return section?section.images.map(photo=>({id:photo.id,src:photo.imageSrc,alt:photo.imageAlt,caption:photo.summary||photo.title})):fallback;
}

// Successful empty responses are intentional; never resurrect archived galleries.
export function managedCategories(fallback:TransitCategory[],sections:ManagedSection[]|null,group:string):TransitCategory[] {
  if(sections===null)return fallback;
  return sections.filter(s=>s.images.length>0).map(s=>{
    const original=fallback.find(c=>s.id===group+":"+c.id);
    const photos=managedPhotos(s);
    const cover=photos.find(p=>p.id===s.coverId)??photos[0];
    return {id:s.id,title:original?.title??s.label,subtitle:original?.subtitle??"",coverSrc:cover.imageSrc,coverAlt:cover.imageAlt,photos};
  });
}
