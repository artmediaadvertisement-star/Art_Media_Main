"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import { useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clapperboard,
  Layers,
  Loader2,
  MapPin,
  Send,
  Smartphone,
  Users,
} from "lucide-react";
import { postJson } from "@/services/apiClient";
import { SubmissionReference } from "./SubmissionReference";

type Mode = "inquiry" | "meeting" | "application";
type Step = 1 | 2 | 3;

interface ServiceTile {
  id: string;
  title: string;
  description: string;
  icon: "ooh" | "digital" | "entertainment" | "events";
  image: string;
}

const SERVICE_TILES: ServiceTile[] = [
  {
    id: "ooh-dooh",
    title: "OOH & DOOH",
    description:
      "Billboards, outdoor media, transit and digital outdoor advertising.",
    icon: "ooh",
    image: "/media/service-ooh.webp",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description: "SMM, SEO, Content Production, Consulting",
    icon: "digital",
    image: "/media/service-digital.webp",
  },
  {
    id: "entertainment-marketing",
    title: "Entertainment Marketing",
    description: "Podcast, Interview, Film promotions, OTT campaigns",
    icon: "entertainment",
    image: "/media/service-entertainment.webp",
  },
  {
    id: "events-experiences",
    title: "Events & Experiences",
    description: "Corporate events, brand activations and Media partnership",
    icon: "events",
    image: "/media/service-events.webp",
  },
];

const QUICK_MARKETS = ["Mumbai", "Maharashtra", "Delhi NCR", "Pan-India"];

const STEPS: { id: Step; label: string }[] = [
  { id: 1, label: "Services" },
  { id: 2, label: "Brief" },
  { id: 3, label: "Contact" },
];

function BillboardIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="10" rx="1.5" />
      <path d="M12 14v6" />
      <path d="M8.5 20h7" />
      <path d="M7 4V2.5M17 4V2.5" />
      <path d="M7 9h10" />
    </svg>
  );
}

function ServiceIcon({ icon, className }: { icon: ServiceTile["icon"]; className?: string }) {
  switch (icon) {
    case "ooh":
      return <BillboardIcon className={className} />;
    case "digital":
      return <Smartphone className={className} aria-hidden="true" />;
    case "entertainment":
      return <Clapperboard className={className} aria-hidden="true" />;
    case "events":
      return <Users className={className} aria-hidden="true" />;
  }
}

function resolveInitialServices(service: string): string[] {
  const normalized = service.trim().toLowerCase();
  if (!normalized) return [];
  if (normalized.includes("360") || normalized.includes("integrated")) {
    return SERVICE_TILES.map((t) => t.title);
  }
  const matched: string[] = [];
  if (normalized.includes("ooh") || normalized.includes("outdoor") || normalized.includes("indoor") || normalized.includes("billboard") || normalized.includes("transit")) {
    matched.push("OOH & DOOH");
  }
  if (normalized.includes("digital") || normalized.includes("seo") || normalized.includes("smm") || normalized.includes("social")) {
    matched.push("Digital Marketing");
  }
  if (normalized.includes("entertainment") || normalized.includes("podcast") || normalized.includes("film") || normalized.includes("ott")) {
    matched.push("Entertainment Marketing");
  }
  if (normalized.includes("event") || normalized.includes("activation") || normalized.includes("experience")) {
    matched.push("Events & Experiences");
  }
  return matched;
}

