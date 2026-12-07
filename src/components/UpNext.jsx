import { INCOMING } from '../content';
import { Reveal } from './ui';

// A role that hasn't started yet: its own section, kept apart from "Where I've worked".
export default function UpNext() {
  return (
    <section id="up-next" className="scroll-mt-12 border-t border-line px-6 py-20 md:py-28">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_24rem] md:gap-16">
        <div>
          <p className="label">Up next · {INCOMING.when}</p>
          <h2 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-[#3cc8ff]">
            {INCOMING.company}
          </h2>
          <p className="mt-4 text-lg text-muted md:text-xl">
            {INCOMING.role}, {INCOMING.team}
          </p>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-fg/85">{INCOMING.note}</p>
          <p className="label mt-5">{INCOMING.location}</p>
        </div>
        <img
          src={INCOMING.photo}
          alt={INCOMING.photoAlt}
          loading="lazy"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
      </Reveal>
    </section>
  );
}
