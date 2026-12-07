import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, ExternalLink, ArrowUpRight, ArrowDown, ChevronDown } from 'lucide-react';

// Assuming ParticleBackground is correctly implemented and works
import ParticleBackground from './ParticleBackground';

// --- IMPORT THE PROJECTS DATA ---
import PROJECTS_DATA from './projectsData';

import waymoPhoto from './assets/waymo-photo.jpg';
import research1 from './assets/researchPhotos/research1.png';
import research2 from './assets/researchPhotos/research2.png';
import research3 from './assets/researchPhotos/research3.png';
import research4 from './assets/researchPhotos/research4.png';
import research5 from './assets/researchPhotos/research5.png';
import research6 from './assets/researchPhotos/research6.png';
import research7 from './assets/researchPhotos/research7.png';

const PORTFOLIO_DATA = {
  name: "Alex Hasenbein",
  title: "Full-Stack Developer & Machine Learning Engineer",
  about: "I am a Computer Science major with a Mathematics minor at The Pennsylvania State University, and I completed the Behrend Honors Program. I build full-stack applications, ML pipelines, and multi-agent systems, from production analytics dashboards to research-grade evaluation frameworks. My goal is to create something that truly makes peoples lives better.",

  // Categorized skills from your resume
  skills: [
    { category: "Languages", items: "Java, C++, C#, JavaScript, TypeScript, Python, SQL, Go, VB.NET, HTML, CSS" },
    { category: "Frameworks", items: "React, Next.js, Express.js, Spring, ASP.NET, FastAPI, Flask, PyTorch, LightGBM, Optuna, pandas, scikit-learn, Plotly, NumPy, Three.js, Discord.js" },
    { category: "Tools & Tech", items: "Git, Docker, MongoDB, SQL Server, Node.js, OpenRouter, CI/CD Pipelines, AWS, Azure" },
    { category: "Focus Areas", items: "Full-Stack Development, Machine Learning & AI, Data Science, Backend Engineering, Multi-Agent Systems" },
  ],

  email: "hasenbeinalex@gmail.com",
  website: "https://alexhasenbein.com",
  location: "Austin, TX",
  linkedin: "https://www.linkedin.com/in/alex-hasenbein-287b53325/",
  github: "https://github.com/AHasenbein"
};

// --- SHARED UI ---
// Plain serif section headings instead of eyebrow + bold title + subtitle on every section.
const SectionHeading = ({ title, meta, children }) => (
  <div className="mb-10 max-w-3xl">
    {meta && <p className="mb-3 text-sm text-gray-500">{meta}</p>}
    <h2 className="font-serif text-3xl md:text-[2.75rem] md:leading-[1.1] font-semibold tracking-tight text-gray-900">{title}</h2>
    {children && <div className="mt-4 text-lg text-gray-600 leading-relaxed">{children}</div>}
  </div>
);

const textLinkClass = "inline-flex items-center gap-1 font-medium text-accent-700 underline decoration-accent-300 decoration-1 underline-offset-4 transition-colors hover:decoration-accent-600";
const primaryButtonClass = "inline-flex items-center justify-center gap-2 rounded-md bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-700";

// --- COMPONENT: STICKY NAVBAR ---
const StickyNavbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-gray-50/85 backdrop-blur-md border-gray-200' : 'bg-transparent border-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-bold text-xl tracking-tight text-gray-900">
          TRY. FAIL. INNOVATE<span className="text-accent-600">.</span>
        </span>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
          <a href="#work" className="hover:text-accent-600 transition-colors">Experience</a>
          <a href="#projects" className="hover:text-accent-600 transition-colors">Projects</a>
          <a href="#hackathon" className="hover:text-accent-600 transition-colors">Hackathons</a>
          <a href="#research" className="hover:text-accent-600 transition-colors">Research</a>
          <a href="#about" className="hover:text-accent-600 transition-colors">About</a>
          <a href="#contact" className="hover:text-accent-600 transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
};

