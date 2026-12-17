import { useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { CHARACTER_ASSETS, CharacterPoseId } from '../data/characterAssets';
import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import { CharacterAvatar } from './CharacterAvatar';
import { MagneticWrapper } from './MagneticButton';

interface HeroSectionProps {
  onOpenResume: () => void;
}

/**
 * Hero left-side poses (starting with yellow-coat main hero character).
 * Black-coat character ('tablet') remains strictly reserved for the custom mouse cursor.
 */
const HERO_CHARACTER_POSES: CharacterPoseId[] = [
  'wink',
  'heart',
  'present',
  'wave',
  'idea',
  'casual',
];

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [selectedPose, setSelectedPose] = useState<CharacterPoseId>('wink');
  const activePose = CHARACTER_ASSETS[selectedPose];

  return (
    <section id="home" className="relative z-10 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Consistent Two-Column Layout: LEFT ~40% Characters, RIGHT ~60% Introduction */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* LEFT COLUMN (~40%): Large Yellow-Coat Character + Orbital Ring + Pose Switcher */}
          <div className="md:col-span-5 flex flex-col items-center justify-center">
            <div className="relative flex flex-col items-center justify-center rounded-3xl border border-[#C4B5FD]/25 bg-gradient-to-b from-[#13113A]/65 via-[#0B0E26]/65 to-[#080B20]/75 backdrop-blur-md p-5 sm:p-7 w-full max-w-[390px] shadow-[0_0_60px_rgba(167,139,250,0.16)]">
              {/* Floating Interactive Companion Pose Badges around Main Character (LEFT column only) */}
              <button
                type="button"
                onClick={() => setSelectedPose('wave')}
                aria-label="Switch to Wave & Smile pose"
                title="Wave & Smile"
                className={`hidden sm:flex absolute left-3 top-6 z-20 h-13 w-13 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${
                  selectedPose === 'wave'
                    ? 'border-[#F472B6] bg-[#F472B6]/20 shadow-[0_0_20px_rgba(244,114,182,0.35)]'
                    : 'border-[#C4B5FD]/30 bg-[#0D102D]/85 hover:border-[#F472B6]/60'
                }`}
              >
                <img
                  src={CHARACTER_ASSETS.wave.src}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 object-contain"
                />
              </button>

              <button
                type="button"
                onClick={() => setSelectedPose('idea')}
                aria-label="Switch to Aha! Moment pose"
                title="Aha! Moment"
                className={`hidden sm:flex absolute right-3 top-10 z-20 h-13 w-13 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${
                  selectedPose === 'idea'
                    ? 'border-[#FDE047] bg-[#FDE047]/15 shadow-[0_0_20px_rgba(253,224,71,0.3)]'
                    : 'border-[#C4B5FD]/30 bg-[#0D102D]/85 hover:border-[#FDE047]/60'
                }`}
              >
                <img
                  src={CHARACTER_ASSETS.idea.src}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 object-contain"
                />
              </button>

              <CharacterAvatar
                poseId={selectedPose}
                size="lg"
                showOrbitalRings
                floatAnimation
                glowVariant="hero-radiant"
              />

              {/* Pose Switcher inside Left Character Stage */}
              <div className="mt-4 w-full border-t border-white/10 pt-3.5">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="font-medium text-[#FDE68A]">{activePose.label}</span>
                  <span className="font-mono text-[#C4B5FD]/75 tabular-nums">
                    {HERO_CHARACTER_POSES.indexOf(selectedPose) + 1} / {HERO_CHARACTER_POSES.length}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Switch hero character pose"
                  className="grid grid-cols-6 gap-1.5"
                >
                  {HERO_CHARACTER_POSES.map((poseId) => {
                    const pose = CHARACTER_ASSETS[poseId];
                    const isActive = selectedPose === poseId;
                    return (
                      <button
                        key={poseId}
                        type="button"
                        onClick={() => setSelectedPose(poseId)}
                        title={pose.label}
                        aria-label={`Select pose: ${pose.label}`}
                        aria-pressed={isActive}
                        className={`flex h-11 items-center justify-center rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${
                          isActive
                            ? 'border-[#FDE047]/80 bg-gradient-to-b from-[#FDE047]/15 to-[#F472B6]/20 shadow-[0_0_14px_rgba(244,114,182,0.25)] scale-[1.03]'
                            : 'border-white/10 bg-white/[0.03] hover:border-[#C4B5FD]/45 hover:bg-white/[0.07]'
                        }`}
                      >
                        <img
                          src={pose.src}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="h-8 w-8 object-contain"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (~60%): Greeting, Name, Subtitle, Description, Buttons, Socials & Highlights */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <p className="text-base sm:text-lg font-medium text-[#FDE68A]">
              Hi, I&apos;m
            </p>

            <h1 className="mt-2 font-serif-heading text-4xl font-bold tracking-tight text-[#F5F3FF] sm:text-5xl lg:text-[3.7rem] leading-[1.06] [text-wrap:balance]">
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-base sm:text-lg font-semibold tracking-wide text-[#F472B6]">
              {PROFILE.subtitle}
            </p>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#E9D5FF]/90 [text-wrap:balance]">
              I build impactful, intelligent and user-centric solutions with technology.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <MagneticWrapper>
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#F59E0B]/90 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(236,72,153,0.28)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060818]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.18}>
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#C4B5FD]/30 bg-white/[0.04] backdrop-blur-sm px-5 py-3 text-sm font-medium text-[#F5F3FF] transition-colors duration-150 hover:border-[#F472B6]/60 hover:bg-white/[0.09] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                >
                  <Mail className="w-4 h-4 text-[#F472B6]" aria-hidden="true" />
                  <span>Get in Touch</span>
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.15}>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-transparent px-4 py-3 text-sm font-medium text-[#C4B5FD] transition-colors duration-150 hover:border-[#FDE68A]/45 hover:text-[#FDE68A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Resume</span>
                </button>
              </MagneticWrapper>
            </div>

            {/* Social Profile Links */}
            <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-white/10 pt-5 text-sm">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[#E9D5FF]/85 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded"
              >
                <Github className="w-4 h-4 text-[#C4B5FD]" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[#E9D5FF]/85 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded"
              >
                <Linkedin className="w-4 h-4 text-[#F472B6]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="hidden sm:inline-flex items-center gap-2 text-[#C4B5FD]/80 hover:text-[#FDE68A] transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] rounded"
              >
                <span>{PROFILE.email}</span>
              </a>
            </div>

            {/* Compact 2x2 Highlights inside Right Column */}
            <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="bg-[#090C22]/85 backdrop-blur-md px-4 py-3">
                  <p className="text-[11px] text-[#C4B5FD]/70">{item.label}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F5F3FF] tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-[11px] text-[#A78BFA]/85">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
