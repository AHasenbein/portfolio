// All site content lives here. Components only decide how much of it to show.
// Long-form text is kept word for word from the previous site, even where the
// page now shows only a short summary and puts the rest behind a click.

import bowieImg from './assets/bowieForum.jpg';
import particlesImg from './assets/particles.jpg';
import dcKickoff from './assets/dc-kickoff.jpg';
import dcQa from './assets/dc-qa.jpg';
import dcGame from './assets/dc-game.jpg';
import chGraph from './assets/ch-graph.jpg';
import chHome from './assets/ch-home.jpg';
import chPlan from './assets/ch-plan.jpg';
import chInternships from './assets/ch-internships.jpg';
import shSwipe from './assets/sh-swipe.jpg';
import shDashboard from './assets/sh-dashboard.jpg';
import shSwipe2 from './assets/sh-swipe2.jpg';
import lepusDashboard from './assets/lepus-dashboard.webp';
import lepusDashboardCover from './assets/lepus-dashboard-cover.webp';
import lepusHero from './assets/lepus-hero.webp';
import lepusAnalyzer from './assets/lepus-analyzer.webp';
import lepusDealFinder from './assets/lepus-dealfinder.webp';
import lepusLab from './assets/lepus-lab.webp';
import lepusAccuracy from './assets/lepus-accuracy.webp';
import leveeTitle from './assets/levee-title.webp';
import leveeTitleCover from './assets/levee-title-cover.webp';
import leveeFlood from './assets/levee-flood.webp';
import leveeAverage from './assets/levee-average.webp';
import leveeMemo from './assets/levee-memo.webp';
import leveeClaims from './assets/levee-claims.webp';
import waymoPhoto from './assets/waymo-photo.jpg';
import miamiTixHome from './assets/miamitix-home.jpg';

// In development, link to the research site's local dev server instead of the live one.
export const RESEARCH_URL = import.meta.env.DEV ? 'http://localhost:5174' : 'https://research.alexhasenbein.com';

export const PROFILE = {
  name: 'Alex Hasenbein',
  title: 'Software Engineer & Machine Learning Researcher',
  tagline: 'I build software systems and explore how machine learning models learn, generalize, and fail.',
  // Shown under the tagline in the hero.
  education: 'Computer Science · Mathematics minor · Penn State University Park · Class of 2028',
  about: [
    "I'm a Computer Science major with a Mathematics minor at Penn State University Park, and I completed the Behrend Honors Program. I've shipped production dashboards and a forecasting model at Flex. Next summer im joining Waymo as a software engineering intern. On my own I build full-stack apps, machine learning systems, and multi-agent tools.",
    "On the research side I'm drawn to how neural networks are optimized, why they generalize (or don't), how LLMs should be evaluated. Long term I want to do a PhD, help push AI forward, and build things that truly make people's lives better.",
  ],
  researchInterests: 'Neural network optimization, generalization, LLM evaluation, fundamental machine learning',
  motto: 'Try. Fail. Innovate.',
  email: 'hasenbeinalex@gmail.com',
  website: 'https://alexhasenbein.com',
  location: 'Austin, TX',
  linkedin: 'https://www.linkedin.com/in/alexhasenbein/',
  github: 'https://github.com/AHasenbein',
  research: RESEARCH_URL,
  // Résumé link is off until a current PDF is added (import it and set it here).
  resume: null,
};

export const INCOMING = {
  role: 'Incoming Software Engineering Intern',
  company: 'Waymo',
  team: 'Commercialization',
  when: 'Summer 2027',
  location: 'Mountain View, California',
  note: "I'm excited to be joining Waymo's commercialization team.",
  photo: waymoPhoto,
  photoAlt: 'Alex giving a thumbs up next to a Waymo vehicle',
};

