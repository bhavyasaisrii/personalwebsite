import { ABOUT_HIGHLIGHTS, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Editorial Heading & Academic Index */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="font-mono text-xs tracking-wide text-[#A78BFA]">
                01 · About Me
              </p>
              <h2 className="mt-2.5 font-serif-heading text-3xl font-semibold tracking-[-0.02em] text-[#F5F5FA] sm:text-4xl leading-[1.12] [text-wrap:balance]">
                {PROFILE.aboutHeading}
              </h2>
            </div>

            <dl className="divide-y divide-white/[0.07] border-t border-white/[0.08] text-xs">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9E9DB8]">Institution</dt>
                <dd className="font-medium text-[#F5F5FA]">KLH University</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9E9DB8]">Program</dt>
                <dd className="font-mono text-[#D8D7E8] tabular-nums">B.Tech CSE · 2024–2028</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9E9DB8]">CGPA</dt>
                <dd className="font-mono text-[#C4B5FD] tabular-nums">9.2 / 10</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9E9DB8]">Focus</dt>
                <dd className="text-[#F5F5FA]">AI · Data Science · SWE</dd>
              </div>
            </dl>
          </div>

          {/* RIGHT: Editorial Biography & Structured Highlights */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4 max-w-[68ch]">
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#E6E5F2]">
                {PROFILE.aboutParagraph}
              </p>
              <p className="text-sm sm:text-base leading-[1.75] text-[#9E9DB8]">
                {PROFILE.aboutSecondary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="bg-[#0B0F1E] px-5 py-4.5">
                  <p className="font-mono text-[11px] text-[#9E9DB8]">{item.label}</p>
                  <p className="mt-1.5 text-base font-semibold text-[#F5F5FA]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-[#A78BFA]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
