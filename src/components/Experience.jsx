import { EXPERIENCE } from '../content';
import { Reveal, SectionIntro } from './ui';

// Roles that haven't started yet live in UpNext, not here.
const past = EXPERIENCE.filter((job) => !job.incoming);

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-open:rotate-45">
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-12 border-t border-line px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionIntro label="Experience" title="Where I've worked." />

        <Reveal>
          <ul className="border-b border-line">
            {past.map((job) => (
              <li key={job.company} className="border-t border-line">
                <details className="group">
                  <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-7 md:grid-cols-[11rem_1fr_auto] [&::-webkit-details-marker]:hidden">
                    <span className="label col-span-2 md:col-span-1">{job.dates}</span>
                    <span>
                      <span className="block font-display text-2xl font-semibold tracking-[-0.025em] text-fg md:text-3xl">{job.company}</span>
                      <span className="mt-1 block text-muted">{job.title}</span>
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center self-center rounded-full border border-line text-muted transition-colors group-hover:border-line-strong group-hover:text-fg">
                      <Chevron />
                    </span>
                  </summary>

                  <div className="pb-9 md:pl-[11rem]">
                    <p className="label mb-5">{job.location}</p>
                    {job.points.length === 0 && (
                      <p className="max-w-3xl text-[16px] leading-relaxed text-fg/80">{job.summary}</p>
                    )}
                    <ul className="max-w-3xl space-y-4">
                      {job.points.map((pt) => (
                        <li key={pt.slice(0, 40)} className="flex gap-4 text-[16px] leading-relaxed text-fg/80">
                          <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-fg/50" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
