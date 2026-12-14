import { AlertCircle, Inbox, Loader2 } from "lucide-react";

interface StateProps {
  title: string;
  description: string;
}

export function LoadingState({ title, description }: StateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-[#F6F8FB] px-6 py-12 text-center"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-7 w-7 animate-spin text-[#1668B2]" aria-hidden="true" />
      <h3 className="mt-3 font-display text-base font-bold text-[#0A0A0A]">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-[#4B5563]">{description}</p>
    </div>
  );
}

export function EmptyState({ title, description }: StateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F6F8FB] px-6 py-12 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EEF5FC] text-[#1668B2]">
        <Inbox className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-3 font-display text-base font-bold text-[#0A0A0A]">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-[#4B5563]">{description}</p>
    </div>
  );
}

export function ErrorState({
  title,
  description,
  onRetry,
}: StateProps & { onRetry?: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50/70 px-6 py-10 text-center"
      role="alert"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100 text-red-700">
        <AlertCircle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-3 font-display text-base font-bold text-[#0A0A0A]">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-[#4B5563]">{description}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center rounded-full bg-[#1668B2] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#10518C]"
        >
          Try Again
        </button>
      ) : null}
    </div>
  );
}
