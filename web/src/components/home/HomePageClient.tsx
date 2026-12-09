import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { FaqSection } from "@/components/home/FaqSection";
import { portfolio } from "@/data/portfolio";

const solutions = [
  ["Outdoor media", "Hoardings, gantries, street furniture and digital screens.", "outdoor-media"],
  ["Indoor media", "Advertising in malls, workplaces and hospitality venues.", "indoor-media"],
  ["Digital marketing", "Search, social media and performance campaigns.", "digital-marketing"],
  ["Events & entertainment", "Brand activations, launches and sponsorships.", "events-entertainment"],
];

export function HomePageClient() {
  return (
    <main className="home-editorial">
      <HeroSection />
      <section className="page-width home-block" aria-labelledby="featured-campaigns">
        <div className="home-section-head">
          <h2 id="featured-campaigns">Media in the field</h2>
          <Link className="editorial-link" href="/portfolio">View portfolio <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="home-work">
          {portfolio.slice(0, 3).map((photo) => (
            <Link key={photo.id} href={`/portfolio/${photo.id}`} className="work-placement">
              <div className="work-image">
                <Image src={photo.imageSrc} alt={photo.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1200px) 55vw, 640px" />
              </div>
              <h3>{photo.title}</h3>
              <p>{photo.categoryLabel}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-services" aria-labelledby="home-solutions">
        <div className="page-width home-block home-split">
          <div>
            <h2 id="home-solutions">Advertising services</h2>
            <Link className="editorial-link" href="/services">All services <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <ul className="editorial-rows">
            {solutions.map(([title, formats, slug]) => (
              <li key={slug}><Link href={`/services/${slug}`}><span><strong>{title}</strong><span>{formats}</span></span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-width home-block home-split" aria-labelledby="home-about">
        <h2 id="home-about">Mumbai media owners since 1997</h2>
        <div>
          <p className="home-intro">Art Media Ads owns outdoor media in Mumbai and plans and runs campaigns across India. Our team handles media selection, production and installation.</p>
          <Link className="editorial-link" href="/about">About Art Media <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
      <FaqSection />
      <section className="home-contact">
        <div className="page-width home-section-head">
          <h2>Planning your next campaign?</h2>
          <Link className="action-link" href="/contact">Send a campaign brief</Link>
        </div>
      </section>
    </main>
  );
}
