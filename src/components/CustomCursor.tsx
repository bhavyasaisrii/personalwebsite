import { useEffect, useRef, useState } from 'react';

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  rotation: number;
}

interface CosmicRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface CustomCursorProps {
  enabled: boolean;
}

const SPARKLE_COLORS = ['#C4B5FD', '#F472B6', '#A78BFA', '#F9A8D4', '#DDD6FE'];
const CURSOR_CHARACTER_SRC = '/assets/characters/14-holding-tablet.png';

export function CustomCursor({ enabled }: CustomCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const followerRef = useRef<HTMLDivElement | null>(null);

  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [assetLoaded, setAssetLoaded] = useState(false);
  const [assetError, setAssetError] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const pointerMql = window.matchMedia('(pointer: fine)');
    const coarseMql = window.matchMedia('(pointer: coarse)');
    const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      const hasTouch =
        coarseMql.matches ||
        ('ontouchstart' in window && navigator.maxTouchPoints > 0 && !pointerMql.matches);
      setIsFinePointer(pointerMql.matches);
      setIsTouchDevice(hasTouch);
      setIsReducedMotion(motionMql.matches);
    };
    sync();

    pointerMql.addEventListener('change', sync);
    coarseMql.addEventListener('change', sync);
    motionMql.addEventListener('change', sync);
    return () => {
      pointerMql.removeEventListener('change', sync);
      coarseMql.removeEventListener('change', sync);
      motionMql.removeEventListener('change', sync);
    };
  }, []);

  // Preload miniature black-blazer character illustration; fall back cleanly to native cursor if unavailable
  useEffect(() => {
    let mounted = true;
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      if (mounted) {
        setAssetLoaded(true);
        setAssetError(false);
      }
    };
    img.onerror = () => {
      if (mounted) {
        setAssetLoaded(false);
        setAssetError(true);
      }
    };
    img.src = CURSOR_CHARACTER_SRC;
    return () => {
      mounted = false;
    };
  }, []);

  const canUseCustomCursor =
    enabled && isFinePointer && !isTouchDevice && !isReducedMotion && assetLoaded && !assetError;

  useEffect(() => {
    const root = document.documentElement;
    if (canUseCustomCursor) {
      root.classList.add('cosmic-cursor-active');
    } else {
      root.classList.remove('cosmic-cursor-active');
    }
    return () => {
      root.classList.remove('cosmic-cursor-active');
    };
  }, [canUseCustomCursor]);

  useEffect(() => {
    if (!canUseCustomCursor) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: SparkleParticle[] = [];
    const ripples: CosmicRipple[] = [];

    let targetX = -120;
    let targetY = -120;
    let currentX = -120;
    let currentY = -120;
    let lastSparkleX = -120;
    let lastSparkleY = -120;
    let rafId = 0;
    let clickTimeout: number | undefined;

    const spawnSparkles = (x: number, y: number, burst = false) => {
      const count = burst ? 10 : 1;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 0.9 + Math.random() * 1.9 : 0.15 + Math.random() * 0.55;
        particles.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + 10 + (Math.random() - 0.5) * 12,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed + 0.18,
          size: burst ? 3.5 + Math.random() * 3.5 : 2.5 + Math.random() * 3,
          alpha: 0.95,
          decay: burst ? 0.024 : 0.032,
          color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
          rotation: Math.random() * Math.PI,
        });
      }
      if (particles.length > 64) {
        particles.splice(0, particles.length - 64);
      }
    };

    const spawnRipple = (x: number, y: number) => {
      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius: 46,
        alpha: 0.85,
        color: '#F472B6',
      });
      ripples.push({
        x,
        y,
        radius: 2,
        maxRadius: 32,
        alpha: 0.75,
        color: '#C4B5FD',
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (!isVisible) {
        currentX = e.clientX;
        currentY = e.clientY;
        setIsVisible(true);
      }
      targetX = e.clientX;
      targetY = e.clientY;

      const dist = Math.hypot(targetX - lastSparkleX, targetY - lastSparkleY);
      if (dist >= 12) {
        spawnSparkles(targetX, targetY);
        lastSparkleX = targetX;
        lastSparkleY = targetY;
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, select')
      );
      setIsHoveringInteractive(interactive);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      setIsClicking(true);
      spawnSparkles(e.clientX, e.clientY, true);
      spawnRipple(e.clientX, e.clientY);
      window.clearTimeout(clickTimeout);
      clickTimeout = window.setTimeout(() => setIsClicking(false), 260);
    };

    const onLeave = () => {
      setIsVisible(false);
    };

    const drawSparkleStar = (
      x: number,
      y: number,
      radius: number,
      rotation: number,
      color: string,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.beginPath();
      const inner = radius * 0.3;
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? radius : inner;
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (now: number) => {
      // Smooth spring-like follower interpolation + subtle floating motion
      currentX += (targetX - currentX) * 0.28;
      currentY += (targetY - currentY) * 0.28;
      const floatY = Math.sin(now * 0.004) * 2.5;

      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${currentX}px, ${currentY + floatY}px, 0)`;
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Update & draw cosmic click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.14 + 0.6;
        r.alpha -= 0.032;
        if (r.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, r.alpha);
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Update & draw trailing lavender/pink sparkles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.rotation += 0.05;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        drawSparkleStar(p.x, p.y, p.size, p.rotation, p.color, p.alpha);
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(clickTimeout);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [canUseCustomCursor, isVisible]);

  if (!canUseCustomCursor) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9998]"
      />

      {/* Miniature Black-Blazer Character Cursor */}
      <div
        ref={followerRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-[22%] -translate-y-[18%] transition-opacity duration-150 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Soft Cosmic Halo Aura */}
        <div
          className={`relative flex items-center justify-center transition-transform duration-200 ease-out ${
            isClicking
              ? 'scale-115 -rotate-12 -translate-y-1.5'
              : isHoveringInteractive
                ? 'scale-110 rotate-6'
                : 'scale-100 rotate-0'
          }`}
        >
          <span
            className={`absolute inset-1 rounded-full blur-md transition-opacity duration-200 ${
              isHoveringInteractive || isClicking
                ? 'bg-[#F472B6]/45 opacity-100'
                : 'bg-[#A78BFA]/30 opacity-75'
            }`}
          />

          {/* Subtle Precision Hotspot Dot at Pointer Origin */}
          <span
            className={`absolute left-2.5 top-2 h-2 w-2 rounded-full transition-colors duration-150 ${
              isHoveringInteractive ? 'bg-[#F472B6] shadow-[0_0_8px_#F472B6]' : 'bg-[#DDD6FE]/90 shadow-[0_0_6px_#C4B5FD]'
            }`}
          />

          <img
            src={CURSOR_CHARACTER_SRC}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setAssetError(true)}
            className="relative h-14 w-14 object-contain drop-shadow-[0_6px_14px_rgba(6,8,24,0.85)]"
          />
        </div>
      </div>
    </>
  );
}
