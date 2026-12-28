/** Everything the site says lives here. Edit this file to change the copy. */

export const PROFILE = {
  name: 'Akshat Mishra',
  role: 'Software Engineer',
  place: 'Indore, India',
  timeZone: 'Asia/Kolkata',
  email: '09akshatmishra@gmail.com',
  resume: '/Akshat-Mishra-Resume.pdf',
  github: 'https://github.com/Cryptid09',
  linkedin: 'https://www.linkedin.com/in/akshat-mishra-947973289/',
  headline: 'I set up camp where the problem is.',
  intro: 'I’m Akshat, a software engineer. I build and deploy software that solves problems where they happen.',
};

export interface Job {
  title: string;
  place: string;
  dates: string;
  points: string[];
  /** Current roles get the lit camp. */
  current?: boolean;
}

export const JOBS: Job[] = [
  {
    title: 'Software Engineer Intern',
    place: 'Oppex',
    dates: 'Aug 2026 to present',
    points: [
      'Oppex is an incident management and on-call platform. I built the health checks for its public status page, covering sign-in, the mobile app, notifications and incoming alerts.',
      'I also built the tools that let AI assistants manage on-call schedules, services and escalation policies. Risky changes need a person to confirm them first.',
    ],
    current: true,
  },
  {
    title: 'Intern',
    place: 'enerzyAI',
    dates: 'Sept 2025 to Feb 2026',
    points: ['I worked on lending software, replacing manual document checks with automated e-KYC. I also added automated tests and a CI pipeline to make releases safer.'],
  },
  {
    title: 'Co-founder',
    place: 'BuildMyNotes',
    dates: 'Started Apr 2025',
    points: ['We launched our study tool at Scaler School of Technology to help students revise faster. At peak exam time it had 272 daily users.'],
  },
  {
    title: 'Vice President',
    place: 'Abhyudaya Coding Club',
    dates: 'Aug 2024 to July 2026',
    points: ['I mentored students in full-stack development and organised workshops, hackathons and programming contests.'],
  },
];

export type StopArt = 'case' | 'papers' | 'notes' | 'forge' | 'trace' | 'road';

export interface Stop {
  art: StopArt;
  title: string;
  context: string;
  body: string;
  fact?: { figure: string; label: string };
  stack: string;
  link?: { label: string; href: string };
}

export const STOPS: Stop[] = [
  {
    art: 'case',
    title: 'Abhedya-Chakra',
    context: 'Best Social Impact award, Void Hacks 8.0',
    body: 'It helps cyber-fraud investigators follow stolen money from a victim’s account, through the mule accounts, to where it was cashed out. Then it writes up the case documents. Our team built it to run fully offline, because the data is evidence.',
    fact: { figure: '2 million', label: 'transactions loaded in under 15 seconds' },
    stack: 'Python, FastAPI, DuckDB, Polars, React, Cytoscape',
  },
  {
    art: 'papers',
    title: 'Loan disbursement and e-KYC',
    context: 'enerzyAI internship, Sept 2025 to Feb 2026',
    body: 'I built and deployed a loan disbursement system that replaced manual document checks with a Digio-powered e-KYC flow.',
    fact: { figure: '~40%', label: 'less manual verification time, projected' },
    stack: 'Go, TypeScript, Clerk, Digio, GitHub Actions',
  },
  {
    art: 'notes',
    title: 'BuildMyNotes',
    context: 'AI notes for students who find it hard to stay focused',
    body: 'It turns lecture videos and transcripts into structured notes and quizzes. Students have generated more than 1,800 sets of notes, and during exams the average session lasted 73 minutes.',
    fact: { figure: '750+', label: 'sign-ups, 348+ of them active' },
    stack: 'React, Express, MongoDB, RabbitMQ, Deepgram, FFmpeg, Azure',
    link: { label: 'Visit buildmynotes.com', href: 'https://buildmynotes.com/' },
  },
  {
    art: 'forge',
    title: 'Forge',
    context: 'DevOps automation platform',
    body: 'One interface for Docker, Git, build and observability tools. Each tool is a plugin, and a job engine runs them as reusable pipelines with retries, live logs and an audit trail over Kafka.',
    stack: 'Java 21, Spring Boot, React, PostgreSQL, Kafka, Docker',
    link: { label: 'Read the code', href: 'https://github.com/Cryptid09/Forge' },
  },
  {
    art: 'trace',
    title: 'Trace Engine',
    context: 'Following money across Ethereum and Bitcoin',
    body: 'An API that traces crypto funds from wallet to wallet over several hops. Every trace is checkpointed, so a long one can stop and pick up where it left off.',
    stack: 'TypeScript, Node.js, Neo4j, PostgreSQL, Redis, BullMQ, AWS',
  },
  {
    art: 'road',
    title: 'Road anomaly detection',
    context: 'Bharat AI-SoC Student Challenge, 2026',
    body: 'A Raspberry Pi that spots potholes and cracks from a live camera feed, then logs each one with a photo for field audits. Tuning the model and camera pipeline took it from 0.35 to between 4 and 6 frames a second.',
    fact: { figure: '10x+', label: 'faster than the first version' },
    stack: 'Python, OpenCV, TensorFlow Lite, ONNX Runtime',
    link: { label: 'Read the code', href: 'https://github.com/Cryptid09/road-detection' },
  },
];

