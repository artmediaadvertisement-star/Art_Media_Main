import { ManagedImg } from "@/components/media/ManagedMedia";
import Link from "next/link";

type Placement = {
  id: string;
  title: string;
  categoryLabel: string;
  imageSrc: string;
  imageAlt: string;
};

export function PlacementCards({ photos }: { photos: Placement[] }) {
  return (
    <div className="content-grid">
      {photos.map(photo => (
        <Link href={"/projects/" + photo.id} className="content-card" key={photo.id}>
          <ManagedImg loading="lazy" width="640" height="400" src={photo.imageSrc} alt={photo.imageAlt} />
          <small>{photo.categoryLabel}</small>
          <h3>{photo.title}</h3>
        </Link>
      ))}
    </div>
  );
}
