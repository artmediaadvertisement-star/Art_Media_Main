"use client";

import { useState, useRef, type FormEvent } from "react";
import { Building2, CheckCircle2, Loader2, MapPin, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { submitCampaignInquiry } from "@/services/inquiryService";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ErrorState } from "@/components/ui/StateDisplay";
import type {
  ContactInquiryResponse,
  DealPreference,
  SolutionVerticalId,
} from "@/types/site";

interface ContactSectionProps {
  selectedVertical: SolutionVerticalId | "integrated-360";
  onVerticalChange: (vertical: SolutionVerticalId | "integrated-360") => void;
}

export function ContactSection({
  selectedVertical,
  onVerticalChange,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dealPreference, setDealPreference] =
    useState<DealPreference>("standard");
  const [cityOrMarket, setCityOrMarket] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ContactInquiryResponse | null>(null);

  const previous = useRef({fingerprint:"",id:""});
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please complete your name, business email, and campaign brief.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        fullName: fullName.trim(),
        companyName: companyName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        vertical: selectedVertical,
        dealPreference,
        cityOrMarket: cityOrMarket.trim(),
        message: message.trim(),
      };
      const fingerprint=JSON.stringify(payload);
      if(previous.current.fingerprint!==fingerprint)previous.current={fingerprint,id:crypto.randomUUID()};
      const response=await submitCampaignInquiry(payload,previous.current.id);
      setResult(response);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to submit inquiry right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    previous.current={fingerprint:"",id:""};
    setFullName("");
    setCompanyName("");
    setEmail("");
    setPhone("");
    setCityOrMarket("");
    setMessage("");
    setResult(null);
    setErrorMsg(null);
  };

  return (
    <section id="contact" className="bg-white pt-16 pb-10 sm:pt-20 sm:pb-12 lg:pt-24 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left corporate brief */}
          <div className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow="Contact Art Media"
              title="Start Your Next"
              accentWord="Campaign"
              description="Share your target markets, preferred advertising vertical, and campaign dates. Our Mumbai planning team prepares tailored availability and commercial structures."
            />

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-[#EEF5FC]/70 p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1668B2] text-white">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0A0A0A]">
                    {siteConfig.companyName}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4B5563]">
                    Established {siteConfig.establishedYear} · Founder: {siteConfig.founder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-slate-200/80 pt-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1668B2]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                    Headquarters
                  </h4>
                  <p className="mt-0.5 text-sm text-[#4B5563]">
                    {siteConfig.officeAddress}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#1668B2]">
                    <a
                      href={`tel:${siteConfig.contactPhone.replace(/[^\d+]/g, "")}`}
                      className="hover:underline"
                    >
                      {siteConfig.contactPhone}
                    </a>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="hover:underline"
                    >
                      {siteConfig.contactEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-6 sm:p-8">
              {result ? (
                <div className="space-y-5 rounded-xl border border-emerald-200 bg-white p-6 text-center sm:p-8">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                      Reference: {result.referenceId}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#0A0A0A]">
                      Inquiry Logged
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {result.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center rounded-full bg-[#1668B2] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#10518C]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {errorMsg ? (
                    <ErrorState
                      title="Please Check Your Details"
                      description={errorMsg}
                    />
                  ) : null}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-slate-400 focus:border-[#1668B2] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-company"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                      >
                        Company / Brand
                      </label>
                      <input
                        id="inquiry-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Organization name"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-slate-400 focus:border-[#1668B2] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                      >
                        Business Email *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-slate-400 focus:border-[#1668B2] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-slate-400 focus:border-[#1668B2] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="inquiry-vertical"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                      >
                        Solution Vertical
                      </label>
                      <select
                        id="inquiry-vertical"
                        value={selectedVertical}
                        onChange={(e) =>
                          onVerticalChange(
                            e.target.value as SolutionVerticalId | "integrated-360"
                          )
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0A0A0A] focus:border-[#1668B2] focus:outline-none"
                      >
                        <option value="outdoor-advertising">
                          Outdoor Advertising (OOH)
                        </option>
                        <option value="indoor-advertising">
                          Indoor Advertising
                        </option>
                        <option value="digital-marketing">Digital Marketing</option>
                        <option value="events-entertainment">
                          Events &amp; Entertainment
                        </option>
                        <option value="integrated-360">
                          Integrated 360° Campaign
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-deal"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                      >
                        Deal Structure
                      </label>
                      <select
                        id="inquiry-deal"
                        value={dealPreference}
                        onChange={(e) =>
                          setDealPreference(e.target.value as DealPreference)
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0A0A0A] focus:border-[#1668B2] focus:outline-none"
                      >
                        <option value="standard">Standard Media Plan</option>
                        <option value="package-deal">Customized Package Deal</option>
                        <option value="barter-deal">Barter Deal</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-market"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                      >
                        Target City / Market
                      </label>
                      <input
                        id="inquiry-market"
                        type="text"
                        value={cityOrMarket}
                        onChange={(e) => setCityOrMarket(e.target.value)}
                        placeholder="e.g., Mumbai, Pan-India"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0A0A0A] placeholder:text-slate-400 focus:border-[#1668B2] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                    >
                      Campaign Brief &amp; Timeline *
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share preferred media formats (hoardings, gantries, transit, digital, events), target launch dates, and objectives..."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-slate-400 focus:border-[#1668B2] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#4B5563]">
                      Your details are used to respond to this inquiry. <a href="/privacy-policy" className="underline">Privacy policy</a>
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1668B2] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#10518C] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {submitting ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Request Proposal
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