export const SMALLER = [
  {
    title: 'Jenny',
    body: 'Browser extension that summarises WhatsApp Web chats with Gemini.',
    href: 'https://microsoftedge.microsoft.com/addons/detail/jenny/epoljfmcdgjdknkgldeeikcngbdjjpcj',
  },
  {
    title: 'Invento',
    body: 'Inventory system for my college, from purchase to removal.',
    href: 'https://invento-amber.vercel.app/',
  },
  {
    title: 'Job Portal',
    body: 'Job listings, applications and a dashboard to track them.',
    href: 'https://job-finder-lyart.vercel.app/',
  },
];

export const KIT = [
  { label: 'Languages', items: 'JavaScript, TypeScript, Python, Go, C++, Java' },
  { label: 'Frontend', items: 'React, Next.js, Remix, Redux Toolkit, Tailwind CSS, shadcn/ui, Framer Motion, GSAP' },
  { label: 'Backend', items: 'Node.js, Express, FastAPI, Spring Boot, GraphQL, Socket.io, RabbitMQ' },
  { label: 'Databases', items: 'PostgreSQL, MongoDB, Redis, MySQL, Firebase' },
  { label: 'Cloud and tools', items: 'Docker, AWS, Azure, Cloudinary, GitHub Actions' },
  { label: 'Learning now', items: 'Machine learning, browser automation, cloud architecture, Kubernetes' },
];

export const ABOUT = {
  body: [
    'I’m studying Computer Science at Shri Vaishnav Vidyapeeth Vishwavidyalaya in Indore, specialising in information and cybersecurity. I graduate in October 2027.',
  ],
  hackathons: [
    { name: 'Void Hacks 8.0, Indore', when: '2026', what: 'Won Best Social Impact for Abhedya-Chakra' },
    { name: 'Bharat AI-SoC Student Challenge', when: '2026', what: 'Road damage detection on a Raspberry Pi' },
    { name: 'Void Hacks 6.0, Indore', when: '2024', what: 'Student internship management system' },
    { name: 'Hack’Ndore, Indore', when: '2024', what: 'Asset management for the Municipal Corporation' },
  ],
};

