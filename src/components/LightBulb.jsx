import { useEffect, useRef, useState } from 'react';
import { getTheme, setTheme } from '../theme';

const CORD = 40; // cord length in px, from the top edge to the socket

// Pendulum: natural frequency, damping, and how far it may swing.
const OMEGA = 2 * Math.PI * 1.2; // rad/s
const DAMPING = 2.4; // per second
const MAX_ANGLE = 0.5; // rad
const BRUSH_RADIUS = 56; // px around the bulb where the cursor pushes it
const BRUSH_FORCE = 0.035;

// Filament catching: a few quick flickers before it holds.
const FLICKER = [
  { opacity: 0, offset: 0 },
  { opacity: 1, offset: 0.1 },
  { opacity: 0.15, offset: 0.22 },
  { opacity: 0.85, offset: 0.36 },
  { opacity: 0.35, offset: 0.5 },
  { opacity: 1, offset: 1 },
];

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A small bulb hanging from the top edge. Click it to switch the lights on (light mode) or off.
// It flickers as it comes on, and sways when the cursor brushes past.
export default function LightBulb() {
  const [theme, setThemeState] = useState(getTheme);
  const button = useRef(null);
  const swing = useRef(null);
  const glow = useRef(null);
  const kick = useRef(() => {});
  const on = theme === 'light';

  // Pendulum physics. Runs only while the bulb is moving.
  useEffect(() => {
    const el = swing.current;
    const btn = button.current;
    if (!el || !btn) return;
    let angle = 0;
    let velocity = 0;
    let frame = null;
    let last;
    let lastX = null;

    const step = (now) => {
      const dt = last === undefined ? 1 / 60 : Math.min((now - last) / 1000, 1 / 30);
      last = now;
      velocity += (-OMEGA * OMEGA * angle - DAMPING * velocity) * dt;
      angle = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, angle + velocity * dt));
      // Stop once the motion is too small to see (under ~0.1 degree).
      if (Math.abs(angle) < 0.002 && Math.abs(velocity) < 0.01) {
        angle = velocity = 0;
        el.style.transform = '';
        frame = null;
        last = undefined;
        return;
      }
      el.style.transform = `rotate(${angle}rad)`;
      frame = requestAnimationFrame(step);
    };

    kick.current = (dv) => {
      if (reducedMotion()) return;
      velocity += dv;
      if (frame === null) frame = requestAnimationFrame(step);
    };

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      const dx = lastX === null ? 0 : e.clientX - lastX;
      lastX = e.clientX;
      if (!dx || e.clientY > CORD + 80) return;
      const r = btn.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + CORD + 10));
      // Rotation is clockwise-positive, which swings the bulb left, so a rightward brush is negative.
      if (d < BRUSH_RADIUS) kick.current(-dx * BRUSH_FORCE * (1 - d / BRUSH_RADIUS));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  const onClick = () => {
    const next = getTheme() === 'light' ? 'dark' : 'light';
    setTheme(next);
    setThemeState(next);
    kick.current(Math.random() < 0.5 ? -1.4 : 1.4);
    if (next === 'light' && !reducedMotion()) glow.current?.animate(FLICKER, { duration: 380, easing: 'linear' });
  };

  return (
    <button
      ref={button}
      type="button"
      aria-label="Light mode"
      aria-pressed={on}
      onClick={onClick}
      className={`fixed right-1.5 top-0 z-[60] w-6 rounded-b-full text-faint transition-opacity duration-300 hover:opacity-90 focus-visible:opacity-90 md:right-4 ${
        on ? 'opacity-75' : 'opacity-40'
      }`}
    >
      <span ref={swing} aria-hidden="true" className="flex flex-col items-center" style={{ transformOrigin: 'top center' }}>
        <span className="block w-px bg-current" style={{ height: CORD }} />
        <svg viewBox="0 0 14 18" width="14" height="18" className="-mt-px block overflow-visible">
          <rect x="4.25" y="0" width="5.5" height="4" rx="1" fill="currentColor" />
          {/* The lit glass. It fades out slowly when switched off, like a cooling filament. */}
          <path
            ref={glow}
            d="M4.5 4V6.05A6 6 0 1 0 9.5 6.05V4Z"
            fill="#ffd54a"
            style={{
              opacity: on ? 1 : 0,
              filter: 'drop-shadow(0 0 5px rgb(255 196 40 / 0.7))',
              transition: on ? 'none' : 'opacity 700ms ease-out',
            }}
          />
          <path
            d="M4.5 4V6.05A6 6 0 1 0 9.5 6.05V4Z"
            fill="none"
            stroke={on ? '#d9a400' : 'currentColor'}
            strokeWidth="1"
          />
        </svg>
      </span>
    </button>
  );
}
