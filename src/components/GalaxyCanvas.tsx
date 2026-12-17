import { useEffect, useRef } from 'react';

interface StarParticle {
  angle: number;
  baseRadius: number;
  angularSpeed: number;
  size: number;
  brightness: number;
  twinklePhase: number;
  twinkleSpeed: number;
  depth: number;
  isArm: boolean;
  color: string;
  offsetX: number;
  offsetY: number;
  vx: number;
  vy: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  color: string;
}

const STAR_COLORS = [
  '#E9D5FF',
  '#C4B5FD',
  '#A78BFA',
  '#F472B6',
  '#F9A8D4',
  '#DDD6FE',
  '#F5F3FF',
];

export function GalaxyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionMql.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: StarParticle[] = [];
    let shootingStars: ShootingStar[] = [];
    let rafId = 0;

    // Mouse & scroll tracking for smooth repulsion and parallax
    let mouseX = -9999;
    let mouseY = -9999;
    let mouseActive = false;
    let normMouseX = 0;
    let normMouseY = 0;
    let smoothParallaxX = 0;
    let smoothParallaxY = 0;
    let scrollY = window.scrollY;

    const buildParticles = () => {
      const isMobile = width < 640;
      const isTablet = width >= 640 && width < 1024;
      const total = isMobile ? 220 : isTablet ? 360 : 540;
      const maxDim = Math.max(width, height);
      const arms = 3;
      const next: StarParticle[] = [];

      for (let i = 0; i < total; i++) {
        const isArm = i < total * 0.68;
        const depth = 0.25 + Math.random() * 0.75;

        let baseRadius: number;
        let angle: number;

        if (isArm) {
          // Spiral galaxy distribution inspired by tilted spiral arms
          const t = Math.pow(Math.random(), 0.78);
          baseRadius = 26 + t * (maxDim * 0.54);
          const armIndex = i % arms;
          const armBaseAngle = (armIndex * Math.PI * 2) / arms;
          const spiralTwist = (baseRadius / (maxDim * 0.54)) * 3.1;
          const spread = (Math.random() - 0.5) * (0.42 + t * 0.52);
          angle = armBaseAngle + spiralTwist + spread;
        } else {
          // Ambient cosmic stars distributed smoothly across the full viewport
          baseRadius = 40 + Math.sqrt(Math.random()) * (maxDim * 0.76);
          angle = Math.random() * Math.PI * 2;
        }

        // Keplerian-inspired gentle speed: inner core orbits slightly faster, outer stars glide calmly
        const angularSpeed = (0.045 + (1 - Math.min(1, baseRadius / (maxDim * 0.7))) * 0.085) * (0.65 + depth * 0.5);

        next.push({
          angle,
          baseRadius,
          angularSpeed,
          size: isArm ? 0.7 + Math.random() * 1.55 : 0.65 + Math.random() * 1.4,
          brightness: 0.35 + Math.random() * 0.65,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 1.1 + Math.random() * 2.2,
          depth,
          isArm,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          offsetX: 0,
          offsetY: 0,
          vx: 0,
          vy: 0,
        });
      }

      particles = next;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
      if (reducedMotion) {
        drawFrame(0, 0);
      }
    };

    const drawGalacticCoreGlow = (cx: number, cy: number) => {
      const coreRadius = Math.min(width, height) * 0.42;
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, coreRadius);
      grad.addColorStop(0, 'rgba(167, 139, 250, 0.24)');
      grad.addColorStop(0.28, 'rgba(124, 58, 237, 0.14)');
      grad.addColorStop(0.62, 'rgba(236, 72, 153, 0.06)');
      grad.addColorStop(1, 'rgba(6, 8, 24, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      ctx.fill();
    };

    const spawnShootingStar = () => {
      const startX = width * (0.15 + Math.random() * 0.75);
      const startY = height * (0.04 + Math.random() * 0.35);
      const speed = 7 + Math.random() * 4;
      const angle = Math.PI * (0.68 + Math.random() * 0.14);
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 65 + Math.random() * 55,
        life: 0,
        maxLife: 38 + Math.random() * 20,
        color: Math.random() > 0.45 ? '#F9A8D4' : '#DDD6FE',
      });
    };

    const drawFrame = (dt: number, elapsedSec: number) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle smooth parallax toward pointer & scroll
      smoothParallaxX += (normMouseX * 18 - smoothParallaxX) * 0.06;
      smoothParallaxY += (normMouseY * 14 - smoothParallaxY) * 0.06;
      const scrollParallax = (scrollY * 0.05) % (height * 0.4);

      const centerX = width * 0.52;
      const centerY = height * 0.46 - scrollParallax * 0.25;
      const tiltY = 0.62; // Perspective ellipse compression matching spiral galaxy
      const tiltRot = -0.18;
      const cosRot = Math.cos(tiltRot);
      const sinRot = Math.sin(tiltRot);

      drawGalacticCoreGlow(centerX + smoothParallaxX * 0.4, centerY + smoothParallaxY * 0.4);

      const repelRadius = width < 640 ? 95 : 145;
      const repelRadiusSq = repelRadius * repelRadius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          // Visual anticlockwise rotation: decreasing angle in screen coordinates (+y down)
          p.angle -= p.angularSpeed * dt;
        }

        const localX = Math.cos(p.angle) * p.baseRadius;
        const localY = Math.sin(p.angle) * p.baseRadius * (p.isArm ? tiltY : 0.78);

        const rotX = localX * cosRot - localY * sinRot;
        const rotY = localX * sinRot + localY * cosRot;

        const targetX = centerX + rotX + smoothParallaxX * p.depth;
        const targetY = centerY + rotY + smoothParallaxY * p.depth - scrollParallax * p.depth * 0.35;

        if (!reducedMotion) {
          const curX = targetX + p.offsetX;
          const curY = targetY + p.offsetY;

          if (mouseActive) {
            const dx = curX - mouseX;
            const dy = curY - mouseY;
            const distSq = dx * dx + dy * dy;

            if (distSq < repelRadiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const strength = 1 - dist / repelRadius;
              const force = strength * strength * 4.4 * (0.65 + p.depth * 0.5);
              const nx = dx / dist;
              const ny = dy / dist;
              // Radial repulsion + subtle anticlockwise swirl deflection
              p.vx += (nx - ny * 0.22) * force;
              p.vy += (ny + nx * 0.22) * force;
            }
          }

          // Smooth spring return back to moving orbital path
          const springK = 0.045;
          const damping = 0.87;
          p.vx += -p.offsetX * springK;
          p.vy += -p.offsetY * springK;
          p.vx *= damping;
          p.vy *= damping;

          p.offsetX += p.vx;
          p.offsetY += p.vy;
        }

        const px = targetX + p.offsetX;
        const py = targetY + p.offsetY;

        // Skip off-screen particles for performance
        if (px < -10 || px > width + 10 || py < -10 || py > height + 10) continue;

        const twinkle = reducedMotion
          ? 0.85
          : 0.65 + 0.35 * Math.sin(elapsedSec * p.twinkleSpeed + p.twinklePhase);
        const alpha = Math.min(1, p.brightness * twinkle * (0.45 + p.depth * 0.55));
        const r = p.size * (0.75 + p.depth * 0.45);

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();

        // Subtle soft halo on brighter foreground stars
        if (p.depth > 0.72 && p.size > 1.35) {
          ctx.globalAlpha = alpha * 0.25;
          ctx.beginPath();
          ctx.arc(px, py, r * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Shooting stars
      if (!reducedMotion) {
        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const s = shootingStars[i];
          s.x += s.vx;
          s.y += s.vy;
          s.life += 1;

          const progress = s.life / s.maxLife;
          const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
          if (s.life >= s.maxLife) {
            shootingStars.splice(i, 1);
            continue;
          }

          const mag = Math.hypot(s.vx, s.vy) || 1;
          const tailX = s.x - (s.vx / mag) * s.length;
          const tailY = s.y - (s.vy / mag) * s.length;

          const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
          grad.addColorStop(0, s.color);
          grad.addColorStop(1, 'rgba(196, 181, 253, 0)');

          ctx.globalAlpha = Math.max(0, fade * 0.85);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
    };

    let lastTime = performance.now();
    let nextMeteorTime = lastTime + 2400;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (now >= nextMeteorTime && shootingStars.length < 2) {
        spawnShootingStar();
        nextMeteorTime = now + 3800 + Math.random() * 4200;
      }

      drawFrame(dt, now / 1000);
      rafId = requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      mouseActive = true;
      normMouseX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      normMouseY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    const onPointerLeave = () => {
      mouseActive = false;
      normMouseX = 0;
      normMouseY = 0;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onMotionChange = () => {
      reducedMotion = motionMql.matches;
      cancelAnimationFrame(rafId);
      if (reducedMotion) {
        drawFrame(0, 0);
      } else {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    motionMql.addEventListener('change', onMotionChange);

    if (reducedMotion) {
      drawFrame(0, 0);
    } else {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      motionMql.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
