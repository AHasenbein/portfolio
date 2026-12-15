import { INCOMING } from '../content';
import { Reveal } from './ui';

// The Waymo wordmark as a vector. It takes the text color, so it is white in dark mode and near-black in light.
function WaymoLogo({ className = '' }) {
  return (
    <svg viewBox="0 0 1025.9 148.3" role="img" aria-label={INCOMING.company} className={className}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M0 4.1L34.1 4.1L62.8 95.2L91.2 4.1L116.1 4.1L144.8 95.4L173.1 4.1L207.4 4.1L158 144L131.5 144L103.8 56.9L76 144L49 144ZM311.9 4.1L341.8 4.1L392.3 144L355.9 144L351 127.3L302.2 127.3L297.2 144L261.9 144ZM326.9 44.1L343.5 101.6L309.8 101.6ZM443.8 4.1L481.8 4.1L511.5 59L541.4 4.1L579.2 4.1L528 94.5L528 144L495.3 144L495.3 94.5ZM650.7 4.1L688.3 4.1L725.5 101.3L762.6 4.1L799.5 4.1L799.5 144L767.8 144L767.8 57L737.8 144L713.6 144L682.4 57.4L682.4 144L650.7 144ZM876.8 74.2a74.5 74.2 0 1 0 149 0a74.5 74.2 0 1 0 -149 0ZM910.2 74.1a41.1 44.7 0 1 0 82.2 0a41.1 44.7 0 1 0 -82.2 0Z"
      />
    </svg>
  );
}

// A role that hasn't started yet: its own section, kept apart from "Where I've worked".
export default function UpNext() {
  return (
    <section id="up-next" className="scroll-mt-12 border-t border-line px-6 py-20 md:py-28">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_24rem] md:gap-16 lg:grid-cols-[1fr_34rem]">
        <div>
          <p className="label">Up next · {INCOMING.when}</p>
          <h2 className="mt-6 text-fg">
            <WaymoLogo className="block h-auto w-[clamp(14rem,32vw,25rem)] max-w-full" />
          </h2>
          <p className="mt-7 text-lg text-muted md:text-xl">
            {INCOMING.role}, {INCOMING.team}
          </p>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-fg/85">{INCOMING.note}</p>
          <p className="label mt-5">{INCOMING.location}</p>
        </div>
        <img
          src={INCOMING.photo}
          alt={INCOMING.photoAlt}
          loading="lazy"
          className="aspect-video w-full rounded-2xl object-cover"
        />
      </Reveal>
    </section>
  );
}
