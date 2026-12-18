import { PageFrame } from "@/components/layout/PageFrame";
import { AwardsGalleryClient } from "@/components/awards/AwardsGalleryClient";

export const metadata = {
  title: "Awards & Recognition",
  description:
    "Explore Art Media Ads (P) Limited's trophies, industry awards, and official media partner recognitions.",
  alternates: { canonical: "/awards-recognition" },
};

export default function Page() {
  return (
    <PageFrame
      title="Awards & Recognition"
      intro="A curated gallery of trophies, honours, and official outdoor media partner recognitions earned across India and internationally."
      heroImageSrc="/media/awards/background-awards.webp"
    >
      <AwardsGalleryClient />
    </PageFrame>
  );
}
