import { GalaxyCanvas } from './GalaxyCanvas';

export function CosmicBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Midnight Navy & Deep Purple Nebula Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 60% at 22% 14%, rgba(76, 29, 149, 0.36), transparent 65%), radial-gradient(ellipse 65% 50% at 84% 22%, rgba(236, 72, 153, 0.16), transparent 60%), radial-gradient(ellipse 75% 65% at 50% 88%, rgba(49, 46, 129, 0.32), transparent 70%), linear-gradient(180deg, #060818 0%, #0B0D27 52%, #060818 100%)',
        }}
      />

      {/* Interactive Anticlockwise Galaxy Particle Canvas */}
      <GalaxyCanvas />

      {/* Subtle Orbital Grid Arcs */}
      <svg
        className="absolute -top-36 left-1/2 -translate-x-1/2 w-[1440px] h-[920px] opacity-[0.14] z-[2]"
        viewBox="0 0 1440 920"
        fill="none"
      >
        <ellipse
          cx="720"
          cy="360"
          rx="630"
          ry="245"
          transform="rotate(-9 720 360)"
          stroke="#C4B5FD"
          strokeWidth="0.8"
          strokeDasharray="4 10"
        />
        <ellipse
          cx="720"
          cy="380"
          rx="475"
          ry="180"
          transform="rotate(6 720 380)"
          stroke="#F472B6"
          strokeWidth="0.7"
        />
      </svg>

      {/* Elegant Ringed Planet (Upper Right Sky) */}
      <div className="absolute right-[-30px] top-20 sm:right-10 sm:top-24 z-[2] opacity-65 animate-planet-drift">
        <svg width="150" height="120" viewBox="0 0 150 120" fill="none">
          <defs>
            <radialGradient id="planetSphere" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#DDD6FE" />
              <stop offset="45%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </radialGradient>
            <linearGradient id="planetRing" x1="12" y1="78" x2="138" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F472B6" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#F472B6" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          {/* Back Ring */}
          <path
            d="M 18 76 A 64 18 -18 0 1 132 44"
            stroke="url(#planetRing)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.45"
          />
          {/* Planet Body */}
          <circle cx="75" cy="60" r="28" fill="url(#planetSphere)" />
          {/* Front Ring */}
          <path
            d="M 132 44 A 64 18 -18 0 1 18 76"
            stroke="url(#planetRing)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Subtle Distant Lavender Crescent Orb (Lower Left Sky) */}
      <div className="hidden md:block absolute left-10 bottom-20 z-[2] opacity-45">
        <svg width="86" height="86" viewBox="0 0 86 86" fill="none">
          <defs>
            <radialGradient id="moonOrb" cx="32%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#F9A8D4" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#6D28D9" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0B0E24" stopOpacity="0.1" />
            </radialGradient>
          </defs>
          <circle cx="43" cy="43" r="26" fill="url(#moonOrb)" />
          <circle cx="43" cy="43" r="37" stroke="#C4B5FD" strokeOpacity="0.2" strokeDasharray="3 7" />
        </svg>
      </div>
    </div>
  );
}
