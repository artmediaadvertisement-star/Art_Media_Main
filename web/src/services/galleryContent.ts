import "server-only";
import { cache } from "react";
import type { GalleryImage } from "../../../shared/types";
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
