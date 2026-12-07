import { useRef, useState } from 'react';
import { getTheme, setTheme } from '../theme';

const CORD = 40; // cord length in px, from the top edge to the socket

// A damped swing around the top of the cord.
const SWING = [
  { transform: 'rotate(0deg)' },
  { transform: 'rotate(9deg)' },
  { transform: 'rotate(-6deg)' },
  { transform: 'rotate(3.5deg)' },
  { transform: 'rotate(-1.5deg)' },
  { transform: 'rotate(0deg)' },
];

// A small bulb hanging from the top edge. Click it to switch the lights on (light mode) or off.
export default function LightBulb() {
  const [theme, setThemeState] = useState(getTheme);
  const swing = useRef(null);
  const on = theme === 'light';

  const onClick = () => {
    const next = getTheme() === 'light' ? 'dark' : 'light';
    setTheme(next);
    setThemeState(next);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      swing.current?.animate(SWING, { duration: 1100, easing: 'ease-out' });
    }
  };

  return (
    <button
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
          <path
            d="M4.5 4V6.05A6 6 0 1 0 9.5 6.05V4Z"
            fill={on ? '#ffd54a' : 'none'}
            stroke={on ? '#d9a400' : 'currentColor'}
            strokeWidth="1"
            style={on ? { filter: 'drop-shadow(0 0 5px rgb(255 196 40 / 0.7))' } : undefined}
          />
        </svg>
      </span>
    </button>
  );
}
