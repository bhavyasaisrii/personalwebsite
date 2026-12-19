import { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'interactive' | 'project' | 'native';

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  hue: 'violet' | 'blue' | 'white';
}

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

const MAGNETIC_SELECTOR = 'a, button, [role="button"], summary';
const NATIVE_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"], [data-cursor="native"]';
const PROJECT_CARD_SELECTOR = '[data-cursor="project"]';

export function AstraCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [clicking, setClicking] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  const orbRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>('default');

  useEffect(() => {
    const finePointerMq = window.matchMedia('(pointer: fine)');
    const hoverMq = window.matchMedia('(hover: hover)');
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluateCapability = () => {
      const isTouchOnly =
        navigator.maxTouchPoints > 0 && !finePointerMq.matches;
      const canEnable =
        finePointerMq.matches &&
        hoverMq.matches &&
        !reducedMotionMq.matches &&
        !isTouchOnly;
      setEnabled(canEnable);
    };

    evaluateCapability();
    finePointerMq.addEventListener('change', evaluateCapability);
    hoverMq.addEventListener('change', evaluateCapability);
    reducedMotionMq.addEventListener('change', evaluateCapability);

    return () => {
      finePointerMq.removeEventListener('change', evaluateCapability);
      hoverMq.removeEventListener('change', evaluateCapability);
      reducedMotionMq.removeEventListener('change', evaluateCapability);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (enabled && visible && mode !== 'native') {
      root.classList.add('astra-cursor-active');
    } else {
      root.classList.remove('astra-cursor-active');
    }
    return () => {
      root.classList.remove('astra-cursor-active');
    };
  }, [enabled, visible, mode]);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resizeCanvas = () => {
      if (!canvas || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const state = {
      targetX: window.innerWidth / 2,
      targetY: window.innerHeight / 2,
      orbX: window.innerWidth / 2,
      orbY: window.innerHeight / 2,
      vx: 0,
      vy: 0,
      auraX: window.innerWidth / 2,
      auraY: window.innerHeight / 2,
      lastTime: performance.now(),
      isPointerDown: false,
      isSelectingText: false,
      rafId: 0 as number | 0,
      running: false,
    };

    const trailHistory: { x: number; y: number }[] = [];
    const particles: TrailParticle[] = [];
    let rippleCounter = 0;

    const setCursorVisible = (next: boolean) => {
      if (visibleRef.current !== next) {
        visibleRef.current = next;
        setVisible(next);
      }
    };

    const setCursorMode = (next: CursorMode) => {
      if (modeRef.current !== next) {
        modeRef.current = next;
        setMode(next);
      }
    };

    const spawnParticle = (x: number, y: number, vx: number, vy: number) => {
      if (particles.length >= 22) particles.shift();
      const palette: TrailParticle['hue'][] = ['violet', 'blue', 'white'];
      const hue = palette[Math.floor(Math.random() * palette.length)];
      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: vx * 0.08 + (Math.random() - 0.5) * 18,
        vy: vy * 0.08 + (Math.random() - 0.5) * 18,
        life: 0,
        maxLife: 0.36 + Math.random() * 0.24,
        radius: hue === 'white' ? 1.15 : 1.7 + Math.random() * 1.1,
        hue,
      });
    };

    const inspectTarget = (clientX: number, clientY: number, rawTarget: EventTarget | null) => {
      const el = rawTarget instanceof Element ? rawTarget : null;

      if (state.isSelectingText) {
        setCursorMode('native');
        return { x: clientX, y: clientY };
      }

      if (el?.closest(NATIVE_INPUT_SELECTOR)) {
        setCursorMode('native');
        return { x: clientX, y: clientY };
      }

      const magneticEl = el?.closest(MAGNETIC_SELECTOR);
      if (magneticEl) {
        setCursorMode('interactive');
        const rect = magneticEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = centerX - clientX;
        const dy = centerY - clientY;
        const pull = 0.24;
        const maxOffset = 10;
        const offsetX = Math.max(-maxOffset, Math.min(maxOffset, dx * pull));
        const offsetY = Math.max(-maxOffset, Math.min(maxOffset, dy * pull));
        return { x: clientX + offsetX, y: clientY + offsetY };
      }

      if (el?.closest(PROJECT_CARD_SELECTOR)) {
        setCursorMode('project');
        return { x: clientX, y: clientY };
      }

      setCursorMode('default');
      return { x: clientX, y: clientY };
    };

    const startLoop = () => {
      if (state.running) return;
      state.running = true;
      state.lastTime = performance.now();
      state.rafId = window.requestAnimationFrame(tick);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - state.lastTime) / 1000, 0.035);
      state.lastTime = now;

      // Smooth damped spring physics for main orb
      const stiffness = 360;
      const damping = 30;
      const dx = state.targetX - state.orbX;
      const dy = state.targetY - state.orbY;
      const ax = stiffness * dx - damping * state.vx;
      const ay = stiffness * dy - damping * state.vy;

      state.vx += ax * dt;
      state.vy += ay * dt;
      state.orbX += state.vx * dt;
      state.orbY += state.vy * dt;

      // Softer lagging atmospheric aura
      const auraLerp = 1 - Math.exp(-12 * dt);
      state.auraX += (state.orbX - state.auraX) * auraLerp;
      state.auraY += (state.orbY - state.auraY) * auraLerp;

      const speed = Math.hypot(state.vx, state.vy);

      // Gentle directional elongation on fast glides, subtle & fluid
      const stretch = Math.min(speed / 2600, 0.14);
      const angle = speed > 18 ? Math.atan2(state.vy, state.vx) : 0;

      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${state.orbX}px, ${state.orbY}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${1 + stretch}, ${1 - stretch * 0.45})`;
      }
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${state.auraX}px, ${state.auraY}px, 0) translate(-50%, -50%)`;
      }

      // Update & render subtle trailing light ribbon + luminous motes
      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        if (visibleRef.current && modeRef.current !== 'native') {
          if (speed > 26) {
            trailHistory.push({ x: state.orbX, y: state.orbY });
            if (trailHistory.length > 10) trailHistory.shift();
            if (speed > 130 && Math.random() < 0.48) {
              spawnParticle(state.orbX, state.orbY, state.vx, state.vy);
            }
          } else if (trailHistory.length > 0) {
            trailHistory.shift();
          }

          if (trailHistory.length >= 2) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 1; i < trailHistory.length; i++) {
              const prev = trailHistory[i - 1];
              const curr = trailHistory[i];
              const progress = i / trailHistory.length;
              ctx.beginPath();
              ctx.moveTo(prev.x, prev.y);
              ctx.lineTo(curr.x, curr.y);
              ctx.strokeStyle =
                i % 2 === 0
                  ? `rgba(139, 92, 246, ${progress * 0.24})`
                  : `rgba(56, 189, 248, ${progress * 0.22})`;
              ctx.lineWidth = progress * (modeRef.current === 'project' ? 7 : 5);
              ctx.lineCap = 'round';
              ctx.stroke();
            }
            ctx.restore();
          }
        } else if (trailHistory.length > 0) {
          trailHistory.length = 0;
        }

        if (particles.length > 0) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.life += dt;
            if (p.life >= p.maxLife) {
              particles.splice(i, 1);
              continue;
            }
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            const alpha = (1 - p.life / p.maxLife) * 0.65;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            if (p.hue === 'violet') {
              ctx.fillStyle = `rgba(167, 139, 250, ${alpha})`;
            } else if (p.hue === 'blue') {
              ctx.fillStyle = `rgba(56, 189, 248, ${alpha})`;
            } else {
              ctx.fillStyle = `rgba(248, 250, 252, ${alpha * 0.85})`;
            }
            ctx.fill();
          }
          ctx.restore();
        }
      }

      const settled =
        Math.hypot(dx, dy) < 0.15 &&
        speed < 0.5 &&
        Math.hypot(state.orbX - state.auraX, state.orbY - state.auraY) < 0.2 &&
        particles.length === 0 &&
        trailHistory.length === 0;

      if (settled) {
        state.running = false;
        state.rafId = 0;
      } else {
        state.rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;

      if (!visibleRef.current) {
        state.orbX = e.clientX;
        state.orbY = e.clientY;
        state.auraX = e.clientX;
        state.auraY = e.clientY;
      }

      if (state.isPointerDown) {
        const sel = window.getSelection();
        if (sel && sel.type === 'Range' && sel.toString().length > 0) {
          state.isSelectingText = true;
        }
      } else if (state.isSelectingText) {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed) {
          state.isSelectingText = false;
        }
      }

      const resolved = inspectTarget(e.clientX, e.clientY, e.target);
      state.targetX = resolved.x;
      state.targetY = resolved.y;

      setCursorVisible(true);
      startLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      state.isPointerDown = true;

      const el = e.target instanceof Element ? e.target : null;
      if (el?.closest(NATIVE_INPUT_SELECTOR)) {
        setCursorMode('native');
        return;
      }

      setClicking(true);
      const id = ++rippleCounter;
      const rx = modeRef.current === 'interactive' ? state.orbX : e.clientX;
      const ry = modeRef.current === 'interactive' ? state.orbY : e.clientY;

      setRipples((prev) => [...prev.slice(-4), { id, x: rx, y: ry }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 540);

      for (let i = 0; i < 6; i++) {
        const theta = (Math.PI * 2 * i) / 6;
        spawnParticle(rx, ry, Math.cos(theta) * 480, Math.sin(theta) * 480);
      }
      startLoop();
    };

    const handlePointerUp = () => {
      state.isPointerDown = false;
      setClicking(false);
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        state.isSelectingText = false;
      }
    };

    const handleSelectionChange = () => {
      const sel = window.getSelection();
      if (state.isPointerDown && sel && !sel.isCollapsed && sel.toString().length > 0) {
        state.isSelectingText = true;
        setCursorMode('native');
      } else if (!state.isPointerDown && (!sel || sel.isCollapsed)) {
        state.isSelectingText = false;
      }
    };

    const handlePointerLeave = () => {
      setCursorVisible(false);
      state.isPointerDown = false;
      state.isSelectingText = false;
      setClicking(false);
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('selectionchange', handleSelectionChange);
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      if (state.rafId) window.cancelAnimationFrame(state.rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('selectionchange', handleSelectionChange);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isHidden = !visible || mode === 'native';
  const isInteractive = mode === 'interactive';
  const isProject = mode === 'project';

  const orbSizeClass = isInteractive
    ? 'h-9 w-9'
    : isProject
      ? 'h-8 w-8'
      : 'h-[22px] w-[22px]';

  const auraSizeClass = isProject
    ? 'h-24 w-24 opacity-85'
    : isInteractive
      ? 'h-16 w-16 opacity-80'
      : 'h-12 w-12 opacity-60';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Subtle Trailing Light Ribbon & Particles Canvas */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 transition-opacity duration-200 ${
          isHidden ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Soft Lagging Atmospheric Glow */}
      <div
        ref={auraRef}
        className={`absolute left-0 top-0 rounded-full blur-xl transition-[width,height,opacity] duration-200 will-change-transform ${
          isHidden ? 'h-10 w-10 opacity-0' : auraSizeClass
        }`}
        style={{
          background: isProject
            ? 'radial-gradient(circle, rgba(56,189,248,0.42) 0%, rgba(139,92,246,0.34) 48%, transparent 75%)'
            : 'radial-gradient(circle, rgba(139,92,246,0.34) 0%, rgba(56,189,248,0.22) 52%, transparent 76%)',
        }}
      />

      {/* Expanding Click Ripples */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="absolute left-0 top-0"
          style={{
            transform: `translate3d(${ripple.x}px, ${ripple.y}px, 0) translate(-50%, -50%)`,
          }}
        >
          <div
            className="astra-click-ripple h-14 w-14 rounded-full border border-[#C4B5FD]/80"
            style={{
              boxShadow:
                '0 0 18px rgba(139, 92, 246, 0.55), inset 0 0 12px rgba(56, 189, 248, 0.45)',
            }}
          />
        </div>
      ))}

      {/* Dimensional Glass Astra Core Orb */}
      <div
        ref={orbRef}
        className={`absolute left-0 top-0 rounded-full transition-[width,height,opacity,box-shadow] duration-200 ease-out will-change-transform ${orbSizeClass} ${
          isHidden ? 'opacity-0 scale-75' : 'opacity-100'
        }`}
        style={{
          boxShadow: isProject
            ? '0 0 22px rgba(56, 189, 248, 0.55), 0 0 38px rgba(139, 92, 246, 0.45), inset 0 0 10px rgba(255, 255, 255, 0.55)'
            : isInteractive
              ? '0 0 18px rgba(139, 92, 246, 0.55), 0 0 28px rgba(56, 189, 248, 0.38), inset 0 0 8px rgba(255, 255, 255, 0.5)'
              : clicking
                ? '0 0 24px rgba(255, 255, 255, 0.75), 0 0 36px rgba(56, 189, 248, 0.65)'
                : '0 0 14px rgba(139, 92, 246, 0.45), 0 0 22px rgba(56, 189, 248, 0.28), inset 0 0 6px rgba(255, 255, 255, 0.42)',
        }}
      >
        {/* Clipped Glass Sphere with Internal Fluid Light */}
        <div
          className={`relative h-full w-full overflow-hidden rounded-full border transition-transform duration-150 ${
            clicking
              ? 'scale-125 border-white/80'
              : isInteractive
                ? 'border-white/55 bg-white/[0.06]'
                : 'border-white/45'
          }`}
          style={{
            background: isInteractive
              ? 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.42), rgba(56,189,248,0.22) 42%, rgba(139,92,246,0.28) 78%, rgba(139,92,246,0.42) 100%)'
              : 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, rgba(196,181,253,0.72) 28%, rgba(56,189,248,0.68) 62%, rgba(109,40,217,0.88) 100%)',
          }}
        >
          {/* Swirling Internal Caustic Plasma */}
          <div
            className="astra-internal-flow absolute -inset-2 rounded-full opacity-80 mix-blend-screen"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(255,255,255,0.65), rgba(56,189,248,0.75), rgba(139,92,246,0.85), rgba(255,255,255,0.25), rgba(56,189,248,0.7), rgba(255,255,255,0.65))',
            }}
          />

          {/* Glass Specular Highlight Arc */}
          <div
            className="absolute left-[18%] top-[14%] h-[34%] w-[46%] -rotate-12 rounded-full opacity-85"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 75%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
