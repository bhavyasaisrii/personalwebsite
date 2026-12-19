import { SKILL_CATEGORIES } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-10 border-t border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[#A78BFA]">
              02 · Capabilities
            </p>
            <h2 className="mt-2.5 font-serif-heading text-3xl font-semibold tracking-[-0.02em] text-[#F5F5FA] sm:text-4xl [text-wrap:balance]">
              Technical Skills
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9E9DB8]">
            Core languages, frameworks, backend databases, cloud platforms, and data science libraries applied in real engineering projects.
          </p>
        </div>

        <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="grid grid-cols-1 gap-4 py-6 sm:py-7 lg:grid-cols-12 lg:items-baseline lg:gap-8"
            >
              <div className="lg:col-span-5 flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#A78BFA] tabular-nums shrink-0">
                  {category.index}.
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#F5F5FA]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#9E9DB8]">
                    {category.summary}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 pl-8 lg:pl-0">
                <p className="font-mono text-sm sm:text-[15px] leading-relaxed text-[#E6E5F2]">
                  {category.skills.map((skill, idx) => (
                    <span key={skill}>
                      <span className="text-[#F5F5FA]">{skill}</span>
                      {idx < category.skills.length - 1 && (
                        <span aria-hidden="true" className="mx-2.5 text-[#A78BFA]/55">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
