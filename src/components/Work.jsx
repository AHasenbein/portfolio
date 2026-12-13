import { useCallback, useState } from 'react';
import { WORK } from '../content';
import { Arrow, Gallery, Reveal, SectionIntro, Sheet, TextLink } from './ui';

const visible = WORK.filter((p) => !p.hidden);
const featured = visible.filter((p) => p.featured);
const more = visible.filter((p) => !p.featured);

// Reveal delay: the right-hand column lands a beat after the left. A wide tile fills its row and restarts the pattern.
const featuredDelay = {};
featured.reduce((column, p) => {
  featuredDelay[p.id] = p.wide ? 0 : (column % 2) * 90;
  return p.wide ? 0 : column + 1;
}, 0);

// Placements ("1st Place · AI Agents & LLMs") get the placement itself in the spectrum.
function AwardLabel({ project }) {
  if (!project.award) return null;
  const [lead, ...rest] = project.award.split(' · ');
  const isPlacement = /place/i.test(lead);
  return (
    <p className="label">
      <span className={isPlacement ? 'text-neon' : ''}>{lead}</span>
      {rest.length > 0 && <span className={isPlacement ? 'text-fg' : ''}> · {rest.join(' · ')}</span>}
    </p>
  );
}

// The card is an <article> with a real heading, a "Project details" button that opens the
// sheet, and the project's own links (demo, code, live site) right beside it.
// A `wide` tile spans the row on desktop: text on the left, the screenshot on the right.
function FeaturedTile({ project, onOpen, delay }) {
  const cover = project.cover ?? project.images[0];
  const wide = project.wide;
  return (
    <Reveal delay={delay} className={`h-full ${wide ? 'md:col-span-2' : ''}`}>
      <article
        className={`spectrum-edge group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition-colors duration-500 hover:bg-raised ${
          wide ? 'md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]' : ''
        }`}
      >
        <div className={`p-7 md:p-9 ${wide ? 'md:self-center md:py-12' : ''}`}>
          <AwardLabel project={project} />
          <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-fg md:text-[2.5rem] md:leading-[1.05]">
            {project.title}
          </h3>
          <p className="mt-3 max-w-md text-[17px] leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[15px]">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex items-center rounded-full bg-fg px-4 py-1.5 font-medium text-ink transition-opacity hover:opacity-85"
            >
              Project details
            </button>
            {project.links?.map((l) => (
              <TextLink key={l.href} href={l.href}>
                {l.label}
              </TextLink>
            ))}
          </div>
        </div>

        <div className={`mt-auto px-7 pb-7 md:px-9 md:pb-9 ${wide ? 'md:mt-0 md:self-center md:pl-0 md:pt-9' : ''}`}>
          {cover ? (
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => onOpen(project)}
              className="block w-full cursor-pointer overflow-hidden rounded-2xl border border-line bg-black"
            >
              <img
                src={cover}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.025]"
              />
            </button>
          ) : (
            <StatPanel stat={project.stat} wide={wide} />
          )}
        </div>
      </article>
    </Reveal>
  );
}

// For projects without a screenshot: one number, set large.
function StatPanel({ stat, wide }) {
  return (
    <div
      className={`relative flex aspect-[16/10] flex-col items-start justify-end overflow-hidden rounded-2xl border border-line bg-ink p-7 ${
        wide ? 'md:h-full' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-20 h-64 w-64 rounded-full opacity-25 blur-3xl transition-opacity duration-700 group-hover:opacity-45"
        style={{ background: 'conic-gradient(from 90deg, #00e1ff, #5b6bff, #c04dff, #ff2d87, #00e1ff)' }}
      />
      {stat && (
        <>
          <p className="relative font-display text-[clamp(3rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.04em] text-fg">
            {stat.value}
          </p>
          <p className="label relative mt-3">{stat.label}</p>
        </>
      )}
    </div>
  );
}

function MoreRow({ project, onOpen }) {
  return (
    <li className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-t border-line py-6 md:grid-cols-[minmax(0,14rem)_1fr_auto]">
      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">{project.title}</h3>
      <p className="col-start-1 row-start-2 text-[15px] text-muted md:col-start-2 md:row-start-1">{project.summary}</p>
      <span className="row-span-2 flex items-center gap-4 md:row-span-1">
        {project.award && <span className="label hidden lg:inline">{project.award}</span>}
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Learn more about ${project.title}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 after:absolute after:inset-0 after:content-[''] group-hover:border-fg group-hover:bg-fg group-hover:text-ink"
        >
          <Arrow />
        </button>
      </span>
    </li>
  );
}

function ProjectDetail({ project }) {
  return (
    <article className="px-6 pb-10 pt-6 md:px-10 md:pb-12 md:pt-10">
      <AwardLabel project={project} />
      <h2 className="mt-4 pr-12 font-display text-4xl font-semibold tracking-[-0.035em] text-fg md:text-5xl">{project.title}</h2>
      {(project.event || project.badge) && (
        <p className="mt-2 text-muted">{[project.event, project.badge].filter(Boolean).join(' · ')}</p>
      )}

      {project.images.length > 0 && (
        <div className="mt-8">
          <Gallery images={project.images} alt={project.title} />
        </div>
      )}

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_15rem]">
        <div className="space-y-5 text-[17px] leading-relaxed text-fg/85">
          {project.description.map((para) => (
            <p key={para.slice(0, 32)}>{para}</p>
          ))}
          {project.highlights && (
            <div className="pt-4">
              <p className="label mb-4">Favorite features</p>
              <ul className="space-y-3">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-muted">
                    <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-fg/60" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="space-y-8">
          <div>
            <p className="label mb-3">Built with</p>
            <p className="text-[15px] leading-relaxed text-muted">{project.tech.split(',').map((t) => t.trim()).join(' · ')}</p>
          </div>
          {project.links?.length > 0 && (
            <div>
              <p className="label mb-3">Links</p>
              <ul className="space-y-2.5">
                {project.links.map((l) => (
                  <li key={l.href}>
                    <TextLink href={l.href}>{l.label}</TextLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}

export default function Work() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="work" className="scroll-mt-12 border-t border-line px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionIntro label="Engineering" title="Selected projects.">
          Live products, hackathon wins, and some earlier work from before AI coding tools. Open any project for the architecture and what I built myself.
        </SectionIntro>

        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((p) => (
            <FeaturedTile key={p.id} project={p} onOpen={setActive} delay={featuredDelay[p.id]} />
          ))}
        </div>

        <Reveal className="mt-20">
          <p className="label mb-2">More projects</p>
          <ul className="border-b border-line">
            {more.map((p) => (
              <MoreRow key={p.id} project={p} onOpen={setActive} />
            ))}
          </ul>
        </Reveal>
      </div>

      <Sheet open={!!active} onClose={close} label={active?.title ?? 'Project'}>
        {active && <ProjectDetail project={active} />}
      </Sheet>
    </section>
  );
}
