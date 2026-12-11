/**
 * Single source of truth for every piece of content on the site.
 * Edit here — no copy lives inside components.
 */

export const PROFILE_URLS = {
  github: 'https://github.com/BroshLee',
  linkedin: 'https://www.linkedin.com/in/ankit-saklani-269730193/',
};

// Web3Forms access key for the contact form (free, no backend).
// Public by design — it ships in the page source, so it isn't a secret.
// Submissions are delivered to the address this key was registered against.
export const CONTACT_FORM_KEY = 'ed3bbe4f-57a1-4f23-954b-84a7d39d151a';

export const person = {
  name: 'Ankit Saklani',
  firstName: 'Ankit',
  role: 'Software Developer',
  headline: 'Backend Engineer — Go · Python · Distributed Data Systems',
  location: 'Delhi, India',
  timezone: 'IST · UTC+5:30',
  email: 'saklanis960@gmail.com',
  resumePath: '/Ankit-Saklani-Resume.pdf',
  available: true,
  availabilityNote: 'Open to backend, platform and LLM infrastructure roles',
  // Used for <meta description>, JSON-LD and social cards.
  metaDescription:
    'Ankit Saklani — Backend engineer working in Go, Python and PHP/Laravel on data-intensive systems: ClickHouse analytics at 100M+ rows, Redis-backed services, and self-hosted LLM inference APIs.',
};

export const hero = {
  eyebrow: 'Backend Engineer · Delhi, India',
  // Rendered as three lines with the middle word emphasised in serif italic.
  titleLines: ['I build backends', 'that stay fast', 'under pressure'],
  emphasis: 'fast',
  intro:
    'Backend engineer with ~3 years on production systems in Go, Python and PHP/Laravel, currently in programmatic advertising. Most of my work is data-intensive and unglamorous: analytics tables with hundreds of millions of rows, Redis-backed lookup services on the request path, and schema migrations on live systems that nobody is supposed to notice.',
  stats: [
    { value: '~3', label: 'Years building backends' },
    { value: '100M+', label: 'Rows per analytics table' },
    { value: '4', label: 'Languages shipped to production' },
    { value: 'Go', label: 'Primary service language' },
  ],
};

export const about = {
  paragraphs: [
    'I’m a backend developer based in Delhi, currently at Z1 Tech in Gurugram working on VDO, a programmatic video advertising platform. My work sits where correctness meets scale: moving reporting onto new ClickHouse schemas across tables holding hundreds of millions of rows, pulling request-path logic out of a legacy PHP monolith into a dedicated Go service, and porting production Laravel modules between dashboard versions without disturbing the permissions and validation rules people already depend on.',
    'That last part is most of the job, honestly. A migration that technically works but quietly changes a business rule is a failed migration. I spend a lot of time reading existing behaviour before replacing it, and I treat “no regressions” as the actual deliverable rather than a nice-to-have alongside it.',
    'Outside work I build with LLMs as infrastructure rather than novelty. I’ve written a self-hosted inference API in FastAPI that streams tokens, persists conversations asynchronously and tracks per-request cost; a CPU-only supervised fine-tuning pipeline teaching a small open model the AdTech vocabulary general-purpose models get wrong; and a hybrid assistant architecture that resolves known questions through ordinary business logic and only escalates genuinely ambiguous input to a model.',
  ],
  pillars: [
    {
      title: 'A good migration is invisible',
      body: 'Porting four production modules between dashboard versions means preserving every permission check and validation rule. If users can tell it happened, something went wrong.',
    },
    {
      title: 'Storage shape ≠ presentation shape',
      body: 'Moving an analytics column from Date to DateTime changed what the warehouse stores, not what the dashboard shows. Keeping those two concerns separate is what made the migration safe.',
    },
    {
      title: 'Pull the hot path out',
      body: 'Targeting and allowed-URL resolution didn’t belong inside a legacy PHP endpoint. A small Go service reading config from Redis gave it a boundary, a stack and a failure mode of its own.',
    },
    {
      title: 'Let the model earn its place',
      body: 'Most questions in a product have deterministic answers. Routing those through business logic and reserving the LLM for genuine ambiguity contains both cost and hallucination surface.',
    },
  ],
  facts: [
    { k: 'Based in', v: 'Delhi, India' },
    { k: 'Working hours', v: 'IST · UTC+5:30' },
    { k: 'Primary stack', v: 'Go · Python · Laravel' },
    { k: 'Focus', v: 'Data-intensive backends · LLM infrastructure' },
    { k: 'Domain', v: 'AdTech — programmatic video' },
    { k: 'Education', v: 'MCA, Graphic Era Hill University' },
  ],
};

