export function CosmicBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Minimal Obsidian-Navy Editorial Canvas with Restrained Directional Studio Lighting */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 78% 12%, rgba(139, 92, 246, 0.085), transparent 62%), radial-gradient(ellipse 55% 40% at 15% 8%, rgba(30, 41, 82, 0.28), transparent 60%), linear-gradient(180deg, #070913 0%, #090D1A 52%, #070913 100%)',
        }}
      />

      {/* Hairline Architectural Column Rule Accents (Desktop Only) */}
      <div className="mx-auto hidden h-full max-w-6xl border-x border-white/[0.025] lg:block" />
    </div>
  );
}
