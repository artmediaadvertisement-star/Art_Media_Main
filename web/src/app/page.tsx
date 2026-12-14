import { HomePageClient } from "@/components/home/HomePageClient";
import { JsonLd } from "@/components/seo/JsonLd";

import { galleryImages } from "@/services/galleryContent";

export default async function HomePage() {
  const photos = await galleryImages();
  const examples = (slug: string) => photos.filter(photo => photo.services.includes(slug)).slice(0, 3);
  return (
    <>
      <JsonLd />
      <HomePageClient solutionPhotos={{
        "outdoor-advertising": examples("outdoor-media"),
        "indoor-advertising": examples("indoor-media"),
        "digital-marketing": examples("digital-marketing"),
        "events-entertainment": examples("events-entertainment"),
      }} />
    </>
  );
}
