import Particles from './Particles';
import { INCOMING, PROFILE, EDUCATION } from '../content';
import { Arrow } from './ui';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <Particles />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-12 text-center">
        <h1
          className="hero-in font-display text-[clamp(3.75rem,13vw,10.5rem)] font-semibold leading-[0.88] tracking-[-0.045em] text-fg"
          style={{ animationDelay: '60ms' }}
        >
          Alex
          <br />
          Hasenbein
        </h1>

        <p
          className="hero-in mx-auto mt-9 max-w-xl text-lg leading-relaxed text-muted md:text-[1.35rem]"
          style={{ animationDelay: '160ms' }}
        >
          {PROFILE.tagline}
        </p>

        <a
          href="#up-next"
          style={{ animationDelay: '230ms' }}
          className="hero-in mt-6 inline-flex items-center rounded-full border border-line bg-white/[0.03] px-4 py-1.5 text-[13px] text-muted backdrop-blur transition-colors hover:border-line-strong hover:text-fg"
        >
          <span>
            Incoming {INCOMING.role} at <span className="font-medium text-[#3cc8ff] [text-shadow:0_0_12px_rgb(60_200_255/0.55)]">{INCOMING.company}</span>
            <span className="hidden sm:inline"> · {INCOMING.when}</span>
          </span>
        </a>

        <p className="hero-in label mt-6" style={{ animationDelay: '270ms' }}>
          CS + Math · Penn State {EDUCATION.graduation.split(' ')[1]} · {PROFILE.location}
        </p>

        <div className="hero-in mt-12 flex items-center justify-center gap-6" style={{ animationDelay: '300ms' }}>
          <a
            href="#work"
            className="rounded-full bg-fg px-6 py-3 text-[15px] font-medium text-ink transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            See the work
          </a>
          <a href="#contact" className="group inline-flex items-center gap-1.5 text-[15px] text-muted transition-colors hover:text-fg">
            Get in touch <Arrow className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}
