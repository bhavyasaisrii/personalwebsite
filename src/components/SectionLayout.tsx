import { ReactNode } from 'react';
import { CharacterPoseId } from '../data/characterAssets';
import { CharacterAvatar } from './CharacterAvatar';
import { Reveal } from './Reveal';

interface SectionLayoutProps {
  id: string;
  poseId: CharacterPoseId;
  glowVariant?: 'cosmic' | 'hero-radiant';
  children: ReactNode;
  leftFooter?: ReactNode;
  className?: string;
}

/**
 * Consistent two-column section layout across the entire portfolio:
 * - LEFT (~40% / md:col-span-5): Illustrated character vertically centered with orbital decorations.
 * - RIGHT (~60% / md:col-span-7): Section heading, cards, text, buttons, and links.
 * Stacks character above content on mobile only (< md).
 */
export function SectionLayout({
  id,
  poseId,
  glowVariant = 'cosmic',
  children,
  leftFooter,
  className = '',
}: SectionLayoutProps) {
  return (
    <section
      id={id}
      className={`relative z-10 border-t border-white/10 py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
            {/* LEFT COLUMN (~40%): Vertically centered character illustration */}
            <div className="md:col-span-5 flex flex-col items-center justify-center">
              <div className="relative flex flex-col items-center justify-center rounded-3xl border border-[#C4B5FD]/20 bg-gradient-to-b from-[#121036]/60 via-[#0B0E26]/65 to-[#080A1E]/75 backdrop-blur-md p-6 sm:p-8 w-full max-w-[390px] shadow-[0_0_50px_rgba(124,58,237,0.14)]">
                <CharacterAvatar
                  poseId={poseId}
                  size="lg"
                  showOrbitalRings
                  floatAnimation
                  glowVariant={glowVariant}
                />
                {leftFooter && (
                  <div className="mt-4 w-full border-t border-white/10 pt-4">
                    {leftFooter}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN (~60%): All section heading, text, cards, buttons & links */}
            <div className="md:col-span-7 flex flex-col justify-center">
              {children}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
