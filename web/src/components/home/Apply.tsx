import { ApplicationForm } from "./ApplicationForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export async function Apply({
  jobId,
  profile,
}: {
  jobId?: string;
  profile?: string;
}) {
  return (
    <section id="apply" className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
      <ScrollReveal className="min-w-0 w-full space-y-4 lg:col-span-5">
        <div className="text-center lg:text-left">
          <h2 className="font-display font-bold tracking-tight text-[#0E4D8A]">
            {profile ? (
              <>
                Apply for this{" "}
                <span className="font-serif-accent font-normal italic text-[#0EA5E9]">
                  role
                </span>
              </>
            ) : (
              <>
                General{" "}
                <span className="font-serif-accent font-normal italic text-[#0EA5E9]">
                  applications
                </span>
              </>
            )}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4B5563] lg:mx-0">
            {profile
              ? `Send us your profile and resume for the ${profile} position. Our recruitment team reviews every application carefully.`
              : "Don’t see an exact match above? We’re always happy to hear from talented planners, designers, sales leads, and production specialists."}
          </p>
        </div>

        <div className="space-y-2.5 rounded-2xl border border-[#DCE6EF] bg-[#F8FAFC] p-5 text-left text-sm text-[#475569]">
          <div className="text-xs font-bold uppercase tracking-wider text-[#1668B2]">
            What to include
          </div>
          <ul className="list-disc space-y-2 pl-4">
            <li>Updated resume in PDF format (up to 3 MB)</li>
            <li>Your education and relevant experience</li>
            <li>A short note on what excites you about Art Media Pvt Ltd</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08} className="min-w-0 w-full lg:col-span-7">
        <ApplicationForm jobId={jobId} profile={profile} />
      </ScrollReveal>
    </section>
  );
}
