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

// In development, link to the research site's local dev server instead of the live one.
export const RESEARCH_URL = import.meta.env.DEV ? 'http://localhost:5174' : 'https://research.alexhasenbein.com';

export const PROFILE = {
  name: 'Alex Hasenbein',
  title: 'Full-Stack Developer & Machine Learning Engineer',
  tagline: 'I build full-stack products, machine learning systems, and agentic AI systems.',
  about:
    'I am a Computer Science major with a Mathematics minor at The Pennsylvania State University. I completed the Behrend Honors Program where I did a research project. I build full-stack applications, ML pipelines, and multi-agent systems, from production analytics dashboards to research-grade evaluation frameworks. My goal is to create something that truly makes peoples lives better.',
  motto: 'Try. Fail. Innovate.',
  email: 'hasenbeinalex@gmail.com',
  website: 'https://alexhasenbein.com',
  location: 'Austin, TX',
  linkedin: 'https://www.linkedin.com/in/alexhasenbein/',
  github: 'https://github.com/AHasenbein',
  // Résumé link is off until a current PDF is added (import it and set it here).
  resume: null,
};

export const INCOMING = {
  role: 'Software Engineering Intern',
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
    'Data Structures & Algorithms, Discrete Mathematics, Linear Algebra, Object-Oriented Programming',
  honors: [
    'Commonwealth Engineering Scholar · Behrend Honors Program',
    'Nittany AI Leadership Academy · Nittany AI ELP',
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
    title: 'Software Engineering Intern, Commercialization',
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
    title: 'Undergraduate Researcher, Honors Option',
    location: 'Erie, PA',
    dates: 'Jan 2025 – May 2025',
    summary: 'A 1,800-network study of hyperparameter search for small neural networks. Figures are from a full re-run in November 2026.',
    points: [
      'Ran a 1,800-network PyTorch study of Bayesian (Optuna) vs random hyperparameter search on synthetic quadratic-root prediction: Bayesian search\'s typical trial had 91.7% lower median validation error (p = 0.002, 10/10 paired seeds), but its best networks showed no detectable advantage on fresh test data (p = 0.63).',
      'Built the framework comparing Bayesian, random, and multi-objective Pareto search, with a root-type-balanced data pipeline, an evaluation suite (MAE, RMSE, R², parameter count, inference latency), and a PyQt6 dashboard.',
      'Raised R² from 0.48 to 0.95 on a fixed architecture by restricting |a| to at least 0.5, since quadratic roots scale as 1/a; tuned models reached 0.98+ at 60 epochs.',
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
    summary: 'Four AI agents that plan, build, and review code together inside Discord, with voice Q&A.',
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
      '1st Place, AI Agents & LLMs, Behrend Hackathon. A multi-agent AI orchestration platform: I architected specialized agents (Manager, Dev, QA, Command) with scoped roles and task handoff in strict TypeScript using Discord.js and OpenRouter, with modular model routing to swap LLMs per agent without modifying orchestration logic. It implements autonomous project kickoff, thread-based task decomposition, and persistent run/state tracking with pause/resume/cancel controls, plus voice-first Q&A via local Whisper STT/TTS in Discord voice channels.',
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
  {
    id: 'truesearch',
    title: 'TrueSearch',
    summary: 'An LLM research pipeline that extracts sourced metrics from 500+ papers.',
    tech: 'TypeScript, React, MongoDB, LLM Extraction, Docker',
    images: [],
    links: [{ label: 'GitHub', href: 'https://github.com/AHasenbein/TrueSearch' }],
    description: [
      'A research pipeline that ingests sargassum and pyrolysis literature (500+ papers processed) through the Semantic Scholar and Crossref APIs, HTML scraping, and GROBID PDF parsing. An LLM (Gemini, with OpenRouter fallback on rate limits) extracts metrics into strict JSON with a verbatim source snippet and a confidence score for each one. A human validation UI lets me approve, edit, or reject results, and a staged search pipeline streams live progress over server-sent events. Prices are normalized to USD per metric ton and aggregated into weighted averages. Built for Nori, the Hult Prize venture where I am co-founder and CTO.',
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

export const RESEARCH = {
  eyebrow: 'Penn State Honors Research',
  title: 'Hyperparameter Optimization of Artificial Intelligence-Based Quadratic Equation Predictors',
  href: RESEARCH_URL,
  // Numbers from the verification run (results/verify_claims.json, Nov 2026) and a follow-up test on fresh data (Dec 2026).
  headline: 'Bayesian search was more efficient, not more accurate.',
  summary:
    'Across 1,800 trained networks, its typical trial had 91.7% lower median validation error than random search’s, on all 10 paired seeds (p = 0.002). After retraining and testing on fresh data, the best networks showed no detectable differences between methods (p = 0.63).',
  note: 'Figures from a November 2026 re-run of the spring 2025 study.',
  stats: [
    { value: '91.7%', label: 'lower median error per trial, Bayesian vs random' },
    { value: 'p = 0.63', label: 'best networks on fresh test data: no detectable difference' },
    { value: '0.48 → 0.95', label: 'R² from one data fix: |a| ≥ 0.5' },
  ],
};
