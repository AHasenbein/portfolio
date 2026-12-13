import { RESEARCH_INTRO, RESEARCH_STUDY, RESEARCH_TOOL } from '../content';
import { Reveal, SectionIntro, TextLink } from './ui';

// Same card shell as the featured project tiles in Work, so research and engineering read as one system.
function Card({ children, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <article className="spectrum-edge group relative overflow-hidden rounded-[28px] border border-line bg-surface p-7 transition-colors duration-500 hover:bg-raised md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12 md:p-11">
        {children}
      </article>
    </Reveal>
  );
}

function Links({ links }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-[15px]">
      {links.map((l) =>
        l.primary ? (
          <a
            key={l.href}
            href={l.href}
            {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="inline-flex items-center rounded-full bg-fg px-4 py-1.5 font-medium text-ink transition-opacity hover:opacity-85"
          >
            {l.label}
          </a>
        ) : (
          <TextLink key={l.href} href={l.href}>
            {l.label}
          </TextLink>
        ),
      )}
    </div>
  );
}

function Tech({ tech }) {
  return <p className="label mt-7 leading-relaxed">{tech.split(',').map((t) => t.trim()).join(' · ')}</p>;
}

function Study() {
  const s = RESEARCH_STUDY;
  return (
    <Card>
      <div>
        <p className="label">{s.eyebrow}</p>
        <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-fg md:text-[2.5rem] md:leading-[1.05]">
          {s.title}
        </h3>
        <p className="mt-5 text-[19px] leading-snug text-fg">{s.question}</p>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">{s.summary}</p>
        <p className="mt-4 text-[16px] leading-relaxed text-fg/85">{s.finding}</p>
        <Links links={s.links} />
        <Tech tech={s.tech} />
      </div>

      <div className="mt-10 md:mt-0">
        <dl className="grid grid-cols-1 divide-y divide-line rounded-2xl border border-line bg-ink sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {s.stats.map((st) => (
            <div key={st.value} className="flex flex-col-reverse justify-end px-5 py-5 sm:px-3 md:px-5 md:py-6">
              <dt className="mt-2 text-[12px] leading-snug text-faint md:text-[13px]">{st.label}</dt>
              <dd className="font-display text-xl font-semibold tracking-[-0.03em] text-fg sm:text-2xl md:text-[1.9rem]">{st.value}</dd>
            </div>
          ))}
        </dl>

        <ol className="mt-8 border-b border-line">
          {s.timeline.map((t) => (
            <li key={t.when} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
              <span className="label pt-0.5">{t.when}</span>
              <span>
                <span className="block text-[15px] font-medium text-fg">{t.what}</span>
                <span className="mt-1 block text-[15px] leading-relaxed text-muted">{t.detail}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[13px] leading-relaxed text-faint">{s.note}</p>
      </div>
    </Card>
  );
}

function Tool() {
  const t = RESEARCH_TOOL;
  return (
    <Card delay={90}>
      <div>
        <p className="label">{t.eyebrow}</p>
        <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-fg md:text-[2.5rem] md:leading-[1.05]">
          {t.title}
        </h3>
        <p className="mt-5 text-[19px] leading-snug text-fg">{t.summary}</p>
        {t.description.map((para) => (
          <p key={para.slice(0, 32)} className="mt-4 text-[16px] leading-relaxed text-muted">
            {para}
          </p>
        ))}
        <Links links={t.links} />
        <Tech tech={t.tech} />
      </div>

      <div className="mt-10 self-center md:mt-0">
        <div className="rounded-2xl border border-line bg-ink p-6 md:p-7">
          <p className="label">{t.questionsLabel}</p>
          <ol className="mt-5 space-y-4">
            {t.questions.map((q, i) => (
              <li key={q} className="flex gap-4 text-[16px] leading-relaxed text-fg/85">
                <span className="label shrink-0 pt-1 text-faint">0{i + 1}</span>
                {q}
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-line pt-4 text-[13px] leading-relaxed text-faint">{t.questionsNote}</p>
        </div>
      </div>
    </Card>
  );
}

export default function Research() {
  return (
    <section id="research" className="scroll-mt-12 border-t border-line px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionIntro label="Research" title="The questions i ask.">
          {RESEARCH_INTRO}
        </SectionIntro>
        <div className="grid gap-5">
          <Study />
          <Tool />
        </div>
      </div>
    </section>
  );
}