// --- COMPONENT: HERO (name, intro, and the Waymo photo together) ---
const Hero = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
    {/* Particle Background Layer (Z-0) */}
    <div className="absolute inset-0 z-0 opacity-50">
      <ParticleBackground />
    </div>

    {/* Content Layer (Z-10): pointer-events-none so the mouse still reaches the particles */}
    <div className="relative z-10 w-full max-w-6xl mx-auto px-6 grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-12 lg:gap-16 items-center pointer-events-none">
      <div>
        <h1 className="font-serif text-6xl md:text-[5.5rem] font-semibold tracking-tight text-gray-900 leading-[0.95]">
          {PORTFOLIO_DATA.name}
        </h1>
        <p className="mt-5 text-lg md:text-xl text-gray-600">{PORTFOLIO_DATA.title}</p>
        <p className="mt-6 max-w-xl text-lg text-gray-700 leading-relaxed">
          I'm a computer science student at Penn State University Park. I build full-stack apps and machine learning
          systems, from production dashboards at Flex to a 1,800-network research study. In summer 2027 I'm joining
          Waymo's Commercialization team as a software engineering intern.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 pointer-events-auto">
          <a href="#projects" className={primaryButtonClass}>
            See my work <ArrowDown size={16} />
          </a>
          <a href={`mailto:${PORTFOLIO_DATA.email}`} className={textLinkClass}>
            Email me
          </a>
        </div>
      </div>

      <figure className="pointer-events-auto">
        <div className="overflow-hidden rounded-md bg-gray-100 ring-1 ring-gray-200">
          <img src={waymoPhoto} width={1280} height={720} alt="Alex giving a thumbs up next to a Waymo vehicle" className="w-full h-auto" />
        </div>
        <figcaption className="mt-3 text-sm text-gray-600">
          Incoming Software Engineering Intern at <span className="font-semibold text-gray-900">Waymo</span>, Summer 2027.
          <span className="block text-gray-500">Commercialization team · Mountain View, California</span>
        </figcaption>
      </figure>
    </div>

    {/* Fade Overlay */}
    <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-50 to-transparent z-10 pointer-events-none"></div>
  </section>
);