export type SkillGroup = {
  id: string;
  layer: string;
  caption: string;
  items: string[];
};

// Grouped by where each technology sits in a request's path, not alphabetically.
export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    layer: 'Languages',
    caption: 'What I write day to day',
    items: ['Go', 'Python', 'PHP', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    id: 'services',
    layer: 'Services & APIs',
    caption: 'How the system is decomposed',
    items: [
      'FastAPI',
      'Laravel',
      'Node.js',
      'RESTful APIs',
      'WebSockets',
      'Server-Sent Events',
      'async/await',
      'Service extraction',
    ],
  },
  {
    id: 'data',
    layer: 'Data & Caching',
    caption: 'Where state lives and how it stays fast',
    items: [
      'ClickHouse',
      'MySQL',
      'PostgreSQL',
      'Redis',
      'SQLAlchemy',
      'AsyncPG',
      'Alembic',
      'Query optimisation',
      'Schema migration',
      'Indexing',
    ],
  },
  {
    id: 'ai',
    layer: 'AI & LLM Systems',
    caption: 'Serving, tuning and evaluating models',
    items: [
      'LLM serving',
      'Streaming inference',
      'Supervised fine-tuning',
      'Tokenisation',
      'Dataset preparation & validation',
      'Model evaluation',
      'Embeddings',
      'RAG',
      'Hugging Face',
      'Ollama',
      'OpenAI / Claude / Gemini APIs',
    ],
  },
  {
    id: 'domain',
    layer: 'AdTech Domain',
    caption: 'Vocabulary you can’t pick up from docs alone',
    items: [
      'Prebid & header bidding',
      'VAST',
      'SSPs',
      'Google MCM',
      'Demand partners',
      'CPM floors',
      'Ad-unit / geo / device targeting',
    ],
  },
  {
    id: 'ops',
    layer: 'Delivery & Operations',
    caption: 'Getting it out and keeping it healthy',
    items: ['Git', 'Linux', 'Docker', 'Nginx', 'Postman'],
  },
  {
    id: 'foundations',
    layer: 'Foundations',
    caption: 'The reasoning underneath the tools',
    items: [
      'System design',
      'Distributed systems',
      'Caching strategies',
      'Backward compatibility',
      'Design patterns',
      'OOP',
      'Code review',
    ],
  },
];

export type Job = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  period: string;
  current?: boolean;
  summary: string;
  bullets: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: 'Z1 Tech',
    role: 'Software Developer',
    location: 'Gurugram, India',
    start: '2024-07',
    end: '',
    period: 'Jul 2024 — Present',
    current: true,
    summary:
      'Backend work on VDO, a programmatic video advertising platform — analytics at scale, service extraction and production migrations.',
    bullets: [
      'Migrated the VDO dashboard from V2 to V3 (PHP 8.1 / Laravel / MySQL), porting the Publisher Management, Reporting, Action Logs and Manage Ads modules while preserving existing role-based permissions, validation rules and session behaviour — no regressions to production business logic.',
      'Moved reporting onto a new ClickHouse schema (pixel_stats_v9 → v10), changing the time column from Date to DateTime across tables of hundreds of millions of rows, and kept dashboards and CSV exports on date-level granularity by separating storage representation from user-facing output.',
      'Built a standalone Go HTTP service for ad targeting and allowed-URL resolution, reading publisher configuration and CPM floor data from Redis — moving a request-path dependency out of a legacy PHP endpoint into a dedicated service.',
      'Replaced hardcoded audit-action identifiers scattered across the codebase with a reusable Laravel trait that resolves action names against a central ActionMaster table, making action logging consistent across modules.',
      'Tuned MySQL read paths through targeted indexing and query refactoring, and cached configuration and lookup data in Redis to cut repeat database hits.',
      'Worked across the AdTech stack end to end: SSPs, Prebid header bidding, VAST, Google MCM, demand partners, CPM floors, and ad-unit / geo / device targeting rules.',
      'Integrated OpenAI and Claude APIs into internal engineering workflows to automate repetitive development tasks.',
    ],
    stack: ['Go', 'Laravel', 'PHP 8.1', 'ClickHouse', 'MySQL', 'Redis', 'LLM APIs'],
  },
  {
    company: 'Ajath Infotech Pvt Ltd',
    role: 'Software Developer',
    location: 'Delhi, India',
    start: '2024-01',
    end: '2024-03',
    period: 'Jan 2024 — Mar 2024',
    summary: 'Backend API development for web platforms, with a focus on payments and real-time delivery.',
    bullets: [
      'Developed backend APIs using Node.js and Laravel for web platforms, implementing efficient data serialisation to reduce payload size.',
      'Integrated payment gateways and real-time notification systems into customer-facing products.',
    ],
    stack: ['Node.js', 'Laravel', 'REST APIs', 'Payment Gateways'],
  },
];