function ApplicationForm({
  jobId,
  profile,
  allowPdf,
}: {
  jobId: string;
  profile: string;
  allowPdf: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState("");
  const [cvMethod, setCvMethod] = useState("link");
  const last = useRef({ fingerprint: "", id: "" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const input = new FormData(e.currentTarget);
    const selected = input.get("cv");
    setBusy(true);
    let cvBase64: string | undefined;
    try {
      if (selected instanceof File && selected.size) {
        if (selected.size > 3 * 1024 * 1024) {
          throw new Error("Choose a PDF of 3 MB or less.");
        }
        const url = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error("The CV file could not be read."));
          reader.readAsDataURL(selected);
        });
        cvBase64 = url.slice(url.indexOf(",") + 1);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "The CV file could not be read.");
      setBusy(false);
      return;
    }
    input.delete("cv");
    const fields = Object.fromEntries(input);
    const body = { ...fields, kind: "application", jobId, cvBase64 };
    const fingerprint = JSON.stringify(body);
    if (last.current.fingerprint !== fingerprint) {
      last.current = { fingerprint, id: crypto.randomUUID() };
    }
    setBusy(true);
    setError("");
    try {
      const result = await postJson<typeof body & { requestId: string }, { referenceId: string }>(
        "/api/careers/applications",
        { ...body, requestId: last.current.id }
      );
      if (!result.referenceId) {
        throw new Error("We could not confirm receipt. Please retry.");
      }
      setReceipt(result.referenceId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again or email info@artmediaadvt.com.");
    } finally {
      setBusy(false);
    }
  }

  if (receipt) {
    return (
      <div className="content-card" role="status">
        <h3>Application received</h3>
        <p>The Art Media Pvt Ltd team will review your submission.</p>
        <SubmissionReference referenceId={receipt} />
        <button
          type="button"
          className="consent-switch"
          onClick={() => {
            last.current = { fingerprint: "", id: "" };
            setReceipt("");
          }}
        >
          Start another submission
        </button>
      </div>
    );
  }

  return (
    <form className="intake" onSubmit={submit}>
      <label>
        Full name
        <input name="fullName" autoComplete="name" maxLength={120} required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" maxLength={254} required />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" maxLength={32} required />
      </label>
      <label>
        Target role or profile
        <input name="profile" defaultValue={profile} maxLength={150} required />
      </label>
      <label>
        Qualification
        <input name="qualification" maxLength={200} required />
      </label>
      {allowPdf && (
        <label>
          CV submission
          <select value={cvMethod} onChange={(event) => setCvMethod(event.target.value)}>
            <option value="link">Read-only link</option>
            <option value="pdf">Upload PDF</option>
          </select>
        </label>
      )}
      {cvMethod === "pdf" ? (
        <label>
          CV file
          <input type="file" name="cv" accept="application/pdf,.pdf" required />
          <span>PDF, up to 3 MB.</span>
        </label>
      ) : (
        <label>
          CV link
          <input
            name="resumeUrl"
            type="url"
            pattern="https://.+"
            placeholder="https://"
            maxLength={2000}
            required
          />
          <span>Share a read-only link accessible to the recruitment team.</span>
        </label>
      )}
      <label className="wide">
        Cover note (optional)
        <textarea name="message" rows={4} maxLength={5000} />
      </label>
      <p className="wide">
        <a href="/privacy-policy">How we use your details</a>
      </p>
      {error && (
        <p className="wide" role="alert">
          {error}
        </p>
      )}
      <div className="wide">
        <button className="primary" disabled={busy}>
          {busy ? "Sending…" : "Send application"}
        </button>
      </div>
    </form>
  );
}

export function IntakeForm({
  mode = "inquiry",
  service = "",
  jobId = "",
  profile = "",
  allowPdf = false,
}: {
  mode?: Mode;
  service?: string;
  jobId?: string;
  profile?: string;
  allowPdf?: boolean;
}) {
  if (mode === "application") {
    return <ApplicationForm jobId={jobId} profile={profile} allowPdf={allowPdf} />;
  }

  return <MultiStepCampaignForm mode={mode} initialService={service} />;
}