// --- COMPONENT: WORK EXPERIENCE (flat rows with a date column) ---
const WorkExperienceSection = () => {
  const experiences = [
    {
      title: "Software Engineering Intern (incoming)",
      company: "Waymo",
      location: "Mountain View, CA",
      dates: "Summer 2027",
      responsibilities: [
        "Joining the Commercialization team."
      ]
    },
    {
      title: "Software Engineering and Machine Learning Intern",
      company: "Flex",
      location: "Austin, TX",
      dates: "May 2026 – Aug 2026",
      responsibilities: [
        "Built a LightGBM model (pandas, scikit-learn) forecasting board build time on 1M+ records; 90% of predictions landed within 30 seconds of actual on a separate, leakage-controlled test set.",
        "Eliminated tempdb exhaustion on production datasets of 4M+ rows by parallelizing query chunking; engineered features from SQL Server views and optimized complex queries.",
        "Delivered real-time C# (ASP.NET) dashboards with dynamic charts, tables, and filters for the process engineering team, plus Python (Plotly, pandas) reporting tooling that cut weekly analysis time by 2 hours on average.",
        "Owned delivery of 2 HQ-wide projects, managing version control and roadmap tracking: a PCN/deviation tool and a migration of ~20 daily emails into an engineering dashboard."
      ]
    },
    {
      title: "Undergraduate Researcher, Honors Option",
      company: "The Pennsylvania State University",
      location: "Erie, PA",
      dates: "Jan 2025 – May 2025",
      responsibilities: [
        "Cut median validation error 46.5% (p = 0.002) with Bayesian (Optuna) search versus random search in a 1,800-network PyTorch study (20 seeds x 3 methods) on quadratic-root prediction; test R² 0.986 vs 0.980 (p = 0.003).",
        "Built the framework comparing Bayesian, random, and multi-objective Pareto search, with a root-type-balanced data pipeline, an evaluation suite (MAE, RMSE, R², parameter count, inference latency), and a PyQt6 dashboard.",
        "Raised R² from near 0 to 0.98+ by restricting coefficient |a| to at least 0.5 (roots scale as 1/a), and fixed a bug that omitted the repeated-root class from validation."
      ]
    }
  ];

  return (
    <section id="work" className="scroll-mt-16 py-24 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading title="Experience" />

        <ol className="divide-y divide-gray-200 border-y border-gray-200">
          {experiences.map((exp) => (
            <li key={exp.company} className="grid md:grid-cols-[11rem_minmax(0,1fr)] gap-x-10 gap-y-2 py-8">
              <p className="text-sm text-gray-500 tabular-nums">
                {exp.dates}
                <span className="block">{exp.location}</span>
              </p>
              <div className="max-w-3xl">
                <h3 className="text-xl font-semibold text-gray-900">
                  {exp.company}
                  <span className="font-normal text-gray-600"> · {exp.title}</span>
                </h3>
                <ul className="mt-4 space-y-2.5 list-disc pl-5 marker:text-accent-500 text-gray-600 leading-relaxed">
                  {exp.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

// --- COMPONENT: PROJECTS (one open at a time, shown in the featured layout) ---
const ProjectGallery = ({ project }) => {
  const [active, setActive] = useState(0);
  const gallery = project.images || (project.image ? [project.image] : []);
  if (!gallery.length) return null;

  return (
    <div>
      <div className="overflow-hidden rounded-md bg-gray-100 ring-1 ring-gray-200">
        <img
          src={gallery[active]}
          alt={`${project.title} screenshot ${active + 1}`}
          className="w-full aspect-[16/10] object-contain"
        />
      </div>
      {gallery.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {gallery.map((img, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show ${project.title} screenshot ${i + 1}`}
              onClick={() => setActive(i)}
              className={`overflow-hidden rounded border-2 bg-white transition ${i === active ? 'border-accent-600' : 'border-transparent opacity-70 hover:opacity-100'}`}
            >
              <img src={img} alt="" className="w-full aspect-[16/10] object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// The shared layout: screenshots on the left, the full write-up on the right.
const ProjectBody = ({ project }) => {
  const hasImages = Boolean(project.images || project.image);
  return (
    <div className={hasImages ? 'grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-8 lg:gap-12 items-start' : 'max-w-3xl'}>
      {hasImages && <ProjectGallery project={project} />}
      <div>
        <p className="text-gray-600 leading-relaxed">{project.description}</p>
        <p className="mt-4 font-mono text-xs text-gray-500">{project.tech}</p>
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className={`${textLinkClass} mt-6`}>
            {project.linkLabel || 'View live project'} <ExternalLink size={14} />
          </a>
        )}
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  // DevCord (first in the data) starts open; opening another project closes the current one.
  const [openId, setOpenId] = useState(PROJECTS_DATA[0].id);
  const isFirstRender = useRef(true);

  // When a different project opens, bring it to the top of the screen once the old one has collapsed.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (openId == null) return;
    const timer = setTimeout(() => {
      document.getElementById(`project-item-${openId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 320);
    return () => clearTimeout(timer);
  }, [openId]);

  return (
    <section id="projects" className="scroll-mt-16 py-24 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading title="Projects" />

        <ul className="border-t border-gray-900">
          {PROJECTS_DATA.map((project) => {
            const isOpen = openId === project.id;
            return (
              <li key={project.id} id={`project-item-${project.id}`} className="scroll-mt-20 border-b border-gray-200">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`project-${project.id}`}
                  onClick={() => setOpenId(isOpen ? null : project.id)}
                  className="group w-full text-left"
                >
                  {isOpen ? (
                    // Open: the featured look, with the context line and a big serif title
                    <span className="flex items-start justify-between gap-6 pt-8 pb-6">
                      <span>
                        {project.context && <span className="block text-sm text-gray-500">{project.context}</span>}
                        <span className="mt-1 block font-serif text-3xl font-semibold tracking-tight text-gray-900">{project.title}</span>
                      </span>
                      <span className="mt-1 inline-flex flex-shrink-0 items-center gap-1 text-sm font-medium text-gray-500 transition-colors group-hover:text-accent-700">
                        Close <ChevronDown size={16} className="rotate-180" />
                      </span>
                    </span>
                  ) : (
                    // Closed: a compact row
                    <span className="grid md:grid-cols-[12rem_minmax(0,1fr)_auto] items-baseline gap-x-8 gap-y-1 py-6">
                      <span className="font-serif text-xl font-semibold text-gray-900 transition-colors group-hover:text-accent-700">
                        {project.title}
                      </span>
                      <span>
                        <span className="block text-gray-600 leading-relaxed">{project.summary}</span>
                        <span className="mt-1 block font-mono text-xs text-gray-500">{project.tech}</span>
                      </span>
                      <span className="hidden md:inline-flex items-center gap-1 text-sm font-medium text-gray-500 transition-colors group-hover:text-accent-700">
                        Open <ChevronDown size={16} />
                      </span>
                    </span>
                  )}
                </button>

                {/* Expanding panel: animates open by growing its grid row */}
                <div
                  id={`project-${project.id}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <div className="pb-12">
                      <ProjectBody project={project} />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

const HACKATHONS = [
  {
    placement: "1st Place, AI Agents & LLMs",
    event: "Behrend Hackathon",
    badge: "Built solo in 10 hours",
    name: "DevCord – Multi-Agent AI Orchestration Platform.",
    paragraphs: [
      "Four specialized agents (Manager, Dev, QA, Command) that split up and hand off tasks in Discord, built in TypeScript with Discord.js and OpenRouter. Each agent can run a different LLM, and you can ask questions by voice using local Whisper speech-to-text."
    ],
    favorites: [
      "Join a Discord call and ask a bot questions about your live project context.",
      "Watch agents ask each other for help when the question is outside their domain.",
      "Get high-quality, cross-agent feedback while one bot is building."
    ],
    video: "https://www.youtube.com/watch?v=mAAqsrhs_VM",
    repo: "https://github.com/AHasenbein/Devcord-Multi-Agent"
  },
  {
    placement: "3rd Place, c0mpiled 15",
    event: "Penn State",
    badge: "Built in 4 hours",
    name: "Levee – Flood Stress Testing for Rental Deals.",
    paragraphs: [
      "Stress-tests a rental property deal against its worst plausible year. A deal that looks fine on an average year can flip to failing once a flood year hits, with vacancy, the insurance deductible, uninsured repairs, and higher premiums applied.",
      "A deterministic engine computes every number (NOI, DSCR, out-of-pocket cost) plus a seeded 10,000-path Monte Carlo simulation, using flood zones from FEMA and Census lookups. AWS Bedrock writes an investment memo, and every figure in it is checked against the engine output. A Deal Finder agent screens listings and pays per analysis through an HTTP 402 flow under a spending cap, alongside Stripe credits and plans. Built with React, TypeScript, Hono, and Netlify Functions."
    ],
    video: "https://youtu.be/KqTA5zFdFT0",
    repo: "https://github.com/AHasenbein/Levee"
  }
];

const HackathonSection = () => (
  <section id="hackathon" className="scroll-mt-16 py-24 border-t border-gray-200">
    <div className="max-w-6xl mx-auto px-6">
      <SectionHeading title="Hackathons" />

      <div className="grid lg:grid-cols-2 gap-x-12 gap-y-16">
        {HACKATHONS.map((hack) => (
          <article key={hack.placement} className="flex flex-col border-t-2 border-accent-600 pt-6">
            <p className="text-sm font-semibold text-accent-700">{hack.placement}</p>
            <p className="text-sm text-gray-500">{hack.event} · {hack.badge}</p>

            <div className="mt-5 space-y-4 text-gray-600 leading-relaxed">
              {hack.paragraphs.map((text, idx) => (
                <p key={idx}>
                  {idx === 0 && <span className="font-semibold text-gray-900">{hack.name} </span>}
                  {text}
                </p>
              ))}
            </div>

            {hack.favorites && (
              <div className="mt-6">
                <p className="text-sm font-semibold text-gray-900 mb-2">Favorite features</p>
                <ul className="space-y-1.5 list-disc pl-5 marker:text-accent-500 text-gray-600">
                  {hack.favorites.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-auto pt-6 flex flex-wrap gap-x-6 gap-y-3">
              <a href={hack.video} target="_blank" rel="noreferrer" className={textLinkClass}>
                Watch the demo <ArrowUpRight size={16} />
              </a>
              <a href={hack.repo} target="_blank" rel="noreferrer" className={textLinkClass}>
                <Github size={15} /> Source on GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

// --- COMPONENT: RESEARCH (question first, results, then a captioned figure viewer) ---
const RESEARCH_FIGURES = [
  { src: research3, caption: "Data generation: the coefficient distribution for 10,000 sampled (a, b, c) triples. The stratified option balances real, complex, and repeated roots." },
  { src: research4, caption: "Optimization: a 10-trial Optuna run. Each dot is one trial; the dashed line tracks the best validation loss so far." },
  { src: research1, caption: "Model architecture: step through the network each trial built, with its parameter count." },
  { src: research5, caption: "Trial history: loss, layer count, layer size, activation, and learning rate for every trial, sortable by column." },
  { src: research7, caption: "Parameter space: average loss across hidden-layer size and learning rate." },
  { src: research6, caption: "Loss plotted against layer count and layer size for each trial." },
  { src: research2, caption: "Results summary: loss, MAE, RMSE, R², and accuracy for a short 10-trial demo run." },
];

const ResearchSection = () => {
  const [figure, setFigure] = useState(0);
  const researchStats = [
    { value: "1,800", label: "networks trained (20 seeds x 3 methods x 30 trials)" },
    { value: "46.5%", label: "lower median best validation error, Bayesian (TPE) vs. random search" },
    { value: "p = 0.002", label: "paired Wilcoxon significance" },
    { value: "0.986", label: "test R² (vs. 0.980 for random search)" },
  ];
  const howIRanIt = [
    "Compared Bayesian optimization (Optuna), random search, and multi-objective Pareto search to analyze accuracy-efficiency trade-offs in neural network design.",
    "Built a stratified data generation pipeline to eliminate root-type sampling bias, a common blind spot in synthetic math datasets.",
    "Assessed models across MAE, RMSE, R², per-root-type error breakdowns, parameter count, and inference speed, not just raw accuracy.",
    "Created a PyQt6 dashboard for training curves, hyperparameter importance, and trial history, turning the optimization process into something explorable rather than a black box.",
  ];
  const step = (delta) => setFigure((prev) => (prev + delta + RESEARCH_FIGURES.length) % RESEARCH_FIGURES.length);

  return (
    <section id="research" className="scroll-mt-16 py-24 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          meta="Penn State Honors research · Jan – May 2025"
          title="Can Bayesian search tune a small neural net better than random search in 30 trials?"
        >
          <p className="text-base italic text-gray-500">
            Hyperoptimization of Artificial Intelligence-Based Quadratic Equation Predictors
          </p>
        </SectionHeading>

        {/* Headline results: plain figures separated by rules */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 border-y border-gray-200 mb-14">
          {researchStats.map((stat, idx) => (
            <div key={stat.value} className={`py-6 pr-4 ${idx % 2 === 1 ? 'pl-6 border-l border-gray-200' : ''} ${idx >= 2 ? 'border-t lg:border-t-0 border-gray-200' : ''} ${idx === 2 ? 'lg:pl-6 lg:border-l' : ''}`}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-serif text-3xl md:text-4xl font-semibold text-accent-700 tabular-nums">{stat.value}</dd>
              <dd className="mt-1 text-sm text-gray-500 leading-snug">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-12 items-start">
          <div className="space-y-5 text-gray-600 leading-relaxed">
            <p>
              A research project exploring how small neural networks learn mathematical function approximation, using quadratic root prediction as a controlled testbed for studying hyperparameter optimization. I implemented and compared three search strategies (Bayesian optimization, random search, and multi-objective Pareto search) to understand the trade-offs between model accuracy and efficiency.
            </p>
            <p>
              The study trained 1,800 networks (20 seeds x 3 methods x 30 trials). Bayesian (TPE) search cut median best validation error 46.5% versus random search after 30 trials (paired Wilcoxon p = 0.002), with test R² of 0.986 vs 0.980. It is a small synthetic problem, and the goal wasn't to solve a hard problem, but to run a clean, well-instrumented experiment that surfaces practical, transferable lessons about optimizing small ML models.
            </p>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">How I ran it</h3>
              <ul className="space-y-2 list-disc pl-5 marker:text-accent-500">
                {howIRanIt.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Figure viewer: reader-controlled, no autoplay */}
          <figure className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-md bg-[#0d1626] ring-1 ring-gray-200">
              <img
                src={RESEARCH_FIGURES[figure].src}
                alt={RESEARCH_FIGURES[figure].caption}
                className="w-full aspect-[16/10] object-contain"
              />
            </div>
            <figcaption className="mt-3 min-h-[4.5rem] text-sm text-gray-600 leading-relaxed">
              <span className="font-semibold text-gray-900">Fig. {figure + 1}.</span> {RESEARCH_FIGURES[figure].caption}
              <span className="mt-1 block text-xs text-gray-500">Screenshots of the PyQt6 dashboard I built, taken during short demo runs.</span>
            </figcaption>
            <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-3 text-sm whitespace-nowrap">
              <button type="button" onClick={() => step(-1)} className="font-medium text-gray-600 hover:text-accent-700 transition-colors">
                ← Previous
              </button>
              <span className="text-gray-500 tabular-nums">
                {figure + 1} of {RESEARCH_FIGURES.length}
              </span>
              <button type="button" onClick={() => step(1)} className="font-medium text-gray-600 hover:text-accent-700 transition-colors">
                Next →
              </button>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};

// --- COMPONENT: ABOUT & EDUCATION ---
const AboutSection = () => (
  <section id="about" className="scroll-mt-16 py-24 border-t border-gray-200">
    <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
      <div>
        <SectionHeading title="About" />
        <p className="-mt-2 text-lg text-gray-700 leading-relaxed mb-8">
          {PORTFOLIO_DATA.about}
        </p>
        <h3 className="font-semibold text-gray-900">The Pennsylvania State University</h3>
        <p className="text-gray-500 text-sm mb-3">University Park, PA · GPA: 3.5 / 4.0</p>
        <ul className="space-y-2 list-disc pl-5 marker:text-accent-500 text-gray-600">
          {[
            "B.S. Computer Science · Minor in Mathematics",
            "Expected Graduation: May 2028",
            "Coursework: Data Structures & Algorithms, Discrete Mathematics, Linear Algebra, Object-Oriented Programming",
            "Commonwealth Engineering Scholar · Behrend Honors Program",
            "Nittany AI Leadership Academy · Nittany AI ELP",
          ].map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>

      {/* SKILLS: plain lists instead of a wall of chips */}
      <div id="skills" className="lg:pt-2">
        <h3 className="font-serif text-2xl font-semibold text-gray-900 mb-2">Tools I use</h3>
        <dl className="divide-y divide-gray-200 border-y border-gray-200">
          {PORTFOLIO_DATA.skills.map((skill) => (
            <div key={skill.category} className="grid sm:grid-cols-[8rem_minmax(0,1fr)] gap-x-6 gap-y-1 py-4">
              <dt className="text-sm font-semibold text-gray-900">{skill.category}</dt>
              <dd className="text-sm text-gray-600 leading-relaxed">{skill.items.split(',').map((s) => s.trim()).join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

// --- COMPONENT: CONTACT ---
const ContactSection = () => (
  <section id="contact" className="scroll-mt-16 py-24 border-t border-gray-200">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="font-serif text-4xl md:text-6xl font-semibold tracking-tight text-gray-900">Let's Connect</h2>
      <p className="mt-6 max-w-3xl text-lg md:text-xl text-gray-600 leading-relaxed">
        Email is the best way to reach me:{' '}
        <a href={`mailto:${PORTFOLIO_DATA.email}`} className={textLinkClass}>{PORTFOLIO_DATA.email}</a>. I'm also on{' '}
        <a href={PORTFOLIO_DATA.linkedin} target="_blank" rel="noreferrer" className={textLinkClass}>LinkedIn</a> and{' '}
        <a href={PORTFOLIO_DATA.github} target="_blank" rel="noreferrer" className={textLinkClass}>GitHub</a>.
      </p>
      <p className="mt-3 text-gray-500">Based in Austin, TX · Studying at University Park, PA.</p>
    </div>
  </section>
);

// --- COMPONENT: STANDARD FOOTER ---
const Footer = () => (
    <footer className="w-full border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <p className="text-sm text-gray-600">Alex Hasenbein · Computer Science &amp; Mathematics · Penn State University Park</p>
          <p className="text-xs text-gray-400 mt-1">
            © {new Date().getFullYear()} Alex Hasenbein. Built with React, Tailwind & Three.js particles.
          </p>
        </div>
        <div className="flex items-center gap-2">
            <a href={`mailto:${PORTFOLIO_DATA.email}`} aria-label="Email" className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-accent-600">
                <Mail size={18} />
            </a>
            <a href={PORTFOLIO_DATA.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-accent-600">
                <Linkedin size={18} />
            </a>
            <a href={PORTFOLIO_DATA.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-accent-600">
                <Github size={18} />
            </a>
        </div>
      </div>
    </footer>
);

// --- MAIN APP COMPONENT ---
const App = () => {
  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-900 selection:bg-accent-100 selection:text-accent-900">
      <StickyNavbar />
      <Hero />

      <main className="relative z-20 bg-gray-50">
        <WorkExperienceSection />
        <ProjectsSection />
        <HackathonSection />
        <ResearchSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
