import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { AboutMotion } from "./AboutMotion";
import styles from "./about.module.css";

const description =
  "Meet Sunil Sethi, founder of Art Media, and learn how the Mumbai agency plans and delivers outdoor media, events and entertainment campaigns.";

export const metadata: Metadata = {
  title: "About Art Media | Our Story & Team",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Art Media | Our Story & Team",
    description,
    images: [{ url: "/media/about/mumbai-roadside-campaign.webp", alt: "Roadside campaign in Mumbai" }],
  },
};

const disciplines = [
  {
    title: "Outdoor media",
    role: "Site planning & operations",
    detail: "Choose placements around where audiences travel, then coordinate production and installation.",
    image: "/media/about/mumbai-roadside-campaign.webp",
    alt: "Roadside billboard above traffic in Mumbai",
  },
  {
    title: "Campaign planning",
    role: "Strategy & client partnerships",
    detail: "Turn a brief into an audience, location and format plan that the teams can deliver.",
    image: "/media/about/campaign-planning.webp",
    alt: "Illustrative photo of colleagues reviewing a campaign plan",
    credit: { name: "Cherrydeck", url: "https://unsplash.com/photos/UpsEF48wAgk" },
  },
  {
    title: "Events & entertainment",
    role: "Production & experiences",
    detail: "Bring campaigns into venues, from planning the experience to coordinating the live event.",
    image: "/media/about/event-production.webp",
    alt: "Illustrative photo of a live audience under red stage lights",
    credit: { name: "Vivek Arya", url: "https://unsplash.com/photos/g87_5xhM-TY" },
  },
];

export default function AboutPage() {
  return (
    <main id="about-art-media" className={styles.page}>
      <AboutMotion rootId="about-art-media" />
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.wrap}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>About Art Media</p>
              <h1 id="about-title">Built for <em>the real world.</em></h1>
              <p>We help brands show up where life happens, from Mumbai’s busiest roads to the events that bring people together.</p>
              <a className={styles.textLink} href="#our-story">Explore our story <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
            <figure className={styles.heroFigure}>
              <div className={styles.heroPhoto}>
                <Image
                  fill
                  preload
                  sizes="(max-width: 760px) 100vw, 55vw"
                  src="/media/about/mumbai-roadside-campaign.webp"
                  alt="A Tata Sierra billboard along a busy Mumbai road"
                />
              </div>
              <figcaption><span>From the Art Media portfolio</span><span>Mumbai, India</span></figcaption>
            </figure>
          </div>
          <div className={styles.heroFoot}>
            <span>Founded in <strong>1997</strong></span>
            <a href="#our-team">Meet the team <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section id="our-story" className={styles.story} aria-labelledby="founder-title">
        <div className={`${styles.wrap} ${styles.storyGrid}`}>
          <figure data-about-reveal className={styles.founder}>
            <div className={styles.founderPhoto}>
              <Image
                fill
                sizes="(max-width: 760px) 100vw, 44vw"
                src="/media/about/sunil-sethi-founder.webp"
                alt="Portrait of Sunil Sethi"
              />
            </div>
            <figcaption><strong>Sunil Sethi</strong><span>Founder, Art Media</span></figcaption>
          </figure>
          <div data-about-reveal className={styles.storyCopy}>
            <p className={styles.eyebrow}>Our founder</p>
            <h2 id="founder-title">It started with a Mumbai hoarding.</h2>
            <p>Sunil Sethi founded Art Media in 1997 to help brands reach people on their everyday journeys. His understanding of outdoor media and willingness to try new formats helped shape the company’s growth.</p>
            <p>Under his leadership, Art Media expanded its outdoor network and grew into events and entertainment. His focus on lasting partnerships continues to guide the work we do today.</p>
            <Link className={styles.textLink} href="/portfolio">See our work <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section id="our-team" className={styles.team} aria-labelledby="team-title">
        <div className={styles.wrap}>
          <div data-about-reveal className={styles.teamHeading}>
            <p className={styles.eyebrow}>Our team</p>
            <h2 id="team-title">The people behind the work.</h2>
          </div>
          <div className={styles.teamGrid}>
            <article data-about-reveal className={styles.teamCard}>
              <div className={`${styles.teamPhoto} ${styles.familyPhoto}`}>
                <Image fill sizes="(max-width: 760px) 50vw, 25vw" src="/media/about/sethi-family.webp" alt="Sunil Sethi’s son at an event" />
              </div>
              <p className={styles.cardLabel}>The Sethi family</p>
              <h3>Next generation</h3>
              <p>Sunil Sethi’s son.</p>
            </article>
            {disciplines.map((discipline) => (
              <article data-about-reveal className={styles.teamCard} key={discipline.title}>
                <div className={styles.teamPhoto}>
                  <Image fill sizes="(max-width: 760px) 50vw, 25vw" src={discipline.image} alt={discipline.alt} />
                </div>
                <p className={styles.cardLabel}>{discipline.role}</p>
                <h3>{discipline.title}</h3>
                <p>{discipline.detail}</p>
              </article>
            ))}
          </div>
          <p data-about-reveal className={styles.photoCredit}>
            Illustrative photography by {disciplines.filter((item) => item.credit).map(({ credit }, index) =>
              credit && <span key={credit.url}>{index > 0 ? " and " : ""}<a href={credit.url}>{credit.name}</a></span>
            )}.
          </p>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="about-contact-title">
        <div data-about-reveal className={`${styles.wrap} ${styles.contactGrid}`}>
          <div>
            <h2 id="about-contact-title">Let’s plan your next campaign.</h2>
            <div className={styles.contactLinks}>
              <Link href="/csr">Community work</Link>
              <Link href="/awards-recognition">Industry recognition</Link>
              <Link href="/careers">Careers</Link>
            </div>
          </div>
          <Link href="/contact" className={styles.contactButton}>Talk to our team <ArrowRight size={19} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
