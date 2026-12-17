import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { CharacterPoseId, getCharacterAsset } from '../data/characterAssets';

interface CharacterAvatarProps {
  poseId: CharacterPoseId;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showOrbitalRings?: boolean;
  floatAnimation?: boolean;
  glowVariant?: 'cosmic' | 'hero-radiant';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<CharacterAvatarProps['size']>, string> = {
  sm: 'w-24 h-24',
  md: 'w-44 h-44 sm:w-52 sm:h-52',
  lg: 'w-60 h-60 sm:w-72 sm:h-72',
  hero: 'w-64 h-64 sm:w-76 sm:h-76 md:w-[300px] md:h-[300px] lg:w-[370px] lg:h-[370px]',
};

export function CharacterAvatar({
  poseId,
  size = 'md',
  showOrbitalRings = false,
  floatAnimation = false,
  glowVariant = 'cosmic',
  className = '',
}: CharacterAvatarProps) {
  const asset = getCharacterAsset(poseId);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === asset.src;
  const isHeroRadiant = glowVariant === 'hero-radiant';

  return (
    <div
      className={`relative flex items-center justify-center select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      {/* Cosmic Nebula Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2 rounded-full blur-2xl ${
          isHeroRadiant ? 'opacity-65' : 'opacity-45'
        }`}
        style={{
          background: isHeroRadiant
            ? `radial-gradient(circle at 48% 42%, rgba(253, 224, 71, 0.24), rgba(244, 114, 182, 0.28) 42%, rgba(167, 139, 250, 0.22) 68%, transparent 82%)`
            : `radial-gradient(circle at 45% 40%, ${asset.accentColor}44, rgba(167, 139, 250, 0.22) 50%, transparent 75%)`,
        }}
      />

      {/* Glowing Orbital Rings */}
      {showOrbitalRings && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <svg
            viewBox="0 0 400 400"
            className="w-full h-full overflow-visible"
            fill="none"
          >
            {isHeroRadiant && (
              <circle
                cx="200"
                cy="200"
                r="176"
                stroke="url(#heroHaloRing)"
                strokeWidth="1.5"
                opacity="0.65"
              />
            )}

            {/* Outer tilted orbital ring */}
            <g className="origin-center animate-orbit-slow">
              <ellipse
                cx="200"
                cy="200"
                rx="188"
                ry="160"
                transform="rotate(-18 200 200)"
                stroke="url(#orbitGradOuter)"
                strokeWidth={isHeroRadiant ? '1.35' : '1'}
                strokeDasharray="6 8"
                opacity={isHeroRadiant ? '0.78' : '0.55'}
              />
              <circle cx="388" cy="200" r="4" fill="#F472B6" />
              <circle cx="12" cy="200" r="3" fill={isHeroRadiant ? '#FDE047' : '#C4B5FD'} />
            </g>

            {/* Inner counter-rotating ring */}
            <g className="origin-center animate-orbit-reverse">
              <ellipse
                cx="200"
                cy="200"
                rx="154"
                ry="180"
                transform="rotate(24 200 200)"
                stroke="url(#orbitGradInner)"
                strokeWidth={isHeroRadiant ? '1.25' : '1'}
                opacity={isHeroRadiant ? '0.62' : '0.4'}
              />
              <circle cx="200" cy="20" r="3.5" fill="#C4B5FD" />
            </g>

            <defs>
              <linearGradient id="heroHaloRing" x1="24" y1="24" x2="376" y2="376" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDE047" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#F472B6" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="orbitGradOuter" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={isHeroRadiant ? '#FDE047' : '#C4B5FD'} />
                <stop offset="50%" stopColor="#F472B6" />
                <stop offset="100%" stopColor="#A78BFA" />
              </linearGradient>
              <linearGradient id="orbitGradInner" x1="400" y1="0" x2="0" y2="400" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F472B6" />
                <stop offset="50%" stopColor="#C4B5FD" />
                <stop offset="100%" stopColor={isHeroRadiant ? '#FDE047' : '#A78BFA'} />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}

      {/* Character Illustration or Resilient Styled Fallback */}
      {!hasError ? (
        <div
          className={`relative z-10 w-[86%] h-[86%] flex items-center justify-center ${
            floatAnimation ? 'animate-gentle-float' : ''
          }`}
        >
          <img
            key={asset.src}
            src={asset.src}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailedSrc(asset.src)}
            className="animate-pose-enter w-full h-full object-contain drop-shadow-[0_18px_36px_rgba(7,9,26,0.75)]"
            loading={size === 'hero' ? 'eager' : 'lazy'}
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label={asset.alt}
          className="relative z-10 w-3/4 h-3/4 rounded-full border border-[#C4B5FD]/30 bg-[#16123B]/80 flex flex-col items-center justify-center p-4 text-center"
        >
          <Sparkles className="w-7 h-7 text-[#F472B6] mb-2" />
          <span className="text-xs font-medium text-[#E9D5FF]">{asset.label}</span>
        </div>
      )}
    </div>
  );
}