function MultiStepCampaignForm({
  mode,
  initialService,
}: {
  mode: "inquiry" | "meeting";
  initialService: string;
}) {
  const [step, setStep] = useState<Step>(1);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [maxVisitedStep, setMaxVisitedStep] = useState<Step>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(() =>
    resolveInitialServices(initialService)
  );
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>([]);
  const [customMarket, setCustomMarket] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState("");
  const last = useRef({ fingerprint: "", id: "" });

  const allSelected = selectedServices.length === SERVICE_TILES.length;
  const verticalSummary = allSelected
    ? "360° Campaign (" + selectedServices.join(", ") + ")"
    : selectedServices.join(", ");
  const combinedMarkets = Array.from(
    new Set([
      ...selectedMarkets,
      ...customMarket
        .split(",")
        .map((m) => m.trim())
        .filter(Boolean),
    ])
  ).join(", ");

  const inputClass =
    "w-full rounded-xl border border-[#DCE6EF] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#94A3B8] transition-all duration-200 hover:border-[#BFD2E3] focus:border-[#1668B2] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1668B2]/10";

  const stepAnimClass =
    direction === "forward" ? "form-step-forward" : "form-step-back";

  function toggleService(title: string) {
    setError("");
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  }

  function toggleMarket(city: string) {
    setSelectedMarkets((prev) =>
      prev.includes(city) ? prev.filter((item) => item !== city) : [...prev, city]
    );
  }

  function goToStep(target: Step) {
    setError("");
    if (target > step) {
      if (step === 1 && selectedServices.length === 0) {
        setError("Please select at least one service to continue.");
        return;
      }
      if (step === 2) {
        if (mode === "meeting" && !preferredTime) {
          setError("Please choose your preferred date and time (IST).");
          return;
        }
      }
    }
    setDirection(target >= step ? "forward" : "back");
    setStep(target);
    setMaxVisitedStep((prev) => (target > prev ? target : prev));
  }

  function handleNext() {
    if (step === 1) {
      if (selectedServices.length === 0) {
        setError("Select at least one service tile so we can tailor your plan.");
        return;
      }
      goToStep(2);
    } else if (step === 2) {
      if (mode === "meeting" && !preferredTime) {
        setError("Choose a preferred date and time in India Standard Time.");
        return;
      }
      goToStep(3);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 3) {
      handleNext();
      return;
    }
    if (busy) return;

    if (!fullName.trim() || !email.trim()) {
      setError("Please enter your full name and email address.");
      return;
    }

    const body = {
      kind: mode,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      companyName: companyName.trim(),
      vertical: verticalSummary.slice(0, 250),
      cityOrMarket: combinedMarkets.slice(0, 200),
      message: message.trim() || "No additional brief provided.",
      ...(mode === "meeting" ? { preferredTime } : {}),
    };

    const fingerprint = JSON.stringify(body);
    if (last.current.fingerprint !== fingerprint) {
      last.current = { fingerprint, id: crypto.randomUUID() };
    }

    setBusy(true);
    setError("");
    try {
      const result = await postJson<typeof body & { requestId: string }, { referenceId: string }>(
        "/api/contact",
        { ...body, requestId: last.current.id }
      );
      if (!result.referenceId) {
        throw new Error("We could not confirm receipt. Please retry.");
      }
      setReceipt(result.referenceId);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Please try again or email info@artmediaadvt.com."
      );
    } finally {
      setBusy(false);
    }
  }

  function handleReset() {
    last.current = { fingerprint: "", id: "" };
    setReceipt("");
    setDirection("back");
    setStep(1);
    setMaxVisitedStep(1);
    setSelectedServices([]);
    setSelectedMarkets([]);
    setCustomMarket("");
    setPreferredTime("");
    setMessage("");
    setFullName("");
    setEmail("");
    setPhone("");
    setCompanyName("");
    setError("");
  }

  if (receipt) {
    return (
      <div
        className="form-success-pop rounded-3xl border border-emerald-200/90 bg-white p-8 text-center shadow-[0_24px_60px_-28px_rgba(16,38,56,0.18)] sm:p-10"
        role="status"
      >
        <div className="form-pop mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#0E4D8A]">
          {mode === "meeting" ? (
            <>
              Meeting{" "}
              <span className="font-serif-accent font-normal italic text-[#0EA5E9]">
                requested
              </span>
            </>
          ) : (
            <>
              Campaign brief{" "}
              <span className="font-serif-accent font-normal italic text-[#0EA5E9]">
                received
              </span>
            </>
          )}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4B5563]">
          {mode === "meeting"
            ? "Our planning team will email you shortly to confirm your preferred time."
            : "Our team has received your brief and will get back to you with a tailored plan."}
        </p>
        <SubmissionReference referenceId={receipt} />
        <button
          type="button"
          onClick={handleReset}
          className="mt-7 inline-flex items-center justify-center rounded-full bg-[#1668B2] px-7 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(22,104,178,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#10518C] active:scale-[0.97]"
        >
          Start another submission
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#DCE6EF] bg-white p-4 shadow-[0_24px_60px_-28px_rgba(16,38,56,0.18)] sm:p-8"
    >
      {/* Subtle top brand progress line */}
      <div
        className="absolute inset-x-0 top-0 h-1 bg-[#EEF5FC]"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#1668B2] to-[#38BDF8] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      {/* Clean Balanced Stepper Header */}
      <nav aria-label="Form progress" className="mb-6 pt-1 sm:mb-8">
        <ol className="relative grid grid-cols-3">
          {/* Background track centered behind circles */}
          <div
            className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-[18px] h-[2px] rounded-full bg-[#E5ECF2]"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-[#1668B2] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${((step - 1) / 2) * 100}%` }}
            />
          </div>

          {STEPS.map((item) => {
            const isActive = step === item.id;
            const isCompleted = step > item.id;
            const canClick = item.id <= maxVisitedStep || item.id < step;
            return (
              <li key={item.id} className="relative flex justify-center">
                <button
                  type="button"
                  onClick={() => canClick && goToStep(item.id)}
                  disabled={!canClick}
                  aria-current={isActive ? "step" : undefined}
                  className={`group flex flex-col items-center gap-2 rounded-xl px-2 py-0.5 text-center transition-all duration-200 ${
                    canClick ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold transition-all duration-300 ${
                      isCompleted
                        ? "border-[#1668B2] bg-[#1668B2] text-white shadow-[0_6px_14px_-6px_rgba(22,104,178,0.7)]"
                        : isActive
                          ? "border-[#1668B2] bg-white text-[#1668B2] ring-4 ring-[#1668B2]/12"
                          : "border-[#DCE6EF] bg-[#F8FAFC] text-[#94A3B8]"
                    } ${canClick && !isActive ? "group-hover:scale-105" : ""}`}
                  >
                    {isCompleted ? (
                      <Check
                        key={`done-${item.id}`}
                        className="form-pop h-4 w-4"
                        strokeWidth={2.75}
                        aria-hidden="true"
                      />
                    ) : (
                      item.id
                    )}
                  </span>
                  <span
                    className={`text-xs font-semibold tracking-tight transition-colors duration-200 ${
                      isActive
                        ? "text-[#1668B2]"
                        : isCompleted
                          ? "text-[#0A0A0A]"
                          : "text-[#94A3B8]"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Step Content Wrapper with Smooth Directional Transition */}
      <div key={step} className={`${stepAnimClass} flex flex-1 flex-col pb-6`}>
        {/* Step 1: Visual Multi-Choice Service Tiles */}
        {step === 1 && (
          <div className="flex flex-1 flex-col gap-5">
            <div className="text-center sm:text-left">
              <h3 className="font-display text-lg font-bold tracking-tight text-[#0E4D8A] sm:text-xl">
                Which services do you{" "}
                <span className="font-serif-accent text-xl font-normal italic text-[#0EA5E9] sm:text-2xl">
                  need?
                </span>
              </h3>
            </div>

            <div
              className="grid flex-1 grid-cols-2 gap-2.5 sm:gap-4"
              role="group"
              aria-label="Advertising services"
            >
              {SERVICE_TILES.map((tile) => {
                const active = selectedServices.includes(tile.title);
                return (
                  <button
                    key={tile.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleService(tile.title)}
                    className={`group relative flex h-full flex-col items-start justify-start gap-2.5 overflow-hidden rounded-2xl border p-3 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] sm:justify-center sm:gap-4 sm:p-6 ${
                      active
                        ? "border-[#1668B2] shadow-[0_14px_30px_-14px_rgba(22,104,178,0.5)] ring-2 ring-[#1668B2]/25"
                        : "border-[#DCE6EF] hover:-translate-y-0.5 hover:border-[#9CC0E0] hover:shadow-[0_14px_28px_-16px_rgba(16,38,56,0.28)]"
                    }`}
                  >
                    {/* Blurred Background Photo */}
                    <ManagedImg
                      src={tile.image}
                      alt=""
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        active
                          ? "blur-[2px] group-hover:scale-105"
                          : "blur-[3px] group-hover:scale-105 group-hover:blur-[1.5px]"
                      }`}
                    />
                    {/* Frosted Readability Overlay */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 transition-all duration-300 ${
                        active
                          ? "bg-gradient-to-br from-[#EEF5FC]/82 via-[#EEF5FC]/70 to-white/65"
                          : "bg-gradient-to-br from-white/82 via-white/74 to-[#F8FAFC]/68 group-hover:from-white/72 group-hover:via-white/62 group-hover:to-[#F8FAFC]/56"
                      }`}
                    />

                    <span
                      className={`absolute right-2.5 top-2.5 z-10 flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-200 sm:right-4 sm:top-4 ${
                        active
                          ? "border-[#1668B2] bg-[#1668B2] text-white shadow-sm"
                          : "border-[#CBDCE8] bg-white/95 group-hover:border-[#9CC0E0]"
                      }`}
                      aria-hidden="true"
                    >
                      {active && (
                        <Check className="form-pop h-3 w-3" strokeWidth={3} />
                      )}
                    </span>

                    <span
                      className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-200 sm:h-11 sm:w-11 ${
                        active
                          ? "scale-105 border-[#1668B2]/35 bg-white/95 text-[#1668B2] shadow-sm"
                          : "border-[#DCE6EF] bg-white/90 text-[#1668B2]/90 group-hover:border-[#B6D1E9] group-hover:bg-white group-hover:text-[#1668B2]"
                      }`}
                    >
                      <ServiceIcon icon={tile.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>

                    <div className="relative z-10 pr-1 sm:pr-5">
                      <div className="text-xs font-bold leading-tight tracking-tight text-[#0A0A0A] sm:text-sm">
                        {tile.title}
                      </div>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#334155] sm:line-clamp-none sm:text-xs sm:leading-relaxed">
                        {tile.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Campaign Brief & Market */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-[#0E4D8A]">
                Tell us about your{" "}
                <span className="font-serif-accent text-2xl font-normal italic text-[#0EA5E9]">
                  campaign
                </span>
              </h3>
              <p className="font-sans mt-1 text-sm text-[#64748B]">
                A quick overview helps us prepare the right options.
              </p>
            </div>

            {selectedServices.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#E6EEF5] bg-[#F8FAFC] px-3.5 py-2.5">
                <Layers
                  className="h-3.5 w-3.5 shrink-0 text-[#1668B2]"
                  aria-hidden="true"
                />
                {selectedServices.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#D4E3F0] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#1668B2] shadow-[0_1px_2px_rgba(16,38,56,0.04)]"
                  >
                    {item}
                  </span>
                ))}
                <button
                  type="button"
                  onClick={() => goToStep(1)}
                  className="ml-auto rounded-full px-2.5 py-1 text-xs font-semibold text-[#1668B2] transition-colors hover:bg-[#EEF5FC]"
                >
                  Edit
                </button>
              </div>
            )}

            <div className="space-y-2.5">
              <label
                htmlFor={`market-${mode}`}
                className="flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A]"
              >
                <MapPin className="h-4 w-4 text-[#1668B2]" aria-hidden="true" />
                Target market
              </label>
              <div className="flex flex-wrap gap-2">
                {QUICK_MARKETS.map((city) => {
                  const isChosen = selectedMarkets.includes(city);
                  return (
                    <button
                      key={city}
                      type="button"
                      aria-pressed={isChosen}
                      onClick={() => toggleMarket(city)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-[0.96] ${
                        isChosen
                          ? "border-[#1668B2] bg-[#1668B2] text-white shadow-[0_6px_14px_-6px_rgba(22,104,178,0.65)]"
                          : "border-[#DCE6EF] bg-[#F8FAFC] text-[#475569] hover:border-[#9CC0E0] hover:bg-white hover:text-[#1668B2]"
                      }`}
                    >
                      {isChosen && (
                        <Check
                          className="form-pop h-3 w-3"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                      )}
                      {city}
                    </button>
                  );
                })}
              </div>
              <input
                id={`market-${mode}`}
                type="text"
                value={customMarket}
                onChange={(e) => setCustomMarket(e.target.value)}
                maxLength={200}
                placeholder="Add any other city or market (e.g., Pune, Surat)"
                className={inputClass}
              />
            </div>

            {mode === "meeting" && (
              <div className="space-y-1.5">
                <label
                  htmlFor="preferred-time-meeting"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A]"
                >
                  <CalendarClock className="h-4 w-4 text-[#1668B2]" aria-hidden="true" />
                  Preferred date and time (IST) *
                </label>
                <input
                  id="preferred-time-meeting"
                  type="datetime-local"
                  value={preferredTime}
                  onChange={(e) => {
                    setPreferredTime(e.target.value);
                    setError("");
                  }}
                  required
                  className={inputClass}
                />
              </div>
            )}

            <div className="space-y-2">
              <label
                htmlFor={`brief-${mode}`}
                className="block text-sm font-semibold text-[#0A0A0A]"
              >
                Campaign brief
              </label>
              <textarea
                id={`brief-${mode}`}
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setError("");
                }}
                maxLength={5000}
                placeholder="What are you launching or promoting, and roughly when do you want to go live?"
                className={`${inputClass} resize-y leading-relaxed`}
              />
            </div>
          </div>
        )}

        {/* Step 3: Contact Details */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-[#0E4D8A]">
                Where should we send your{" "}
                <span className="font-serif-accent text-2xl font-normal italic text-[#0EA5E9]">
                  plan?
                </span>
              </h3>
              <p className="font-sans mt-1 text-sm text-[#64748B]">
                Almost done — just share how to reach you.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-[#D4E3F0] bg-gradient-to-r from-[#EEF5FC] to-[#F6FAFF] px-4 py-3 text-xs text-[#102638]">
              <span>
                <strong className="font-semibold text-[#1668B2]">Services:</strong>{" "}
                {allSelected ? "All 4 (360° Campaign)" : selectedServices.join(", ")}
              </span>
              {combinedMarkets && (
                <span>
                  <strong className="font-semibold text-[#1668B2]">Market:</strong>{" "}
                  {combinedMarkets}
                </span>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor={`name-${mode}`}
                  className="block text-sm font-semibold text-[#0A0A0A]"
                >
                  Full name *
                </label>
                <input
                  id={`name-${mode}`}
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setError("");
                  }}
                  maxLength={120}
                  required
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={`email-${mode}`}
                  className="block text-sm font-semibold text-[#0A0A0A]"
                >
                  Email *
                </label>
                <input
                  id={`email-${mode}`}
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  maxLength={254}
                  required
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={`phone-${mode}`}
                  className="block text-sm font-semibold text-[#0A0A0A]"
                >
                  Phone
                </label>
                <input
                  id={`phone-${mode}`}
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  maxLength={32}
                  placeholder="+91 ..."
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={`company-${mode}`}
                  className="block text-sm font-semibold text-[#0A0A0A]"
                >
                  Company
                </label>
                <input
                  id={`company-${mode}`}
                  type="text"
                  autoComplete="organization"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  maxLength={200}
                  placeholder="Brand or company"
                  className={inputClass}
                />
              </div>
            </div>

            <p className="text-xs text-[#64748B]">
              By submitting, you agree to{" "}
              <a
                href="/privacy-policy"
                className="font-medium text-[#1668B2] transition-colors hover:text-[#10518C]"
              >
                how we use your details
              </a>
              .
            </p>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <p
          role="alert"
          className="form-shake mt-5 rounded-xl border border-red-200/90 bg-red-50/90 px-4 py-2.5 text-xs font-semibold text-red-700"
        >
          {error}
        </p>
      )}

      {/* Navigation Footer */}
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#EDF2F7] pt-5">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => goToStep((step - 1) as Step)}
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#DCE6EF] bg-white px-5 py-2.5 text-sm font-semibold text-[#102638] transition-all duration-200 hover:border-[#B6D1E9] hover:bg-[#F8FAFC] active:scale-[0.97]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back
          </button>
        ) : (
          <span />
        )}

        {step < 3 ? (
          <button
            key="next-btn"
            type="button"
            onClick={handleNext}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#1A73C4] to-[#135DA1] px-6 py-2.5 text-sm font-bold text-white shadow-[0_10px_22px_-10px_rgba(22,104,178,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-10px_rgba(22,104,178,0.85)] active:translate-y-0 active:scale-[0.97]"
          >
            Continue
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        ) : (
          <button
            key="submit-btn"
            type="submit"
            disabled={busy}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#1A73C4] to-[#135DA1] px-6 py-2.5 text-sm font-bold text-white shadow-[0_10px_22px_-10px_rgba(22,104,178,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-10px_rgba(22,104,178,0.85)] active:translate-y-0 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                {mode === "meeting" ? "Request a meeting" : "Send campaign brief"}
                <Send
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