export type Project = {
  id: string;
  title: string;
  kind: 'Personal project' | 'Professional work';
  tagline: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: 'clickhouse-migration',
    title: 'ClickHouse Reporting Migration',
    kind: 'Professional work',
    tagline: 'Changing the time column on tables of hundreds of millions of rows',
    problem:
      'Ad analytics reporting ran on a ClickHouse schema whose time column was a plain Date. Supporting finer-grained reporting meant moving to DateTime — across tables holding hundreds of millions of rows, while existing dashboards and CSV exports kept expecting date-level output.',
    approach:
      'Migrated reporting from pixel_stats_v9 to v10 with the column type changed at the storage layer, then deliberately kept the presentation layer unchanged: queries aggregate up to date granularity where the interface expects a date, so the richer underlying data is available without rewriting every consumer.',
    outcome:
      'The warehouse gained datetime resolution for future reporting while dashboards and exports carried on producing exactly what they produced before — the migration was invisible to the people using it.',
    stack: ['ClickHouse', 'PHP 8.1', 'Laravel', 'SQL', 'Schema Migration'],
  },
  {
    id: 'go-targeting',
    title: 'Go Targeting Service',
    kind: 'Professional work',
    tagline: 'Lifting a request-path dependency out of a legacy PHP monolith',
    problem:
      'Ad targeting and allowed-URL resolution lived inside a legacy PHP endpoint on the serving path, coupled to the rest of the monolith with no boundary of its own and no way to scale or fail independently.',
    approach:
      'Built a standalone Go HTTP service that owns targeting and allowed-URL resolution, reading publisher configuration and CPM floor data straight from Redis and exchanging JSON with the rest of the platform. Scoped the service deliberately narrowly so it could be reasoned about and swapped in without a wider rewrite.',
    outcome:
      'A hot path now has its own service boundary, its own runtime and its own failure mode — and a concrete migration route off the legacy endpoint rather than a plan to rewrite everything at once.',
    stack: ['Go', 'Redis', 'HTTP APIs', 'JSON', 'Linux'],
  },
  {
    id: 'vdo-v3',
    title: 'VDO Dashboard V2 → V3 Migration',
    kind: 'Professional work',
    tagline: 'Porting four production modules without changing what they do',
    problem:
      'Core modules of an ad-tech dashboard — Publisher Management, Reporting, Action Logs, Manage Ads — needed to move from V2 to V3. Years of accumulated business rules, role checks and validation behaviour were load-bearing, and largely undocumented.',
    approach:
      'Read existing behaviour before replacing it, ported module by module through the ORM rather than raw SQL, and resisted unrelated refactoring along the way. Replaced scattered hardcoded audit-action identifiers with a reusable Laravel trait resolving action names against a central ActionMaster table.',
    outcome:
      'Four modules landed on V3 with role-based permissions, validations and session behaviour intact, and action logging became consistent across the codebase instead of being redefined in each module.',
    stack: ['PHP 8.1', 'Laravel', 'MySQL', 'Redis', 'ORM'],
  },
  {
    id: 'llm-api',
    title: 'Local LLM Inference API',
    kind: 'Personal project',
    tagline: 'A self-hosted inference backend with streaming and cost accounting',
    problem:
      'Building on hosted LLM APIs means handing over both your data and your cost model. I wanted to understand what an inference service actually consists of by building the whole backend myself.',
    approach:
      'Wrote a FastAPI service exposing /generate and /chat over models running locally through Ollama — Llama 3.2 3B, Gemma, DeepSeek-Coder, nomic-embed-text — with token-by-token streaming and API-key auth. Persistence is fully async on PostgreSQL via SQLAlchemy and AsyncPG, with Alembic migrations, Pydantic validation, paginated history and a 20-message rolling context window per session.',
    outcome:
      'A reusable local inference backend that records per-request token usage and generation latency, making throughput and cost directly comparable across models and prompt strategies.',
    stack: ['Python 3.10', 'FastAPI', 'Ollama', 'PostgreSQL', 'SQLAlchemy', 'AsyncPG', 'Alembic', 'Pydantic'],
  },
  {
    id: 'finetune',
    title: 'Domain-Specific LLM Fine-Tuning',
    kind: 'Personal project',
    tagline: 'Teaching a small open model the AdTech vocabulary — on CPU only',
    problem:
      'General-purpose models answer AdTech questions imprecisely. Prebid, VAST, SSPs, demand partners and targeting rules carry specific meanings that a model trained on the open web approximates rather than knows. I also wanted to do this without a GPU.',
    approach:
      'Built a supervised fine-tuning pipeline on a prompt/completion dataset drawn from real domain documentation, with separate scripts for dataset preparation, tokenisation validation, training and evaluation. The validation harness caught zero-length completion labels that would otherwise have silently trained the model against empty targets.',
    outcome:
      'A working CPU-only training and evaluation loop that compares base against fine-tuned checkpoints, plus a concrete understanding of where model size, sequence length and batch configuration trade against hardware you actually have.',
    stack: ['Python', 'Hugging Face', 'Tokenizers', 'GGUF', 'CPU-only training'],
  },
  {
    id: 'hybrid-assistant',
    title: 'Hybrid LLM Q&A Assistant',
    kind: 'Personal project',
    tagline: 'An architecture that reaches for the model last, not first',
    problem:
      'The default design for a product assistant sends every question to an LLM. That is expensive, slow, and hallucinates on questions the application could answer exactly from its own data.',
    approach:
      'Designed a FastAPI service that classifies incoming questions first: known questions resolve through deterministic business logic, and only genuinely ambiguous or open-ended input escalates to Gemini. Responses stream over Server-Sent Events, Redis holds session and temporary state, and model-facing code stays separated from business logic.',
    outcome:
      'An architecture where LLM spend and hallucination surface scale with how unusual the question is, rather than with traffic. Currently at design and prototype stage, with the streaming endpoints built.',
    stack: ['FastAPI', 'Python', 'PostgreSQL', 'Redis', 'Gemini', 'SSE'],
  },
  {
    id: 'deep-drop',
    title: 'Deep Drop — Real-Time Multiplayer',
    kind: 'Personal project',
    tagline: 'Adding multiplayer to an existing game without rewriting it',
    problem:
      'Deep Drop was a finished single-player 2D canvas game. Adding 2–4 player real-time multiplayer normally means rebuilding the game loop around a server — and losing the single-player experience in the process.',
    approach:
      'Stood up a Node.js server using Colyseus for room management and state synchronisation over WebSockets, with server-authoritative shared state, room codes for private matches and a live leaderboard — layered onto the existing rendering, input and game-state systems rather than replacing them.',
    outcome:
      'A practical introduction to persistent-connection backends: rooms, concurrent clients, authoritative state and the ways real-time differs from request/response — with the original single-player game still intact.',
    stack: ['JavaScript', 'Node.js', 'Colyseus', 'WebSockets', 'Vite'],
  },
];

