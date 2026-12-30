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
    "I'm a Computer Science major with a Mathematics minor at Penn State University Park, and I completed the Behrend Honors Program. I've shipped production dashboards and a forecasting model at Flex. Next summer I'm joining Waymo as a software engineering intern. On my own I build full-stack apps, machine learning systems, and multi-agent tools.",
    "On the research side I'm drawn to how neural networks are optimized, why they generalize (or don't), and how LLMs should be evaluated. Long term I've been considering a PhD and want to help push AI forward, and ultimately I want to build something uniquely mine that improves people's lives.",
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
    summary: "Incoming. I'm joining Waymo's Commercialization team in summer 2027.",
    points: [],
  },
  {
    company: 'Department of Statistics, Penn State University',
    title: 'Undergraduate Research Assistant (Incoming)',
    location: 'University Park, PA',
    dates: 'Starting January 2027',
    summary: 'Research on LLM evaluation and LLM-assisted annotation.',
    points: [],
  },
  {
    company: 'Flex',
    title: 'Software Engineering and Machine Learning Intern',
    location: 'Austin, TX',
    dates: 'May 2026 – Aug 2026',
    summary: 'A forecasting model, production SQL, and dashboards.',
    points: [
      'Built a LightGBM model (pandas, scikit-learn) to forecast board build time on 1M+ records. 90% of predictions were within 30 seconds of actual on a held-out test set.',
      'Eliminated tempdb exhaustion on production datasets of 4M+ rows by parallelizing query chunking. Also engineered features from SQL Server views and optimized queries.',
      'Delivered real-time C# (ASP.NET) dashboards and Python (Plotly, pandas) reporting tooling that cut weekly analysis time by 2 hours on average.',
      'Owned an HQ-wide PCN/deviation tool, built into the engineering dashboard that replaced ~20 daily emails.',
    ],
  },
  {
    company: 'Penn State',
    title: 'Undergraduate Researcher, Honors Option · continued independently in 2026',
    location: 'Erie, PA',
    dates: 'Jan 2025 – May 2025',
    summary: 'Supervised honors research on hyperparameter search for small neural networks, extended independently in 2026.',
    points: [
      'Designed and ran a 1,800-network PyTorch study to compare Bayesian search (Optuna TPE) with random search on small networks that predict quadratic roots. Dr. Ziyun Huang supervised the work.',
      'Built the framework comparing Bayesian, random, and multi-objective Pareto search, with a root-type-balanced data pipeline, an evaluation suite (MAE, RMSE, R², parameter count, inference latency), and a PyQt6 dashboard.',
      'Traced poor accuracy back to the data. Quadratic roots scale as 1/a, so near-zero a values dominated the loss. I fixed that by restricting |a| to at least 0.5.',
      'Continued the study independently in November and December 2026. I fixed data and seeding bugs, re-ran all 1,800 networks, and tested the retrained best networks on fresh data. In the re-run, restricting |a| took a fixed network from R² 0.48 to 0.95. The rest of the results are in Research below.',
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
    summary: 'Give Lepus any Austin rental and it returns the value, rent, cash flow and a max offer in thirty seconds. Its median valuation error is 9.5%, and it shows you the error range.',
    award: 'Founder · Live product',
    badge: 'Serving a real estate investment client in Austin',
    featured: true,
    wide: true,
    tech: 'JavaScript, React, Node.js, Express, MongoDB, Gradient-Boosted Trees, OpenRouter',
    cover: lepusDashboardCover,
    images: [lepusDashboard, lepusHero, lepusAnalyzer, lepusDealFinder, lepusLab, lepusAccuracy],
    links: [{ label: 'Live site', href: 'https://lepusanalytics.com' }],
    description: [
      'Lepus is a home valuation and underwriting platform for rental investors in the Austin metro. It serves a real estate investment client. When you open a home, Lepus returns its estimated value with an 80% range, adjusted comparable sales and a rent baseline. It also underwrites the whole deal. That covers cash flow, cap rate, debt-service coverage (DSCR), cash-on-cash, 10-year IRR, and the highest price that still clears the lender\'s DSCR minimum.',
      'A client reached out to me. The tools out there were either enterprise-only or outdated.',
      'I wrote the valuation model (gradient-boosted trees) from scratch in JavaScript. On 14,824 historical Austin home sales its median valuation error was 9.5%, about 22% lower than the 12.1% from a ZIP + size regression baseline. Its 80% price ranges contained the actual sale price 79.8% of the time on sales it never saw. The model also adjusts the comparable sales. I used a spatial grid index to find them because it makes nearest-neighbor lookups fast.',
      'Why from scratch? It wasn\'t because mine is better. With about 15,000 homes and 18 features, I needed a simple model that I could ship inside a Node app, and 170 lines did that. It\'s plain JSON with no native dependencies, and training and serving share the same feature code. I don\'t expect it to beat XGBoost. If it did, I\'d be suspicious. Accuracy is limited by the data, which is 2018–2021 sales, not by the booster.',
      'The model misses homes in outlier areas like Tarrytown in Austin, where location drives prices up so much that it\'s hard to account for.',
      'Deal Finder underwrites every home in the market against your financing. Then it ranks them by cash flow, cap rate, DSCR or discount to value. The underwriting engine (cash flow, cap rate, mortgage amortization) is deterministic and unit-tested. The homepage demo runs its own copy in the browser, and a parity test keeps that copy identical to the server\'s. Claude writes a plain-English deal memo from the numbers but never changes one.',
    ],
    highlights: [
      'Drag the down payment or mortgage rate and watch all 14,403 modeled homes re-screen on a map, in the browser.',
      'Describe the deal you want in plain English and Claude sets the Deal Finder filters.',
      'Lepus Game (beta) is a pixel-art landlord game played on real Austin prices, rents and mortgage rates back to the 1980s.',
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
      'DevCord is a team of AI agents that works inside Discord. I won 1st place in AI Agents & LLMs at the Behrend Hackathon with it.',
      'I built four specialized agents (Manager, Dev, QA and Command) in strict TypeScript with Discord.js and OpenRouter. Each one has a scoped role, and they hand tasks off to each other. Each agent can run on a different LLM, and I can swap the model without touching the orchestration code.',
      'I wanted to separate the context each one had, and a big part was switching models. One bot orchestrated the others, and coding used a better model than answering basic questions.',
      'When you start a project, the agents split it into tasks across Discord threads. DevCord saves the state of every run, so you can pause, resume or cancel it. You can also join a voice channel and ask about the project. The voice Q&A uses local Whisper STT/TTS.',
      'Text-to-speech and speech-to-text were a pain in the butt, between finding good free libraries and getting Discord to cooperate at all with the voice stuff.',
    ],
    highlights: [
      'Join a Discord call and ask a bot questions about your live project context.',
      'Watch agents ask each other for help when the question is outside their domain.',
      'Get feedback from the other agents while one bot is building.',
    ],
  },
  {
    id: 'levee',
    title: 'Levee',
    summary: 'Tests whether a rental property deal still works in its worst plausible flood year. It also runs a 10,000-path Monte Carlo simulation.',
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
      'Levee tests a rental property deal against its worst plausible year. A deal can look fine in an average year but still fail in a flood year, once you apply vacancy, the insurance deductible and uninsured repairs.',
      'Other tools show a flood risk score. Levee runs a flood scenario through a deal\'s debt-service coverage ratio to show whether it survives a bad year.',
      'A deterministic engine computes every number (NOI, DSCR, out-of-pocket cost) and runs a seeded 10,000-path Monte Carlo simulation. The flood zones come from FEMA and Census lookups. AWS Bedrock writes an investment memo, and every figure in it is checked against the engine output.',
      'There is also a rule-based Deal Finder that screens listings. It pays for each analysis through an HTTP 402 flow and has a spending cap. People can pay with Stripe credits and plans.',
      'The Deal Finder is pretty weak. It\'s more of an algorithm than any AI assistance.',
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
      'I built it solo as a TypeScript monorepo, with a Next.js frontend on Netlify and an Express API running in Docker on Fly.io. The API is split into eight domain modules (auth, events, listings, transactions, sellers, admin, proof and social), most of them layered into domain, application, infrastructure and presentation code. Auth covers JWT sessions, Google OAuth, email verification, bcrypt password hashing, Zod request validation, and rate limiting on login and email attempts.',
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
      'I built a real-time particle simulation in JavaScript with Three.js and WebGL. The particles attract each other through a gravity-like force and bounce off the walls. I started with a 2D library and moved to a 3D one, which looks better and renders faster. I also added performance monitoring. Rendering on the GPU through WebGL raised FPS by about 22%.',
      'I built it for a class project, for fun, and to learn how particles interact. It\'s still one of my favorite projects I\'ve ever made, especially since no AI was used.',
      'I measured the 22% pretty primitively. I ran the same scenarios with and without the fix and did back-of-the-napkin math.',
    ],
  },
  {
    id: 'bowieforum',
    title: 'BowieForum',
    summary: 'A full-stack student forum that had 150+ users at its peak.',
    award: '120 ms → 30 ms',
    featured: true,
    tech: 'React, MongoDB, Node.js',
    images: [bowieImg],
    links: [{ label: 'Live site', href: 'https://bowieforum.com/' }],
    description: [
      'I designed, built and deployed a full-stack student forum that had 150+ users at its peak. It\'s inactive now. It has a responsive React frontend and a RESTful Node.js backend. I added compound MongoDB indexes for the thread and feed queries. That cut the average response time from roughly 120 ms to 30 ms under concurrent traffic. Posts are also paginated so they load efficiently.',
      'This is one of my proudest achievements. Look, I\'ll be the first to say it\'s not the most technical, and it\'s not the most beautiful or brilliant project I\'ve done. But I love what it made: a community. It brought people together. Students who felt their free speech was impeded and punished could publish freely here. No likes, no upvotes, no names, no person behind it. You say what you want to say (except hate speech, which I blocked), and you no longer hold your tongue because of judgment. Free speech and anonymity are what built the internet.',
      'With AI, I could build and add features much faster now.',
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
      'Course Horse is an AI academic planner for Penn State students. We built it as a team of 4 at HackPSU Spring 2026. We picked prerequisites because they\'re interconnected and confusing.',
      'I built the prerequisite graph. Its recursive builder handles OR conditions, corequisites, cycle detection and depth limiting. The graph is an interactive React Flow visualization with Dagre auto-layout, and each course is colored as completed, available or locked. I also connected the Gemini-powered "Horsey" AI counselor to the graph builder, so it can build graph views from chat through structured actions.',
      'What the graph gets wrong is mainly data we missed, or rules we lost when we pruned the trees to make it faster.',
    ],
  },
  {
    id: 'swipehire',
    title: 'SwipeHire',
    summary: 'A recruiting app where you swipe on candidates. It ranks them and learns from recruiter feedback.',
    award: 'NexHacks 2026',
    event: 'Carnegie Mellon University · Team of 4',
    tech: 'Next.js, React, TypeScript, Tailwind CSS, Zustand, Framer Motion',
    images: [shSwipe, shDashboard, shSwipe2],
    links: [{ label: 'GitHub', href: 'https://github.com/nexhacks-proj/nexhacks' }],
    description: [
      'SwipeHire is an AI recruiting platform. We built it as a team of 4 at NexHacks 2026 at Carnegie Mellon University. It ranks candidates by matching resumes to job requirements, and it learns from recruiter feedback in real time.',
      'From working in real estate management and startups, it\'s been obvious to me that parts of the hiring system are broken. In high-volume jobs, recruiters can end up discarding up to 90% of applications. We wanted to make the process more efficient while still giving everyone a fair shot. Resumes get turned into short profiles so the yes/no swipe is faster and clearer.',
      'I built the frontend. That includes the Framer Motion swipe interface, the candidate cards and detail views, job creation, and the jobs dashboard with search and filtering. I also added the MongoDB database with a local-storage fallback, error handling, and Netlify deployment fixes. I made 32 of the team\'s 74 commits in about 3 days.',
      'The ranking was tested on canned data, basically all of it. Hey, it was my first hackathon project.',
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
  "I built my experiments with the question in mind. Everything here is open source, and I keep the results that didn't go as expected.";

export const RESEARCH_STUDY = {
  eyebrow: 'Penn State Honors Research · 2025, extended 2026',
  title: 'Neural Network Hyperparameter Optimization',
  question: 'Does Bayesian search find better small neural networks than random search?',
  summary:
    'I trained small PyTorch networks to predict the roots of a quadratic from its coefficients. The quadratic formula gives me the exact answer for this problem so data is unlimited and every error can be measured. I tuned the networks with Bayesian search (Optuna TPE) and with random search, on the same data across 10 paired seeds.',
  finding:
    'Bayesian search wasted far fewer trials. But when I retrained the best networks and tested them on fresh data, there was no detectable difference between the two methods.',
  stats: [
    { value: '1,800', label: 'networks trained (10 seeds × 2 methods × 90 trials)' },
    { value: '91.7%', label: 'lower median validation MSE per trial with Bayesian search (p = 0.002, 10 of 10 seeds)' },
    { value: 'p = 0.63', label: 'no detectable difference between the retrained best networks on 9,999 new equations' },
  ],
  timeline: [
    {
      when: 'Spring 2025',
      what: 'Honors option, supervised by Dr. Ziyun Huang',
      detail: 'I came up with the question, built the framework and PyQt6 dashboard, and ran the original 1,800-network study.',
    },
    {
      when: 'Summer 2025',
      what: 'Kept refining it on my own',
      detail: 'I worked on the framework and the experiments through the summer. That code was lost along with the original.',
    },
    {
      when: 'Nov 2026',
      what: 'Independent re-run',
      detail: 'I fixed how repeated roots were generated, seeded both samplers, and re-ran the full study. The statistic and the test were set in the script before it ran.',
    },
    {
      when: 'Dec 2026',
      what: 'Independent follow-up',
      detail: 'I retrained the 20 best configurations from 3 new initializations each and tested them on freshly generated equations. Changing only the starting weights moved error more than the choice of method did.',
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
    'TrueSearch uses an LLM to pull numbers out of scientific papers. It stores the snippet the model quoted next to each number so a person can check it.',
  description: [
    'Papers come in through the Semantic Scholar and Crossref APIs, HTML scraping, and GROBID PDF parsing. Gemini returns each metric as schema-validated JSON with its value, a confidence score, and the source snippet it quoted. If Gemini hits a rate limit, OpenRouter takes over. A review UI lets us approve, edit, or reject each extraction, and those decisions are saved next to the model’s output.',
    'We built it for Nori Power, the Hult Prize venture where I’m co-founder and CTO, because it became too time-consuming to comb through papers for a small company. It has processed 500+ papers on sargassum and pyrolysis.',
    'What the model gets wrong is mostly false positives. From memory, roughly 1 in 5 extractions needed an edit or rejection, and we always verified them.',
  ],
  questionsLabel: 'What it’s set up to test next',
  questions: [
    'How often does the quoted snippet actually appear word for word in the paper?',
    'Does the model’s confidence score predict which extractions a reviewer approves?',
    'How much do different LLMs disagree when they read the same papers?',
  ],
  questionsNote: 'None of these experiments have been run yet. The tool already stores the source text, model output and reviewer decisions they need.',
  tech: 'TypeScript, React, Node.js, MongoDB, Gemini, GROBID, Docker',
  links: [{ label: 'GitHub', href: 'https://github.com/AHasenbein/TrueSearch', primary: true }],
};
