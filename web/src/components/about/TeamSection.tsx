"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import { Mail } from "lucide-react";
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
  email: string;
  linkedin?: string;
  image: string;
}

const existingImages = [
  "https://cdn.21st.dev/assets/localized/a15173e6535b3403cf75d3a251b152b66cb158540ae6fe0cef584477d25c296d.png",
  "https://cdn.21st.dev/assets/localized/642c6a86e5fbd3b161614c1493159ed72ba9f28fd64bbd3dac1aaf902841acbb.png",
  "https://cdn.21st.dev/assets/localized/16f617e9aa4511f685dd437418d90bcb53817ed5031cd822d60db98848ad536f.png",
  "https://cdn.21st.dev/assets/localized/90f8eb479a4a56a4da83ebf6be45a9ff73515b0af2cff481f665ea40189a8137.png",
];

const teamData: TeamMember[] = [
  {
    name: "Dr Manoj Mishra",
    role: "Operation Manager",
    email: "manoj@artmediaadvt.com",
    linkedin: "https://www.linkedin.com/in/dr-manoj-k-mishra-993424192/",
    image: existingImages[0],
  },
  {
    name: "Santosh Damankar",
    role: "Sales Head",
    email: "santosh@artmediaadvt.com",
    linkedin: "https://www.linkedin.com/in/santosh-damankar-921567175/",
    image: existingImages[2],
  },
  {
    name: "Vaishali Dhanesha",
    role: "Business Manager",
    email: "vaishalidhanesha07@gmail.com",
    linkedin: "https://www.linkedin.com/in/vaishali-dhanesha-985321171/",
    image: existingImages[1],
  },
  {
    name: "Nisha Sharma",
    role: "Business Manager",
    email: "nisha@artmediaadvt.com",
    linkedin: "https://www.linkedin.com/in/nisha-sharma-505b8436/",
    image: existingImages[1],
  },
  {
    name: "Purinder Jha",
    role: "Business Manager",
    email: "purinder@artmediaadvt.com",
    image: existingImages[3],
  },
  {
    name: "Tushar Darji",
    role: "Sr Accountant",
    email: "artmediaads@gmail.com",
    image: existingImages[0],
  },
  {
    name: "Mamta Tiwari",
    role: "Sr Accountant",
    email: "artmediaads@gmail.com",
    image: existingImages[1],
  },
  {
    name: "Bhumi Biramane",
    role: "Marketing Executive",
    email: "bhumi@artmediaadvt.com",
    linkedin: "https://www.linkedin.com/in/bhumi-biramane-073b89259/",
    image: existingImages[1],
  },
  {
    name: "Purvi Thakkar",
    role: "HOD – Accounts, HR & Administration",
    email: "purvi@artmediaadvt.com",
    linkedin: "https://www.linkedin.com/in/purvi-thakkar-953522240/",
    image: existingImages[1],
  },
  {
    name: "Srinivas Bhuma",
    role: "Operation Leader",
    email: "srinivas@artmediaadvt.com",
    image: existingImages[2],
  },
  {
    name: "Vishal Joshi",
    role: "Brand & Social Media Associate",
    email: "vishaljoshi@artmediaadvt.com",
    linkedin: "https://www.linkedin.com/in/vishaljoshi5388/",
    image: existingImages[3],
  },
  {
    name: "Daksh Sethi",
    role: "Marketing Executive",
    email: "dakshsethi@artmediaadvt.com",
    linkedin: "https://www.linkedin.com/in/dakshsethi6/",
    image: existingImages[0],
  },
];

export function TeamSection() {
  return (
    <section className="relative z-10 !mt-0 bg-white py-10 sm:py-16 lg:py-20">
      <div className="flex w-full flex-col items-center justify-center gap-8 px-5 sm:px-8 md:gap-14 lg:px-12 xl:px-16">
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

        <div className="grid w-full grid-cols-3 gap-2.5 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-6 lg:gap-5">
          {teamData.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ y: 28, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.6,
                delay: (index % 6) * 0.06,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="group flex flex-col items-center justify-start gap-1.5 sm:gap-3"
            >
              <div className="aspect-square w-full overflow-hidden rounded-lg bg-[#F6F8FB] sm:rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <ManagedImg
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  src={member.image}
                  slot={"team:"+member.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="flex w-full flex-col items-center justify-center gap-0.5 text-center sm:gap-1">
                <div className="flex flex-col items-center justify-center gap-0.5">
                  <h3 className="font-display text-[11px] font-bold leading-tight text-[#081A2E] sm:text-base sm:leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-[9px] font-normal leading-tight text-[#4B5563] sm:text-xs sm:leading-snug">
                    {member.role}
                  </p>
                </div>

                <div className="flex items-center gap-0.5 sm:gap-1.5">
                  <a
                    href={`mailto:${member.email}`}
                    aria-label={`Email ${member.name}`}
                    title={member.email}
                    className="rounded-full p-1 text-[#475569] transition-colors hover:bg-[#EEF5FC] hover:text-[#1469b3] sm:p-2"
                  >
                    <Mail size={14} className="sm:h-4 sm:w-4" />
                  </a>
                  {member.linkedin ? (
                    <a
                      href={member.linkedin}
                      aria-label={`${member.name} LinkedIn`}
                      className="rounded-full p-1 text-[#475569] transition-colors hover:bg-[#EEF5FC] hover:text-[#1469b3] sm:p-2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <LinkedinIcon size={14} />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
