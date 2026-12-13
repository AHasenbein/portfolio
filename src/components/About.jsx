import { EDUCATION, PROFILE, SKILLS } from '../content';
import { Reveal, SectionIntro } from './ui';

function Row({ label, children }) {
  return (
    <div className="grid gap-2 border-t border-line py-5 md:grid-cols-[9rem_1fr] md:gap-6">
      <dt className="label pt-0.5">{label}</dt>
      <dd className="text-[16px] leading-relaxed text-fg/85">{children}</dd>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-12 border-t border-line px-6 py-28 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div>
          <SectionIntro label="About" title="Try. Fail. Innovate." className="!mb-8" />
          <Reveal className="space-y-6">
            {PROFILE.about.map((para) => (
              <p key={para.slice(0, 32)} className="text-xl leading-relaxed text-muted md:text-[1.4rem] md:leading-[1.55]">
                {para}
              </p>
            ))}
          </Reveal>
        </div>

        <Reveal as="dl" delay={100} className="border-b border-line lg:mt-[4.5rem]">
          <Row label="Education">
            {EDUCATION.school}
            <span className="block text-muted">
              {EDUCATION.degree} · {EDUCATION.campus}
            </span>
          </Row>
          <Row label="Graduating">
            {EDUCATION.graduation} <span className="text-muted">· GPA {EDUCATION.gpa}</span>
          </Row>
          <Row label="Research interests">{PROFILE.researchInterests}</Row>
          <Row label="Coursework">{EDUCATION.coursework}</Row>
          <Row label="Honors">
            {EDUCATION.honors.map((h) => (
              <span key={h} className="block">
                {h}
              </span>
            ))}
          </Row>
          <Row label="Leadership">
            {EDUCATION.leadership.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </Row>
          {SKILLS.map((s) => (
            <Row key={s.category} label={s.category}>
              <span className="text-muted">{s.items.split(',').map((x) => x.trim()).join(' · ')}</span>
            </Row>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
