import { heritageStats } from "@/data/home";

export function HeritageStatsSection() {
  return (
    <section
      aria-label="Verified company milestones"
      className="border-b border-slate-200 bg-[#EEF5FC]/70"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-300/70">
          {heritageStats.map((stat, index) => (
            <div
              key={stat.label}
              className={`${
                index === 0 ? "lg:pr-6" : index === heritageStats.length - 1 ? "lg:pl-6" : "lg:px-6"
              }`}
            >
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1668B2]">
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-[#0A0A0A] sm:text-3xl">
                {stat.value}
              </dd>
              <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{stat.detail}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