export const EDUCATION = {
  school: 'The Pennsylvania State University',
  campus: 'University Park, PA',
  gpa: '3.5 / 4.0',
  degree: 'B.S. Computer Science · Minor in Mathematics',
  graduation: 'May 2028',
  coursework:
    'Data Structures & Algorithms, Discrete Mathematics, Linear Algebra, Calculus & Vector Analysis, Object-Oriented Programming. In progress: Probability & Stochastic Processes, Differential Equations',
  honors: [
    'Behrend Honors Program (completed)',
    'Commonwealth Engineering Scholar',
    'Nittany AI Leadership Academy · Nittany AI ELP',
  ],
  leadership: [
    'ELP Chair · Nittany AI Student Society',
    'Vice President · Pickleball Club, Penn State Behrend',
    'Treasurer · Entrepreneurship Club, Penn State Behrend',
  ],
};

// Kept to what the projects and experience on this page actually use.
export const SKILLS = [
  { category: 'Languages', items: 'Python, TypeScript, JavaScript, C#, Java, C++, SQL' },
  {
    category: 'Frameworks',
    items: 'React, Next.js, Node.js, Express, ASP.NET, PyTorch, LightGBM, pandas, scikit-learn, Three.js',
  },
  { category: 'Tools', items: 'Git, Docker, MongoDB, SQL Server, AWS' },
];

export const EXPERIENCE = [
  {
    company: 'Waymo',
    title: 'Incoming Software Engineering Intern, Commercialization',
    location: 'Mountain View, CA',
    dates: 'Summer 2027',
    incoming: true,
    summary: "Incoming. I'm thrilled to be joining Waymo's Commercialization team this summer.",
    points: [],
  },
  {
    company: 'Flex',
    title: 'Software Engineering and Machine Learning Intern',
    location: 'Austin, TX',
    dates: 'May 2026 – Aug 2026',
    summary: 'Forecasting models, production SQL, and dashboards for process engineering.',
    points: [
      'Built a LightGBM model (pandas, scikit-learn) forecasting board build time on 1M+ records; 90% of predictions landed within 30 seconds of actual on a separate, leakage-controlled test set.',
      'Eliminated tempdb exhaustion on production datasets of 4M+ rows by parallelizing query chunking; engineered features from SQL Server views and optimized complex queries.',
      'Delivered real-time C# (ASP.NET) dashboards with dynamic charts, tables, and filters for the process engineering team, plus Python (Plotly, pandas) reporting tooling that cut weekly analysis time by 2 hours on average.',
      'Owned delivery of 2 HQ-wide projects, managing version control and roadmap tracking: a PCN/deviation tool and a migration of ~20 daily emails into an engineering dashboard.',
    ],
  },
  {
    company: 'Penn State',
    title: 'Undergraduate Researcher, Honors Option · continued independently in 2026',
    location: 'Erie, PA',
    dates: 'Jan 2025 – May 2025',
    summary: 'Supervised honors research on hyperparameter search for small neural networks, extended independently in 2026.',
    points: [
      'Designed and ran a 1,800-network PyTorch study comparing Bayesian (Optuna TPE) and random hyperparameter search for small networks that predict quadratic roots, supervised by Dr. Ziyun Huang.',
      'Built the framework comparing Bayesian, random, and multi-objective Pareto search, with a root-type-balanced data pipeline, an evaluation suite (MAE, RMSE, R², parameter count, inference latency), and a PyQt6 dashboard.',
      'Traced poor accuracy back to the data. Quadratic roots scale as 1/a, so near-zero a values dominated the loss, and restricting |a| to at least 0.5 took a fixed network from R² 0.48 to 0.95 (measured in the 2026 re-run).',
      'Continued the study independently in November and December 2026: fixed data and seeding bugs, re-ran all 1,800 networks, and tested the retrained best models on fresh data. The results are in Research below.',
    ],
  },
];

