/** Everything the site says lives here. Edit this file to change the copy. */

export const PROFILE = {
  name: 'Akshat Mishra',
  role: 'Forward Deployed Engineer',
  place: 'Indore, India',
  timeZone: 'Asia/Kolkata',
  email: '09akshatmishra@gmail.com',
  resume: '/Akshat-Mishra-Resume.pdf',
  github: 'https://github.com/Cryptid09',
  linkedin: 'https://www.linkedin.com/in/akshat-mishra-947973289/',
  headline: 'I set up camp where the problem is.',
  intro: 'I’m Akshat, a Forward Deployed Engineer. I build and deploy software that solves problems where they happen.',
};

export type StopArt = 'papers' | 'notes' | 'forge' | 'trace' | 'road';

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
    art: 'papers',
    title: 'Loan disbursement and e-KYC',
    context: 'enerzyAI internship, Sept 2025 to Feb 2026',
    body: 'I built and deployed a loan disbursement system that replaced manual document checks with a Digio-powered e-KYC flow. I also added automated tests and a GitHub Actions pipeline.',
    fact: { figure: '~40%', label: 'less manual verification time, projected' },
    stack: 'Go, TypeScript, Clerk, Digio, GitHub Actions',
  },
  {
    art: 'notes',
    title: 'BuildMyNotes',
    context: 'AI notes for students who find it hard to stay focused',
    body: 'It turns lecture videos and transcripts into structured notes and quizzes. Students spend 73 minutes in an average session and have generated more than 1,800 sets of notes.',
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
    'I’m also Vice President of the Abhyudaya Coding Club. I mentor students in full-stack development and organise workshops, hackathons and programming contests.',
  ],
  hackathons: [
    { name: 'Bharat AI-SoC Student Challenge', when: '2026', what: 'Road damage detection on a Raspberry Pi' },
    { name: 'Void Hacks 6.0, Indore', when: '2024', what: 'Student internship management system' },
    { name: 'Hack’Ndore, Indore', when: '2024', what: 'Asset management for the Municipal Corporation' },
    { name: '0xPPL AlgoBee II, Bangalore', when: '2024', what: 'Competitive programming' },
  ],
};
