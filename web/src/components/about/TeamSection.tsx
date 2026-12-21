"use client";

import { Globe } from "lucide-react";
import { motion } from "framer-motion";

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g clipPath="url(#clip-linkedin-team01)">
      <path
        d="M13.633 13.633h-2.37V9.92c0-.885-.017-2.025-1.234-2.025-1.235 0-1.424.965-1.424 1.96v3.778h-2.37V5.998H8.51v1.043h.031a2.5 2.5 0 0 1 2.246-1.233c2.403 0 2.846 1.58 2.846 3.637zM3.56 4.954a1.376 1.376 0 1 1 0-2.751 1.376 1.376 0 0 1 0 2.751m1.185 8.679H2.372V5.998h2.373zM14.815.001H1.18A1.17 1.17 0 0 0 0 1.154v13.691A1.17 1.17 0 0 0 1.18 16h13.635A1.17 1.17 0 0 0 16 14.845V1.153A1.17 1.17 0 0 0 14.815 0"
        fill="currentColor"
      />
    </g>
    <defs>
      <clipPath id="clip-linkedin-team01">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  socials: {
    website: string;
    linkedin: string;
  };
}

const teamData: TeamMember[] = [
  {
    name: "Logan Dang",
    role: "WordPress Developer",
    image:
      "https://cdn.21st.dev/assets/localized/a15173e6535b3403cf75d3a251b152b66cb158540ae6fe0cef584477d25c296d.png",
    socials: {
      website: "#",
      linkedin: "#",
    },
  },
  {
    name: "Ana Belić",
    role: "Social Media Specialist",
    image:
      "https://cdn.21st.dev/assets/localized/642c6a86e5fbd3b161614c1493159ed72ba9f28fd64bbd3dac1aaf902841acbb.png",
    socials: {
      website: "#",
      linkedin: "#",
    },
  },
  {
    name: "Brian Hanley",
    role: "Product Designer",
    image:
      "https://cdn.21st.dev/assets/localized/16f617e9aa4511f685dd437418d90bcb53817ed5031cd822d60db98848ad536f.png",
    socials: {
      website: "#",
      linkedin: "#",
    },
  },
  {
    name: "Darko Stanković",
    role: "UI Designer",
    image:
      "https://cdn.21st.dev/assets/localized/90f8eb479a4a56a4da83ebf6be45a9ff73515b0af2cff481f665ea40189a8137.png",
    socials: {
      website: "#",
      linkedin: "#",
    },
  },
];

export function TeamSection() {
  return (
    <section className="relative z-10 !mt-0 bg-white py-10 sm:py-16 lg:py-20">
      <div className="page-width flex flex-col items-center justify-center gap-8 md:gap-14">
        <motion.div
          initial={{ y: -32, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{
            duration: 0.75,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          className="mx-auto flex max-w-xl flex-col items-center justify-center gap-3 text-center sm:gap-4"
        >
          <span className="inline-flex items-center rounded-full border border-[#DCE6EF] bg-[#EEF5FC]/70 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#1469b3]">
            Team
          </span>
          <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#081A2E] sm:text-3xl md:text-5xl">
            Meet the creative minds behind our{" "}
            <span className="italic text-[#1469b3]">success</span>
          </h2>
        </motion.div>

        <div className="grid w-full grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {teamData.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ y: 36, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.75,
                delay: index * 0.1,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="group flex flex-col items-center justify-center gap-3 sm:gap-5"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F6F8FB] sm:rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="h-full w-full object-cover object-top transition-all duration-300 group-hover:grayscale"
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="flex w-full flex-col items-center justify-center gap-2 text-center sm:gap-3">
                <div className="flex flex-col items-center justify-center gap-0.5 sm:gap-1">
                  <h3 className="font-display text-base font-bold text-[#081A2E] sm:text-xl">
                    {member.name}
                  </h3>
                  <p className="text-xs font-normal text-[#4B5563] sm:text-sm">
                    {member.role}
                  </p>
                </div>

                <div className="flex gap-2">
                  <a
                    href={member.socials.website}
                    aria-label={`${member.name} website`}
                    className="rounded-full p-2 text-[#475569] transition-colors hover:bg-[#EEF5FC] hover:text-[#1469b3]"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Globe size={16} />
                  </a>
                  <a
                    href={member.socials.linkedin}
                    aria-label={`${member.name} LinkedIn`}
                    className="rounded-full p-2 text-[#475569] transition-colors hover:bg-[#EEF5FC] hover:text-[#1469b3]"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkedinIcon size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