export type Education = {
  degree: string;
  institution: string;
  year: string;
  note?: string;
};

export const education: Education[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Graphic Era Hill University',
    year: '2023',
    note: 'Advanced coursework in software engineering, algorithms, databases and distributed systems.',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'Himalayan Institute of Technology',
    year: '2021',
    note: 'Foundations in programming, data structures, operating systems and computer networks.',
  },
];

export const achievements = [
  {
    title: 'Migrated analytics at 100M+ row scale',
    body: 'Moved ad reporting onto a new ClickHouse schema, changing a column type across tables of hundreds of millions of rows while dashboards and exports kept producing identical output.',
  },
  {
    title: 'Gave a hot path its own service',
    body: 'Extracted targeting and allowed-URL resolution from a legacy PHP endpoint into a standalone Go service backed by Redis, with a boundary and failure mode of its own.',
  },
  {
    title: 'Four modules ported, zero regressions',
    body: 'Carried Publisher Management, Reporting, Action Logs and Manage Ads from V2 to V3 with every role check and validation rule preserved.',
  },
  {
    title: 'Built an LLM backend from scratch',
    body: 'Wrote a self-hosted FastAPI inference service with token streaming, async PostgreSQL persistence, rolling context windows and per-request cost tracking.',
  },
  {
    title: 'Fine-tuned a model without a GPU',
    body: 'Built a complete CPU-only supervised fine-tuning and evaluation pipeline, trading model size and sequence length against the hardware actually available.',
  },
  {
    title: 'Caught a silent training bug',
    body: 'A dataset validation step surfaced zero-length completion labels that would have trained the model against empty targets while appearing to run correctly.',
  },
];

export const nav = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'skills', label: 'Skills', index: '02' },
  { id: 'experience', label: 'Experience', index: '03' },
  { id: 'work', label: 'Work', index: '04' },
  { id: 'education', label: 'Education', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
];

export const socials = [
  { label: 'GitHub', href: PROFILE_URLS.github, handle: '@BroshLee' },
  { label: 'LinkedIn', href: PROFILE_URLS.linkedin, handle: 'ankit-saklani-269730193' },
  { label: 'Email', href: `mailto:${person.email}`, handle: person.email },
];
