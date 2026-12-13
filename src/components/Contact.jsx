import { PROFILE } from '../content';
import { Reveal, TextLink } from './ui';

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-12 overflow-hidden border-t border-line px-6 py-32 md:py-48">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-full h-[36rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.14] blur-[120px]"
        style={{ background: 'var(--spectrum)' }}
      />
      <Reveal className="relative mx-auto max-w-4xl text-center">
        <p className="label">Contact</p>
        <h2 className="mt-6 font-display text-[clamp(3rem,9vw,7rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-fg">
          Let's build
          <br />
          something.
        </h2>
        <a
          href={`mailto:${PROFILE.email}`}
          className="group mt-12 inline-block font-display text-[clamp(1.15rem,3vw,1.75rem)] tracking-[-0.01em] text-fg"
        >
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-[var(--ease-out-expo)] group-hover:bg-[length:100%_1px]">
            {PROFILE.email}
          </span>
        </a>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[15px]">
          <TextLink href={PROFILE.linkedin}>LinkedIn</TextLink>
          <TextLink href={PROFILE.github}>GitHub</TextLink>
          <TextLink href={PROFILE.research}>Research site</TextLink>
          {PROFILE.resume && <TextLink href={PROFILE.resume}>Résumé</TextLink>}
        </div>
      </Reveal>
    </section>
  );
}

// Lives outside <main> so it is the page's footer landmark.
export function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="label mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-faint sm:flex-row">
        <span><span className="font-sans">©</span> {new Date().getFullYear()} {PROFILE.name}</span>
        <span>{PROFILE.location} · University Park, PA</span>
      </div>
    </footer>
  );
}
