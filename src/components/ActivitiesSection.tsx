import { ACTIVITIES } from '../data/portfolioData';

export function ActivitiesSection() {
  return (
    <section
      id="achievements"
      className="relative z-10 border-t border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[#A78BFA]">
              07 · Engagement &amp; Craft
            </p>
            <h2 className="mt-2.5 font-serif-heading text-3xl font-semibold tracking-[-0.02em] text-[#F5F5FA] sm:text-4xl [text-wrap:balance]">
              Achievements &amp; Activities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9E9DB8]">
            Technical participation, collaborative builds, clear communication, and creative studio discipline alongside coursework.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.08] sm:grid-cols-2">
          {ACTIVITIES.map((activity) => (
            <article key={activity.id} className="bg-[#0B0F1E] p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-mono text-xs text-[#A78BFA]">{activity.category}</p>
                <span className="font-mono text-xs text-[#9E9DB8] tabular-nums">
                  {activity.index}
                </span>
              </div>

              <h3 className="mt-2.5 font-serif-heading text-xl font-semibold text-[#F5F5FA]">
                {activity.title}
              </h3>

              <p className="mt-3 text-sm leading-[1.7] text-[#9E9DB8]">
                {activity.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
