import { RESEARCH } from '../content';
import { Arrow, Reveal } from './ui';

export default function Research() {
  return (
    <section id="research" className="scroll-mt-12 border-t border-line px-6 py-28 md:py-40">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="label">{RESEARCH.eyebrow}</p>
          <h2>
            <span className="spectrum-text mt-8 inline-block px-[0.04em] font-display text-[clamp(5.5rem,22vw,15rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
              {RESEARCH.headline.value}
            </span>
            <span className="mx-auto mt-8 block max-w-2xl font-display text-[clamp(1.5rem,3.2vw,2.25rem)] font-medium leading-tight tracking-[-0.02em] text-fg">
              {RESEARCH.headline.label}
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">{RESEARCH.headline.caveat}</p>
        </Reveal>

        <Reveal delay={100} className="mx-auto mt-16 grid max-w-3xl grid-cols-3 divide-x divide-line border-y border-line">
          {RESEARCH.stats.map((s) => (
            <div key={s.value} className="px-3 py-7 md:px-6">
              <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-fg md:text-4xl">{s.value}</p>
              <p className="mt-2 text-[13px] leading-snug text-faint md:text-sm">{s.label}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={160} className="mt-12">
          <a href={RESEARCH.href} className="group inline-flex items-center gap-1.5 text-[17px] text-fg">
            <span className="border-b border-line-strong pb-0.5 transition-colors group-hover:border-fg">Read the study</span>
            <Arrow className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
