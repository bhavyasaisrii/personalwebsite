import { ArrowRight, Code2, Coffee, Compass, Users } from 'lucide-react';
import { MagneticWrapper } from './MagneticButton';
import { SectionLayout } from './SectionLayout';

const COLLABORATION_AUDIENCES = [
  {
    icon: Users,
    title: 'For Recruiters',
    detail: 'Internships, software engineering, and AI/ML opportunities.',
  },
  {
    icon: Code2,
    title: 'For Developers',
    detail: 'Open-source builds, hackathons, and full-stack AI experiments.',
  },
  {
    icon: Compass,
    title: 'For Collaborators',
    detail: 'Research ideas, multi-agent systems, and impactful products.',
  },
];

export function LetsBuildSection() {
  return (
    <SectionLayout id="lets-build" poseId="coffee">
      <div className="space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#FDE68A]">
            <Coffee className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
            <span>Open to Collaboration</span>
          </div>

          <h2 className="mt-2 font-serif-heading text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl [text-wrap:balance]">
            Let&apos;s Build Something Amazing!
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E9D5FF]/90">
            Whether you&apos;re a recruiter exploring talent, a fellow developer excited about AI and full-stack engineering, or a collaborator with an ambitious idea—let&apos;s grab a virtual coffee, connect, and build innovative solutions together.
          </p>
        </div>

        {/* Subtle Cosmic Coffee Visual Accent Card */}
        <div className="relative overflow-hidden rounded-2xl border border-[#FDE68A]/20 bg-gradient-to-br from-[#16123B]/80 via-[#0E102E]/80 to-[#0B0E26]/85 backdrop-blur-md p-5 sm:p-6">
          {/* Subtle warm crema coffee ring & steam motif */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-25 blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(251, 191, 36, 0.45), rgba(244, 114, 182, 0.25) 55%, transparent 75%)',
            }}
          />

          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FDE68A]/30 bg-[#F59E0B]/10 text-[#FDE68A]">
                <svg
                  viewBox="0 0 32 32"
                  className="h-6 w-6"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M11 6.5c0 1.4 1.5 1.8 1.5 3.2M16 5.5c0 1.4 1.5 1.8 1.5 3.2M21 6.5c0 1.4 1.5 1.8 1.5 3.2"
                    stroke="#FDE68A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M7 13h15v6.5a6.5 6.5 0 0 1-6.5 6.5h-2A6.5 6.5 0 0 1 7 19.5V13Z"
                    stroke="#F472B6"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 14.5h2.2a2.8 2.8 0 0 1 0 5.6H22"
                    stroke="#FDE68A"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6 27.5h17"
                    stroke="#C4B5FD"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#F5F3FF]">
                  Virtual Coffee &amp; Project Chat
                </h3>
                <p className="text-xs sm:text-sm text-[#C4B5FD]/80">
                  Always excited to brainstorm AI workflows, web apps, and fresh engineering challenges.
                </p>
              </div>
            </div>
          </div>

          <div className="relative mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {COLLABORATION_AUDIENCES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#F5F3FF]">
                    <Icon className="w-4 h-4 text-[#FDE68A]" aria-hidden="true" />
                    <span>{item.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C4B5FD]/80">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="relative mt-6 flex flex-wrap items-center gap-4">
            <MagneticWrapper>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#F59E0B]/90 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(236,72,153,0.25)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060818]"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </MagneticWrapper>

            <span className="text-xs text-[#C4B5FD]/75">
              Jumps straight to email &amp; message form below
            </span>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
