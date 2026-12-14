import { ApplicationForm } from "./ApplicationForm";
import { publicData } from "@/services/publicContent";

export async function Apply({
  jobId,
  profile,
}: {
  jobId?: string;
  profile?: string;
}) {
  const form = process.env.CAREERS_FORM_URL;
  const settings = await publicData<{ pdfUpload: boolean }>(
    "/api/careers/settings"
  ).catch(() => null);

  const hasExternalForm =
    form && /^https:\/\/(?:docs\.google\.com\/forms\/|forms\.gle\/)/.test(form);

  return (
    <section id="apply" className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-4 lg:col-span-5">
        <h2 className="font-display font-bold tracking-tight text-[#0A0A0A]">
          {profile ? (
            <>
              Apply for this{" "}
              <span className="font-serif-accent font-normal italic text-[#1668B2]">
                role
              </span>
            </>
          ) : (
            <>
              General{" "}
              <span className="font-serif-accent font-normal italic text-[#1668B2]">
                applications
              </span>
            </>
          )}
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
          {profile
            ? `Send us your profile and resume for the ${profile} position. Our recruitment team reviews every application carefully.`
            : "Don’t see an exact match above? We’re always happy to hear from talented planners, designers, sales leads, and production specialists."}
        </p>

        <div className="space-y-2.5 rounded-2xl border border-[#DCE6EF] bg-[#F8FAFC] p-5 text-sm text-[#475569]">
          <div className="text-xs font-bold uppercase tracking-wider text-[#1668B2]">
            What to include
          </div>
          <ul className="space-y-2 pl-4 list-disc">
            <li>Updated resume in PDF format (up to 3 MB) or a shareable link</li>
            <li>Your education and relevant experience</li>
            <li>A short note on what excites you about Art Media</li>
          </ul>
        </div>
      </div>

      <div className="lg:col-span-7">
        {hasExternalForm ? (
          <div className="rounded-3xl border border-[#DCE6EF] bg-white p-8 shadow-sm">
            <p className="text-sm text-[#4B5563]">
              Submit your details and CV through our recruitment form.
            </p>
            <a className="action-link mt-4" href={form}>
              Open application form ↗
            </a>
          </div>
        ) : (
          <ApplicationForm
            jobId={jobId}
            profile={profile}
            allowPdf={Boolean(settings?.pdfUpload)}
          />
        )}
      </div>
    </section>
  );
}