// Projects and hackathons, merged. `featured` tiles render large.
// `award` is the small label on the tile. `hidden` keeps old entries without showing them.
// `wide` makes a featured tile span the full row. `cover` overrides the tile image (default: the first of `images`).
export const WORK = [
  {
    id: 'lepus',
    title: 'Lepus Analytics',
    summary: 'Underwrites any Austin rental in thirty seconds: value, rent, cash flow and a max offer, with the error range shown.',
    award: 'Founder · Live product',
    badge: 'Serving a real estate investment client in Austin',
    featured: true,
    wide: true,
    tech: 'JavaScript, React, Node.js, Express, MongoDB, Gradient-Boosted Trees, OpenRouter',
    cover: lepusDashboardCover,
    images: [lepusDashboard, lepusHero, lepusAnalyzer, lepusDealFinder, lepusLab, lepusAccuracy],
    links: [{ label: 'Live site', href: 'https://lepusanalytics.com' }],
    description: [
      'A home valuation and underwriting platform for rental investors in the Austin metro, serving a real estate investment client. Open a home and Lepus returns its estimated value with an 80% range, adjusted comparable sales, a rent baseline, and the whole deal underwritten: cash flow, cap rate, DSCR, cash-on-cash, 10-year IRR, and the highest price that still clears the lender\'s DSCR minimum.',
      'The valuation model is gradient-boosted trees I wrote from scratch in JavaScript. On 14,824 historical Austin home sales it cuts median valuation error about 22% against a ZIP + size regression baseline (9.5% vs 12.1%), and its 80% price ranges contained the actual sale price 79.8% of the time on sales it never saw. Comparable sales are adjusted by the model and found through a spatial grid index for fast nearest-neighbor lookups.',
      'Deal Finder underwrites every home in the market against your financing and ranks them by cash flow, cap rate, debt-service coverage or discount to value. The underwriting engine (cash flow, cap rate, mortgage amortization) is deterministic and unit-tested, and a parity test keeps the browser copy used by the homepage demo identical to the server\'s. Claude writes a plain-English deal memo on top of the numbers but never changes one.',
    ],
    highlights: [
      'Drag the down payment or mortgage rate and watch all 14,403 modeled homes re-screen on a map, in the browser.',
      'Describe the deal you want in plain English and Claude sets the Deal Finder filters.',
      'Lepus Game (beta): a pixel-art landlord game played on real Austin prices, rents and mortgage rates back to the 1980s.',
    ],
  },
  {
    id: 'devcord',
    title: 'DevCord',
    summary: 'Three AI agents that plan, build, and review code together inside Discord, with voice Q&A.',
    award: '1st Place · AI Agents & LLMs',
    event: 'Behrend Hackathon',
    badge: 'Built solo in 10 hours',
    featured: true,
    tech: 'TypeScript, Discord.js, OpenRouter, Whisper',
    images: [dcKickoff, dcQa, dcGame],
    links: [
      { label: 'Watch demo', href: 'https://www.youtube.com/watch?v=mAAqsrhs_VM' },
      { label: 'GitHub', href: 'https://github.com/AHasenbein/Devcord-Multi-Agent' },
    ],
    description: [
      '1st Place, AI Agents & LLMs, Behrend Hackathon. A multi-agent AI orchestration platform: I architected specialized agents (Manager, Dev, QA), each its own bot with a scoped role, plus a manifest-designated command handler, and task handoff in strict TypeScript using Discord.js and OpenRouter, with modular model routing to swap LLMs per agent without modifying orchestration logic. It implements autonomous project kickoff, thread-based task decomposition, and persistent run/state tracking with pause/resume/cancel controls, plus voice-first Q&A via local Whisper STT/TTS in Discord voice channels.',
    ],
    highlights: [
      'Join a Discord call and ask a bot questions about your live project context.',
      'Watch agents ask each other for help when the question is outside their domain.',
      'Get high-quality, cross-agent feedback while one bot is building.',
    ],
  },
  {
    id: 'levee',
    title: 'Levee',
    summary: 'Stress-tests a rental property deal against its worst plausible flood year.',
    award: '3rd Place · c0mpiled 15',
    event: 'Penn State',
    badge: 'Built in 4 hours',
    featured: true,
    tech: 'React, TypeScript, Hono, Netlify Functions, AWS Bedrock, Stripe',
    cover: leveeTitleCover,
    images: [leveeTitle, leveeFlood, leveeAverage, leveeMemo, leveeClaims],
    links: [
      { label: 'Live site', href: 'https://levee.rentals/' },
      { label: 'Watch demo', href: 'https://youtu.be/KqTA5zFdFT0' },
      { label: 'GitHub', href: 'https://github.com/AHasenbein/Levee' },
    ],
    description: [
      'Stress-tests a rental property deal against its worst plausible year. A deal that looks fine on an average year can flip to failing once a flood year hits, with vacancy, the insurance deductible, and uninsured repairs applied.',
      'A deterministic engine computes every number (NOI, DSCR, out-of-pocket cost) plus a seeded 10,000-path Monte Carlo simulation, using flood zones from FEMA and Census lookups. AWS Bedrock writes an investment memo, and every figure in it is checked against the engine output. A Deal Finder agent screens listings and pays per analysis through an HTTP 402 flow under a spending cap, alongside Stripe credits and plans. Built with React, TypeScript, Hono, and Netlify Functions.',
    ],
  },
  {
    id: 'miamitix',
    // Off for now. Delete this line to bring the tile back (the screenshot is still in assets).
    hidden: true,
    title: 'MiamiTix',
    summary: 'A zero-fee ticket marketplace for Miami music events, built and run solo.',
    award: 'Live product',
    badge: 'Built solo',
    featured: true,
    wide: true,
    tech: 'TypeScript, Next.js, React, Express, MongoDB, JWT, Google OAuth, Zod, Docker, Fly.io, Netlify, Cloudinary',
    images: [miamiTixHome],
    links: [
      { label: 'Live site', href: 'https://tixmiami.com' },
      { label: 'GitHub', href: 'https://github.com/AHasenbein/MiamiTix' },
    ],
    description: [
      'A ticket marketplace for Miami music events, live at tixmiami.com. Fans browse events and request tickets from verified sellers with zero fees, and sellers list tickets with market floor pricing and seat types.',
      'I built it solo as a TypeScript monorepo: a Next.js frontend on Netlify and an Express API running in Docker on Fly.io. The API is split into eight domain modules (auth, events, listings, transactions, sellers, admin, proof and social), most of them layered into domain, application, infrastructure and presentation code. Auth covers JWT sessions, Google OAuth, email verification, bcrypt password hashing, Zod request validation, and rate limiting on login and email attempts.',
      'Sellers apply on the site and admins approve them, with decision emails and a dry-run migration script that moved the old email allowlist into the database. Smoke tests cover auth, listings, events and accounts.',
    ],
  },
  {
    id: 'particles',
    title: 'Particles Interlinked',
    summary: 'Real-time particle physics in WebGL with Three.js.',
    award: '~22% FPS gain',
    featured: true,
    tech: 'Next.js, React, Three.js, Node.js',
    images: [particlesImg],
    links: [{ label: 'Live site', href: 'https://particlesv1.netlify.app/' }],
    description: [
      'Developed a complex real-time particle simulation system using Three.js with WebGL rendering, applying physics concepts such as particle interactions, gravitational attraction, and collision detection implemented efficiently in JavaScript. Integrated performance monitoring and leveraged WebGL for hardware-accelerated graphics rendering, increasing FPS by ~22% consistently. Migrated from a 2D to a 3D library, improving visual dynamism and rendering speed over the prior implementation.',
    ],
  },
  {
    id: 'bowieforum',
    title: 'BowieForum',
    summary: 'A full-stack student forum serving 150+ active users.',
    award: '120 ms → 30 ms',
    featured: true,
    tech: 'React, MongoDB, Node.js',
    images: [bowieImg],
    links: [{ label: 'Live site', href: 'https://bowieforum.com/' }],
    description: [
      'Designed and deployed a full-stack student forum serving 150+ active users. Added compound MongoDB indexes for thread and feed queries, cutting average response time from roughly 120 ms to 30 ms under concurrent traffic, and used pagination to load posts efficiently. Built a responsive React frontend and a RESTful Node.js backend, and deployed it with a DevOps plan.',
    ],
  },
  {
    id: 'course-horse',
    title: 'Course Horse',
    summary: 'An AI academic planner that turns Penn State prerequisites into an interactive graph.',
    award: 'HackPSU Spring 2026',
    event: 'Team of 4',
    tech: 'Next.js, React, TypeScript, React Flow, Gemini API, MongoDB',
    images: [chGraph, chHome, chPlan, chInternships],
    links: [{ label: 'GitHub', href: 'https://github.com/coursehorsehackspu/USB_C_HackPSU/tree/finals' }],
    description: [
      'An AI academic-planning platform for Penn State students, built by a team of 4 at HackPSU Spring 2026. I built the prerequisite graph: a recursive builder that handles OR conditions, corequisites, cycle detection, and depth limiting, rendered as an interactive React Flow visualization with Dagre auto-layout and course nodes colored by completed, available, or locked. I also integrated the Gemini-powered "Horsey" AI counselor into graph building, so it can construct graph views from chat through structured actions.',
    ],
  },
  {
    id: 'swipehire',
    title: 'SwipeHire',
    summary: 'Swipe-to-hire recruiting that ranks candidates and learns from recruiter feedback.',
    award: 'NexHacks 2026',
    event: 'Carnegie Mellon University · Team of 4',
    tech: 'Next.js, React, TypeScript, Tailwind CSS, Zustand, Framer Motion',
    images: [shSwipe, shDashboard, shSwipe2],
    links: [{ label: 'GitHub', href: 'https://github.com/nexhacks-proj/nexhacks' }],
    description: [
      'An AI recruiting platform built by a team of 4 at NexHacks 2026 at Carnegie Mellon University. It ranks candidates by matching resumes to job requirements and learns from recruiter feedback in real time. I built the frontend: the Framer Motion swipe interface, candidate cards and detail views, job creation, and the jobs-management dashboard with search and filtering. I also added the MongoDB database with a local-storage fallback, error handling, and Netlify deployment fixes. 32 of the team\'s 74 commits in about 3 days.',
    ],
  },
  // Shown in the Research section (RESEARCH_TOOL below), so hidden here to avoid listing it twice.
  {
    id: 'truesearch',
    hidden: true,
    title: 'TrueSearch',
    summary: 'An LLM research pipeline that extracts sourced metrics from 500+ papers.',
    tech: 'TypeScript, React, MongoDB, LLM Extraction, Docker',
    images: [],
    links: [{ label: 'GitHub', href: 'https://github.com/AHasenbein/TrueSearch' }],
    description: [
      'A research pipeline that ingests sargassum and pyrolysis literature (500+ papers processed) through the Semantic Scholar and Crossref APIs, HTML scraping, and GROBID PDF parsing. An LLM (Gemini, with OpenRouter fallback on rate limits) extracts metrics into strict JSON with a model-quoted source snippet and a confidence score for each one. A human validation UI lets me approve, edit, or reject results, and a staged search pipeline streams live progress over server-sent events. Prices are normalized to USD per metric ton and aggregated into weighted averages. Built for Nori, the Hult Prize venture where I am co-founder and CTO.',
    ],
  },
  // Hidden on the old site too. Kept so nothing is lost.
  {
    id: 'locked-buds',
    hidden: true,
    title: 'Locked Buds',
    tech: 'Data Science, API Integration, Algorithms',
    images: [], // screenshot: src/assets/lockedBuds.png
    links: [{ label: 'Live site', href: 'https://lockedbuds.com/' }],
    description: [
      'I designed and developed Locked Buds as a dynamic academic management application. The system allows users to input their grades and schedule, which is then processed to provide a comprehensive, point-based overview of their academic standing. It tracks essential metrics like percent completion of necessary tasks and overall schedule adherence. The final academic score is calculated using a proprietary algorithm that synthesizes all user-provided data into a single, actionable performance metric.',
    ],
  },
  {
    id: 'sandwich-hero',
    hidden: true,
    title: 'Sandwhich Hero',
    tech: 'javascript, game design, React',
    images: [], // screenshot: src/assets/sand.png
    links: [{ label: 'Live site', href: 'https://sandhero.netlify.app/' }],
    description: ['Based on experience...'],
  },
];

