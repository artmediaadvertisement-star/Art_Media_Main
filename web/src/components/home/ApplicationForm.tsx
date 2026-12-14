"use client";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  FileText,
  GraduationCap,
  Link2,
  Loader2,
  Mail,
  Phone,
  Send,
  Sparkles,
  UploadCloud,
  User,
  X,
} from "lucide-react";
import { postJson } from "@/services/apiClient";
import { parseResumePdf } from "./resumeParser";

type Step = 1 | 2 | 3;

const MAX_CV_BYTES = 3 * 1024 * 1024; // 3 MB

const STEPS: { id: Step; label: string }[] = [
  { id: 1, label: "Resume" },
  { id: 2, label: "Details" },
  { id: 3, label: "Submit" },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ApplicationForm({
  jobId = "",
  profile = "",
  allowPdf = false,
}: {
  jobId?: string;
  profile?: string;
  allowPdf?: boolean;
}) {
  const [step, setStep] = useState<Step>(1);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [maxVisitedStep, setMaxVisitedStep] = useState<Step>(1);

  const [cvMethod, setCvMethod] = useState<"pdf" | "link">(allowPdf ? "pdf" : "link");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [resumeUrl, setResumeUrl] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [autoFillNote, setAutoFillNote] = useState("");
  const [autoFilledFields, setAutoFilledFields] = useState<Record<string, boolean>>({});

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [targetProfile, setTargetProfile] = useState(profile);
  const [qualification, setQualification] = useState("");
  const [message, setMessage] = useState("");

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const last = useRef({ fingerprint: "", id: "" });

  const inputClass =
    "w-full rounded-xl border border-[#DCE6EF] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#94A3B8] transition-all duration-200 hover:border-[#BFD2E3] focus:border-[#1668B2] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1668B2]/10";

  const stepAnimClass =
    direction === "forward" ? "form-step-forward" : "form-step-back";

  function clearAutoTag(field: string) {
    setAutoFilledFields((prev) =>
      prev[field] ? { ...prev, [field]: false } : prev
    );
  }

  async function handleSelectedFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setAutoFillNote("");

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setCvFile(null);
      setError("Please upload a PDF file (.pdf).");
      return;
    }
    if (file.size > MAX_CV_BYTES) {
      setCvFile(null);
      setError(
        `This file is ${formatBytes(file.size)}. Please choose a PDF of 3 MB or less.`
      );
      return;
    }

    setCvFile(file);
    setParsing(true);
    try {
      const parsed = await parseResumePdf(file);
      const nextTags: Record<string, boolean> = {};
      let applied = 0;

      if (parsed.fullName && !fullName.trim()) {
        setFullName(parsed.fullName);
        nextTags.fullName = true;
        applied += 1;
      }
      if (parsed.email && !email.trim()) {
        setEmail(parsed.email);
        nextTags.email = true;
        applied += 1;
      }
      if (parsed.phone && !phone.trim()) {
        setPhone(parsed.phone);
        nextTags.phone = true;
        applied += 1;
      }
      if (parsed.qualification && !qualification.trim()) {
        setQualification(parsed.qualification);
        nextTags.qualification = true;
        applied += 1;
      }

      setAutoFilledFields((prev) => ({ ...prev, ...nextTags }));
      setAutoFillNote(
        applied > 0
          ? `Auto-filled ${applied} field${applied > 1 ? "s" : ""} from your resume. Review them in the next step.`
          : "Resume attached! We couldn’t auto-read text from this PDF — you can enter your details in the next step."
      );
    } finally {
      setParsing(false);
    }
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleSelectedFile(e.dataTransfer.files?.[0]);
  }

  function goToStep(target: Step) {
    setError("");
    if (target > step) {
      if (step === 1) {
        if (cvMethod === "pdf") {
          if (!cvFile) {
            setError("Please upload your resume PDF (up to 3 MB), or switch to Share Link.");
            return;
          }
        } else if (!/^https:\/\/[^\s/]+\//i.test(resumeUrl.trim())) {
          setError("Please enter a valid read-only https:// link to your resume.");
          return;
        }
      }
      if (step === 2) {
        if (
          !fullName.trim() ||
          !email.trim() ||
          !phone.trim() ||
          !targetProfile.trim() ||
          !qualification.trim()
        ) {
          setError("Please fill in your name, email, phone, role, and qualification.");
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
      goToStep(2);
    } else if (step === 2) {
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
    setError("");

    if (cvMethod === "pdf" && !allowPdf) {
      setError(
        "Direct PDF upload isn’t enabled on this server yet. Go back to Step 1 and switch to Share Link (Google Drive / Dropbox)."
      );
      return;
    }

    setBusy(true);
    let cvBase64: string | undefined;
    try {
      if (cvMethod === "pdf" && cvFile) {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error("The resume PDF could not be read."));
          reader.readAsDataURL(cvFile);
        });
        cvBase64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "The resume PDF could not be read.");
      setBusy(false);
      return;
    }

    const body = {
      kind: "application",
      jobId,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      profile: targetProfile.trim(),
      qualification: qualification.trim(),
      resumeUrl: cvMethod === "link" ? resumeUrl.trim() : "",
      message: message.trim(),
      cvBase64,
    };

    const fingerprint = JSON.stringify(body);
    if (last.current.fingerprint !== fingerprint) {
      last.current = { fingerprint, id: crypto.randomUUID() };
    }

    try {
      const result = await postJson<
        typeof body & { requestId: string },
        { referenceId: string }
      >("/api/careers/applications", { ...body, requestId: last.current.id });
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
    setCvFile(null);
    setResumeUrl("");
    setAutoFillNote("");
    setAutoFilledFields({});
    setFullName("");
    setEmail("");
    setPhone("");
    setTargetProfile(profile);
    setQualification("");
    setMessage("");
    setError("");
  }

  const autoBadge = (field: string) =>
    autoFilledFields[field] ? (
      <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
        Auto-filled
      </span>
    ) : null;

  if (receipt) {
    return (
      <div
        className="form-success-pop rounded-3xl border border-emerald-200/90 bg-white p-8 text-center shadow-[0_24px_60px_-28px_rgba(16,38,56,0.18)] sm:p-10"
        role="status"
      >
        <div className="form-pop mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="mt-5 inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-700">
          Ref · {receipt}
        </p>
        <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#0A0A0A]">
          Application{" "}
          <span className="font-serif-accent font-normal italic text-[#1668B2]">
            received
          </span>
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4B5563]">
          Thank you for applying to Art Media. Our recruitment team will review your
          profile and reach out if there’s a strong match.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-7 inline-flex items-center justify-center rounded-full bg-[#1668B2] px-7 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(22,104,178,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#10518C] active:scale-[0.97]"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative overflow-hidden rounded-3xl border border-[#DCE6EF] bg-white p-6 shadow-[0_24px_60px_-28px_rgba(16,38,56,0.18)] sm:p-8"
    >
      {/* Top Progress Bar */}
      <div
        className="absolute inset-x-0 top-0 h-1 bg-[#EEF5FC]"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#1668B2] to-[#38BDF8] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      {/* Visual Stepper Header */}
      <nav aria-label="Application progress" className="mb-8 pt-1">
        <ol className="relative grid grid-cols-3">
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
                    }`}
                  >
                    {isCompleted ? (
                      <Check
                        key={`app-done-${item.id}`}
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

      {/* Step Content */}
      <div key={step} className={stepAnimClass}>
        {/* STEP 1: Upload Resume First & Auto-Fill */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A]">
                  Upload your{" "}
                  <span className="font-serif-accent text-2xl font-normal italic text-[#1668B2]">
                    resume
                  </span>
                </h3>
                <p className="mt-1 text-sm text-[#64748B]">
                  Drop your PDF and we’ll automatically pre-fill your details in the next step.
                </p>
              </div>

              <div className="inline-flex rounded-full border border-[#DCE6EF] bg-[#F8FAFC] p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setCvMethod("pdf");
                    setError("");
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    cvMethod === "pdf"
                      ? "bg-[#1668B2] text-white shadow-sm"
                      : "text-[#475569] hover:text-[#1668B2]"
                  }`}
                >
                  <UploadCloud className="h-3.5 w-3.5" aria-hidden="true" />
                  Upload PDF
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCvMethod("link");
                    setError("");
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    cvMethod === "link"
                      ? "bg-[#1668B2] text-white shadow-sm"
                      : "text-[#475569] hover:text-[#1668B2]"
                  }`}
                >
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Share Link
                </button>
              </div>
            </div>

            {cvMethod === "pdf" ? (
              <div className="space-y-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  className="sr-only"
                  onChange={(e) => {
                    void handleSelectedFile(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />

                {cvFile ? (
                  <div className="flex items-center gap-3.5 rounded-2xl border border-[#1668B2]/35 bg-gradient-to-br from-[#EEF5FC] to-white p-5 shadow-sm">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#1668B2] shadow-sm">
                      <FileText className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-bold text-[#0A0A0A]">
                        {cvFile.name}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                        <span>{formatBytes(cvFile.size)} of 3 MB max</span>
                        {parsing ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-[#1668B2]">
                            <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                            Reading resume…
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            Ready
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Remove resume file"
                      onClick={() => {
                        setCvFile(null);
                        setAutoFillNote("");
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#CBDCE8] bg-white text-[#475569] transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragEnter={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                    className={`flex min-h-[210px] w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-all duration-200 ${
                      dragActive
                        ? "border-[#1668B2] bg-[#EEF5FC]"
                        : "border-[#CBDCE8] bg-[#F8FAFC] hover:border-[#1668B2]/70 hover:bg-[#EEF5FC]/55"
                    }`}
                  >
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#D4E3F0] bg-white text-[#1668B2] shadow-sm ring-4 ring-[#EEF5FC]"
                      aria-hidden="true"
                    >
                      <UploadCloud className="h-6 w-6 shrink-0" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#0A0A0A]">
                        Drag &amp; drop your resume, or{" "}
                        <span className="text-[#1668B2] underline underline-offset-2">
                          browse files
                        </span>
                      </div>
                      <div className="text-xs text-[#64748B]">
                        Auto-fills your name, email, phone &amp; qualification in your browser.
                      </div>
                    </div>
                    <span className="inline-flex items-center rounded-full border border-[#D4E3F0] bg-white px-3 py-1 text-[11px] font-semibold text-[#475569]">
                      PDF only · Max 3 MB
                    </span>
                  </div>
                )}

                {autoFillNote && (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-xs font-medium text-emerald-800">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{autoFillNote}</span>
                  </div>
                )}

                {!allowPdf && (
                  <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-800">
                    Direct PDF storage isn’t enabled on this server yet — you can still auto-fill from your PDF, then switch to <strong>Share Link</strong> before submitting.
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2 rounded-2xl border border-[#DCE6EF] bg-[#F8FAFC] p-5">
                <label
                  htmlFor="app-resume-url"
                  className="block text-sm font-semibold text-[#0A0A0A]"
                >
                  Resume link *
                </label>
                <input
                  id="app-resume-url"
                  type="url"
                  pattern="https://.+"
                  maxLength={2000}
                  value={resumeUrl}
                  onChange={(e) => {
                    setResumeUrl(e.target.value);
                    setError("");
                  }}
                  placeholder="https://drive.google.com/..."
                  className={inputClass}
                />
                <p className="text-xs text-[#64748B]">
                  Share a read-only link (Google Drive, Dropbox, or Notion) accessible to our team.
                </p>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: Auto-Filled Details */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A]">
                Review your{" "}
                <span className="font-serif-accent text-2xl font-normal italic text-[#1668B2]">
                  details
                </span>
              </h3>
              <p className="mt-1 text-sm text-[#64748B]">
                Double-check the pre-filled fields and fill in anything missing.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="app-name"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A]"
                >
                  <User className="h-3.5 w-3.5 text-[#1668B2]" aria-hidden="true" />
                  Full name *
                  {autoBadge("fullName")}
                </label>
                <input
                  id="app-name"
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearAutoTag("fullName");
                    setError("");
                  }}
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="app-email"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#1668B2]" aria-hidden="true" />
                  Email *
                  {autoBadge("email")}
                </label>
                <input
                  id="app-email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearAutoTag("email");
                    setError("");
                  }}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="app-phone"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#1668B2]" aria-hidden="true" />
                  Phone *
                  {autoBadge("phone")}
                </label>
                <input
                  id="app-phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={32}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearAutoTag("phone");
                    setError("");
                  }}
                  placeholder="+91 ..."
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="app-profile"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A]"
                >
                  <Briefcase className="h-3.5 w-3.5 text-[#1668B2]" aria-hidden="true" />
                  Role / Profile *
                </label>
                <input
                  id="app-profile"
                  type="text"
                  maxLength={150}
                  value={targetProfile}
                  onChange={(e) => {
                    setTargetProfile(e.target.value);
                    setError("");
                  }}
                  placeholder="e.g., Media Executive, Designer"
                  className={inputClass}
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor="app-qualification"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A]"
                >
                  <GraduationCap
                    className="h-3.5 w-3.5 text-[#1668B2]"
                    aria-hidden="true"
                  />
                  Qualification *
                  {autoBadge("qualification")}
                </label>
                <input
                  id="app-qualification"
                  type="text"
                  maxLength={200}
                  value={qualification}
                  onChange={(e) => {
                    setQualification(e.target.value);
                    clearAutoTag("qualification");
                    setError("");
                  }}
                  placeholder="e.g., B.M.M., MBA Marketing, B.Des"
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Cover Note & Review Summary */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A]">
                Finish &amp;{" "}
                <span className="font-serif-accent text-2xl font-normal italic text-[#1668B2]">
                  submit
                </span>
              </h3>
              <p className="mt-1 text-sm text-[#64748B]">
                Add an optional cover note, review your details, and send your application.
              </p>
            </div>

            <div className="grid gap-2 rounded-2xl border border-[#D4E3F0] bg-gradient-to-r from-[#EEF5FC] to-[#F6FAFF] p-4 text-xs text-[#102638] sm:grid-cols-2">
              <div>
                <strong className="text-[#1668B2]">Name:</strong> {fullName}
              </div>
              <div>
                <strong className="text-[#1668B2]">Email:</strong> {email}
              </div>
              <div>
                <strong className="text-[#1668B2]">Phone:</strong> {phone}
              </div>
              <div>
                <strong className="text-[#1668B2]">Role:</strong> {targetProfile}
              </div>
              <div className="sm:col-span-2">
                <strong className="text-[#1668B2]">Qualification:</strong>{" "}
                {qualification}
              </div>
              <div className="sm:col-span-2 truncate">
                <strong className="text-[#1668B2]">Resume:</strong>{" "}
                {cvMethod === "pdf"
                  ? `${cvFile?.name} (${cvFile ? formatBytes(cvFile.size) : ""})`
                  : resumeUrl}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="app-message"
                className="block text-sm font-semibold text-[#0A0A0A]"
              >
                Cover note
              </label>
              <textarea
                id="app-message"
                rows={4}
                maxLength={5000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Briefly share your experience, portfolio highlights, or why you’d like to join Art Media..."
                className={`${inputClass} resize-y leading-relaxed`}
              />
            </div>

            <p className="text-xs text-[#64748B]">
              By applying, you agree to{" "}
              <a
                href="/privacy-policy"
                className="font-medium text-[#1668B2] hover:text-[#10518C]"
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
      <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#EDF2F7] pt-5">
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
            key="app-next-btn"
            type="button"
            onClick={handleNext}
            disabled={parsing}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#1A73C4] to-[#135DA1] px-6 py-2.5 text-sm font-bold text-white shadow-[0_10px_22px_-10px_rgba(22,104,178,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-10px_rgba(22,104,178,0.85)] active:scale-[0.97] disabled:opacity-65"
          >
            {parsing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Reading…
              </>
            ) : (
              <>
                Continue
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </>
            )}
          </button>
        ) : (
          <button
            key="app-submit-btn"
            type="submit"
            disabled={busy}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#1A73C4] to-[#135DA1] px-7 py-2.5 text-sm font-bold text-white shadow-[0_10px_22px_-10px_rgba(22,104,178,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-10px_rgba(22,104,178,0.85)] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-65"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting…
              </>
            ) : (
              <>
                Send application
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