export const ABOUT_PAGE = {
  badge: 'THE LORE · INDORE, INDIA',
  name: 'Lord Akshat Mishra',
  intro:
    'Certified builder, part-time chaos coordinator, full-time shipper. I turn caffeine, questionable sleep schedules, and big ideas into real software that actually slaps — no cap.',
  vitals: [
    { label: 'Title', value: 'Lord Akshat Mishra' },
    { label: 'Class', value: 'Software Engineer · CS & Cybersecurity' },
    { label: 'Spawn point', value: 'Indore, MP (SVVV ’27)' },
    { label: 'Current quest', value: 'Oppex · BuildMyNotes' },
    { label: 'Love life', value: 'Scouting Mrs. Mishra (no situationships)' },
  ],
  education: {
    heading: 'The academic arc',
    school: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore',
    degree: 'B.Tech Computer Science (Information & Cybersecurity)',
    dates: 'Aug 2023 – Oct 2027',
    note: 'Specialization in Cybersecurity in collaboration with National Cyber Safety and Security Standards (NCSSS).',
    club: 'Also served as Vice President of Abhyudaya Coding Club (Aug 2024 – July 2026), mentoring devs and running workshops, hackathons, and coding contests.',
  },
  work: {
    heading: 'What I actually do',
    body: [
      'Right now I’m a Software Engineer Intern at Oppex, building health checks for status pages and Java MCP tools so AI assistants can safely handle on-call schedules (with humans still holding the approve button).',
      'Before that I interned at enerzyAI building Go + TypeScript loan disbursement and e-KYC automation, and co-founded BuildMyNotes — an AI study tool that crossed 750+ sign-ups and 348+ active users. My team also bagged Best Social Impact at Void Hacks 8.0 for Abhedya-Chakra, an offline fraud-tracing platform.',
    ],
    likesLabel: 'Lives rent-free in my head',
    likes: [
      'Late-night shipping',
      'System design & backend lore',
      'Cybersecurity rabbit holes',
      'Edge AI & Raspberry Pi',
      'Hackathon chaos',
      'Mentoring builders',
      'Headphones-on lo-fi mode',
      'Chai & coffee supremacy',
      'Unhinged memes & banter',
      'Building things that matter',
    ],
  },
  romance: {
    badge: 'PLOT TWIST · SERIOUSLY FUNNY INQUIRIES ONLY',
    heading: 'Not looking for a girlfriend. Looking for a bride.',
    intro:
      'Skip the talking stage. Skip the 3-month situationship. Skip the “let’s see where this goes” energy. Lord Akshat Mishra is strictly in his endgame era — looking for a girl who’s down to stay forever, aka the future Mrs. Mishra. 😂',
    visionTitle: 'The vision: forever era',
    visionBody:
      'I’m built for the long game. Someone who feels like home base after a wild day, laughs at my terrible jokes, celebrates the big launches, survives the debugging meltdowns, and stays ten toes down for the whole plot.',
    specTitle: 'Mrs. Mishra spec sheet (vibe check)',
    specs: [
      { label: 'Loyalty', value: 'Stays through the lag, the crashes, and the glow-up. Zero ghosting in prod.' },
      { label: 'Energy', value: 'Soft heart, main-character aura, high-tier banter, zero unnecessary drama.' },
      { label: 'Playlist', value: 'Passes the shared-headphones test. Late-night drives & calm talks mandatory.' },
      { label: 'Support', value: 'Cheers loud on launch day, brings chai when Docker refuses to cooperate.' },
      { label: 'Ambition', value: 'Big dreams, grounded soul, ready to co-found a whole household together.' },
      { label: 'Humor', value: 'Finds my jokes funny even when they’re aggressively mid.' },
    ],
    endgameTitle: 'The endgame: 4 kids & zero chill',
    endgameFigure: '4',
    endgameLabel: 'future kids — the official Lord Akshat starting squad.',
    endgameBody:
      'Picture winter walks, matching jackets, cozy inside jokes, Sunday chaos, and a house full of laughter with 4 little Mishras running around (definitely teaching them Git before kindergarten). If you’re wife-material energy with a forever mindset, respectful vibes only — the inbox is technically open. 👀',
  },
};
