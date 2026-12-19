import { useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, User } from 'lucide-react';
import heroPortraitImg from '../assets/images/hero_fullbody_portrait_1797562682094.jpg';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative z-10 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Editorial Typography & Engineer Introduction */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1 animate-fade-up">
            <div>
              <p className="font-mono text-xs sm:text-[13px] tracking-wide text-[#A78BFA]">
                {PROFILE.greeting}
              </p>

              <h1 className="mt-4 font-serif-heading text-4xl font-semibold tracking-[-0.025em] text-[#F5F5FA] sm:text-6xl lg:text-[4.25rem] leading-[1.03] [text-wrap:balance]">
                {PROFILE.name}
              </h1>

              <p className="mt-5 max-w-2xl text-lg sm:text-xl font-medium leading-snug text-[#D8D7E8] [text-wrap:balance]">
                {PROFILE.headline}
              </p>

              <p className="mt-4 max-w-[60ch] text-[15px] sm:text-base leading-[1.7] text-[#9E9DB8]">
                {PROFILE.heroDescription}
              </p>

              {/* Prominent Primary Actions */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7C3AED] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070913]"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#F5F5FA] transition-colors duration-150 hover:border-[#A78BFA]/50 hover:bg-white/[0.07] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  <Download className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-[#C4C2D6] transition-colors duration-150 hover:border-white/25 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  <Mail className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </div>
            </div>

            {/* Social & Direct Links Footer inside Hero */}
            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[0.08] pt-6 text-sm">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[#D8D7E8] hover:text-white transition-colors whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              >
                <Github className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[#D8D7E8] hover:text-white transition-colors whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              >
                <Linkedin className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="text-xs sm:text-sm font-mono text-[#9E9DB8] hover:text-[#F5F5FA] transition-colors truncate rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* RIGHT: Full-Body Semi-Realistic Editorial Portrait Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-up">
            <div className="relative w-full max-w-[400px] lg:max-w-none overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0F1E]">
              <div className="relative aspect-[3/4] w-full lg:h-full lg:min-h-[540px]">
                {!portraitFailed ? (
                  <img
                    src={heroPortraitImg}
                    alt="Full-body semi-realistic editorial illustration of Bhavya Sai Sri in tailored charcoal-navy attire"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#0D1222] p-8 text-center">
                    <User className="h-10 w-10 text-[#A78BFA] mb-3" aria-hidden="true" />
                    <p className="font-serif-heading text-xl font-semibold text-[#F5F5FA]">
                      {PROFILE.name}
                    </p>
                    <p className="mt-1 text-xs text-[#9E9DB8]">{PROFILE.role}</p>
                  </div>
                )}

                {/* Subtle Bottom Scrim for Legible Editorial Caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070913]/95 via-[#070913]/45 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-5 py-4 text-xs text-[#D8D7E8]">
                  <span>KLH University</span>
                  <span aria-hidden="true" className="text-white/25">
                    /
                  </span>
                  <span className="font-mono tabular-nums text-[#C4B5FD]">
                    B.Tech CSE · 2024–2028
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