// The Research section. Study figures come from the November 2026 re-run (results/verify_claims.json)
// and the December 2026 follow-up (results/followup/followup.json) in Quadratic-Equation-Predictor-V2.
export const RESEARCH_INTRO =
  "I built my experiments so the results are clear. Everything here is open source, including results that didn't go as expected.";

export const RESEARCH_STUDY = {
  eyebrow: 'Penn State Honors Research · 2025, extended 2026',
  title: 'Neural Network Hyperparameter Optimization',
  question: 'Does Bayesian search find better small neural networks than random search?',
  summary:
    'Small PyTorch networks learn to predict the roots of a quadratic from its coefficients. The quadratic formula gives us the exact answer for this problem so data is unlimited and every error can be measured. Bayesian search (Optuna TPE) and random search tuned the same networks on the same data across 10 paired seeds.',
  finding:
    'Bayesian search wasted far fewer trials, but once the best networks were retrained and tested on fresh data, they were no more accurate than random search’s.',
  stats: [
    { value: '1,800', label: 'networks trained: 10 seeds × 2 methods × 90 trials' },
    { value: '91.7%', label: 'lower median validation MSE per trial with Bayesian search (p = 0.002, 10 of 10 seeds)' },
    { value: 'p = 0.63', label: 'retrained best networks on 9,999 new equations: no detectable difference' },
  ],
  timeline: [
    {
      when: 'Spring 2025',
      what: 'Honors option, supervised by Dr. Ziyun Huang',
      detail: 'Came up with the question, built the framework and PyQt6 dashboard, and ran the original 1,800-network study.',
    },
    {
      when: 'Summer 2025',
      what: 'Kept refining it on my own',
      detail: 'Kept working on the project through the summer, refining the framework and the experiments. That code was lost along with the original.',
    },
    {
      when: 'Nov 2026',
      what: 'Independent re-run',
      detail: 'Fixed how repeated roots were generated and seeded both samplers, then re-ran the full study with the statistic and test written into the script before it ran.',
    },
    {
      when: 'Dec 2026',
      what: 'Independent follow-up',
      detail: 'Retrained the 20 best configurations from 3 new initializations each and tested them on freshly generated equations. Changing only the starting weights moved error more than the choice of method did.',
    },
  ],
  note: 'All figures are from the 2026 re-run and follow-up. The original 2025 code was lost, and the write-up explains how its numbers differ.',
  tech: 'Python, PyTorch, Optuna, SciPy, PyQt6',
  links: [
    { label: 'Read the study', href: RESEARCH_URL, primary: true },
    { label: 'GitHub', href: 'https://github.com/AHasenbein/Quadratic-Equation-Predictor-V2' },
  ],
};

