import Particles from './Particles';
import { PROFILE, EDUCATION } from '../content';
import { Arrow } from './ui';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <Particles />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-12 text-center">
        <h1
          className="hero-in font-display text-[clamp(3.25rem,11vw,8.75rem)] font-semibold leading-[0.88] tracking-[-0.045em] text-fg"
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

        <p className="hero-in label mt-7" style={{ animationDelay: '270ms' }}>
          CS · Math minor · Penn State {EDUCATION.graduation.split(' ')[1]} · {PROFILE.location}
        </p>

        <div className="hero-in mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-4" style={{ animationDelay: '300ms' }}>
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
