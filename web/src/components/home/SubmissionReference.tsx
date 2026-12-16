export function SubmissionReference({ referenceId }: { referenceId: string }) {
  return (
    <div className="mx-auto mt-5 max-w-md rounded-xl border border-[#c4d9ee] bg-[#eef5fc] px-4 py-3 text-left text-[#10518C]">
      <p className="text-xs font-bold uppercase tracking-wide">Reference number</p>
      <p className="mt-1 select-all break-all font-mono text-sm font-semibold">{referenceId}</p>
    </div>
  );
}