// Only describes what is built. The questions are framed as next steps: none of them have been run.
export const RESEARCH_TOOL = {
  eyebrow: 'Research tool · LLM-based scientific information extraction',
  title: 'TrueSearch',
  summary:
    'Pulls quantitative claims out of scientific papers with an LLM and stores the source sentence next to every number, so each one can be checked by a person.',
  description: [
    'Papers come in through the Semantic Scholar and Crossref APIs, HTML scraping, and GROBID PDF parsing. Gemini (with an OpenRouter fallback on rate limits) returns each metric as schema-validated JSON with its value, a confidence score, and a model-quoted source snippet. A review UI lets me approve, edit, or reject every extraction, and those decisions are saved next to the model’s output.',
    'I built it for Nori Power, the Hult Prize venture where I’m co-founder and CTO, and it has processed 500+ papers on sargassum and pyrolysis.',
  ],
  questionsLabel: 'What it’s set up to test next',
  questions: [
    'How often does the quoted snippet actually appear word for word in the paper?',
    'Does the model’s confidence score predict which extractions a reviewer approves?',
    'How much do different LLMs disagree when they read the same papers?',
  ],
  questionsNote: 'The tool already stores the source text, model output and reviewer decisions these would use. None of these experiments have been run yet.',
  tech: 'TypeScript, React, Node.js, MongoDB, Gemini, GROBID, Docker',
  links: [{ label: 'GitHub', href: 'https://github.com/AHasenbein/TrueSearch', primary: true }],
};
