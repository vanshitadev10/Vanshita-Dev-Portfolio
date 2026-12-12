// All text on the site lives here. Edit this file to update the portfolio;
// the components only handle layout.

export const site = {
  name: 'Vanshita Dev',
  role: 'Software Developer',
  company: 'IBM',
  location: 'Mumbai, India',
  email: 'vanshitadev10@gmail.com',
  github: 'https://github.com/vanshitadev10',
  linkedin: 'https://www.linkedin.com/in/vanshita-dev-022ba721a/',
  // Public link to your current resume (for example a Google Drive "Anyone with the link" URL).
  // Leave it empty to hide the Resume buttons.
  resumeUrl: '',
  url: 'https://vanshita-dev-portfolio.vercel.app/',
};

export const hero = {
  eyebrow: 'Software Developer at IBM · Mumbai, India',
  title: "Hi, I'm Vanshita.",
  tagline: 'I build full-stack and AI products people actually use.',
  intro:
    "I'm a Software Developer at IBM with over two years of experience building full-stack applications for enterprise clients: Google Cloud AI services, a fintech investment app and banking platforms. In my own projects I build AI products with LLMs, RAG and agents, and systems that stay correct under load.",
};

export const stats = [
  { value: '2+ years', label: 'building production software at IBM' },
  { value: '5,000+', label: 'tickets categorized by an SLO dashboard I built' },
  { value: '50+', label: 'secure APIs and payment gateways integrated in a fintech app' },
  { value: '99.9%', label: 'availability kept on business-critical lending apps' },
];

export type Engagement = { title: string; points: string[] };

export type Job = {
  role: string;
  company: string;
  location?: string;
  period: string;
  summary?: string;
  engagements?: Engagement[];
  points?: string[];
  link?: { label: string; href: string };
};

export const experience: Job[] = [
  {
    role: 'Software Developer',
    company: 'IBM',
    location: 'Mumbai, India',
    period: 'July 2024 – Present',
    summary: 'Client engagements across cloud AI, fintech and banking.',
    engagements: [
      {
        title: 'Cloud AI services',
        points: [
          'Built an SLO dashboard that categorizes 5,000+ tickets and automates SLO calculation and status tracking for team and leadership reporting.',
          'Optimized Angular/C++ code and resolved production issues on GCP services, including the Cloud Translation API, Speech-to-Text and Document AI.',
        ],
      },
      {
        title: 'Mutual fund investment app',
        points: [
          'Developed an investment app integrating 50+ secure APIs and payment gateways, with AES-256/RSA encryption and OAuth 2.0 authentication.',
          'Optimized workflows and testing, achieving 40% faster load times, 32% higher engagement and 30% fewer post-launch defects.',
        ],
      },
      {
        title: 'Lending platforms for a small finance bank',
        points: [
          'Managed 3 business-critical lending applications, resolving production issues and driving feature delivery across 3+ cross-functional teams.',
          'Served as the single point of contact across business, IT and vendors, mentoring L1/L1.5 teams and managing escalations to maintain 99.9% availability.',
        ],
      },
    ],
  },
  {
    role: 'Front-End Developer Intern',
    company: 'Mastork Tech.',
    period: 'May 2023 – July 2023',
    points: [
      'Built responsive and scalable user interfaces, turning design concepts into high-performance components and collaborating across teams to deliver production-ready user experiences.',
    ],
    link: { label: 'Project website', href: 'https://spotlet.in' },
  },
];

export type Project = {
  name: string;
  tagline: string;
  points: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    name: 'IncidentIQ',
    tagline: 'AI ticket triage and SLO platform',
    points: [
      'Classifies tickets by category, priority, team and summary with LLM structured JSON output, reaching 86% accuracy on a 100-ticket labelled evaluation set.',
      'Detects duplicate tickets with embeddings in MongoDB Atlas Vector Search; an SLO engine tracks response and resolution times per priority, error budgets and pre-breach alerts.',
      'Runs LLM calls and SLO recalculation off the request path on BullMQ/Redis (retries, dead-letter queue) and streams a live burn-down dashboard over Socket.io.',
    ],
    stack: ['Angular', 'Node.js', 'TypeScript', 'MongoDB', 'BullMQ', 'Redis', 'Socket.io', 'LLMs'],
  },
  {
    name: 'ShopSphere',
    tagline: 'Event-driven e-commerce platform',
    points: [
      'Six Node.js/TypeScript microservices behind an API gateway, with MongoDB, PostgreSQL and Redis per service.',
      'Kafka order processing (order, payment, inventory, notification) with saga compensation, such as refunding a payment when stock reservation fails.',
      'LLM product search with vector similarity, atomic Redis stock reservation and Kubernetes deployment with OpenTelemetry tracing: 1,250 requests/sec at an 88% cache hit rate.',
    ],
    stack: ['Node.js', 'TypeScript', 'Kafka', 'MongoDB', 'PostgreSQL', 'Redis', 'Kubernetes', 'OpenTelemetry'],
  },
  {
    name: 'DocuMind',
    tagline: 'RAG document Q&A assistant',
    points: [
      'Ingests PDF, DOCX and Markdown files into overlapping ~500-token chunks with embeddings and page metadata.',
      'Streams cited answers token by token over Server-Sent Events; hybrid keyword and vector search with re-ranking improved retrieval relevance by 18%.',
      'Enforces per-tenant isolation on every query, so each workspace searches only its own documents.',
    ],
    stack: ['React', 'Node.js', 'TypeScript', 'MongoDB Atlas Vector Search', 'RAG', 'SSE'],
  },
  {
    name: 'HelpDesk AI',
    tagline: 'Customer-support chatbot with live agent handoff',
    points: [
      'Multi-tenant platform with an embeddable chat widget and an LLM agent that calls tools such as order lookup, ticket creation and refund status.',
      "Answers from each business's knowledge base with RAG and hands low-confidence or frustrated chats to a live agent inbox over WebSockets; the bot resolved 70% of test chats without handoff.",
      'Each tenant gets its own knowledge base, branding, API keys and usage limits, with analytics on resolution, CSAT and token cost.',
    ],
    stack: ['Angular', 'Node.js', 'TypeScript', 'MongoDB', 'WebSockets', 'RAG', 'LLM agents'],
  },
  {
    name: 'TicketRush',
    tagline: 'High-concurrency event booking system',
    points: [
      'Handled 7,500 concurrent booking attempts with zero double bookings, using distributed seat locks and a virtual waiting room that admits users in batches.',
      'Interactive seat maps with 10-minute Redis seat holds (SET NX with expiry) that release automatically.',
      'Idempotent payments, PDF tickets with QR check-in, and an LLM assistant that finds seats by querying booking data through tools.',
    ],
    stack: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'LLMs'],
  },
  {
    name: 'CodeArena',
    tagline: 'Real-time collaborative coding platform',
    points: [
      'Shared Monaco editor synced with Yjs, supporting 125 concurrent rooms at 100 ms p95 sync latency.',
      'Runs user code in short-lived Docker containers with CPU, memory and time limits and no network access, dispatched through a job queue and graded against hidden test cases.',
      'LLM interviewer assist for hints, complexity analysis and post-interview summaries, plus WebRTC video chat.',
    ],
    stack: ['React', 'Node.js', 'TypeScript', 'WebSockets', 'Yjs', 'Redis', 'Docker', 'WebRTC'],
  },
  {
    name: 'FinPilot',
    tagline: 'Personal finance and payments app',
    points: [
      'Budgets, recurring bills and CSV bank-statement import, serving APIs at under 200 ms p95 latency.',
      'Test-mode payment flow with webhooks, idempotency keys so retried payments are never charged twice, and a double-entry ledger in PostgreSQL transactions.',
      'LLM transaction categorization at 90% accuracy, plain-English monthly spending summaries and anomaly alerts.',
    ],
    stack: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'LLMs'],
  },
  {
    name: 'CareerCopilot',
    tagline: 'AI job-search assistant',
    points: [
      'LLM resume-to-job matching with a match score, keyword-gap analysis and suggested bullet rewrites, guarded against claiming experience the candidate lacks; scores agreed with manual ratings 83% of the time.',
      'Drag-and-drop application pipeline (Angular CDK) with job import from posting URLs.',
      'Cover-letter and interview-question generation, follow-up reminders and pipeline analytics, using NgRx, Signals and lazy-loaded modules.',
    ],
    stack: ['Angular', 'NgRx', 'Signals', 'Node.js', 'TypeScript', 'MongoDB', 'LLMs'],
  },
];

export type EarlierProject = {
  name: string;
  description: string;
  live?: string;
  code?: string;
};

export const earlierProjects: EarlierProject[] = [
  {
    name: 'Website Builder App',
    description: 'React.js website builder with live preview and real-time editing.',
    live: 'https://web-application-builder-nu.vercel.app/',
    code: 'https://github.com/vanshitadev10/Web-Application-Builder',
  },
  {
    name: 'Expense Tracker App',
    description: 'Full-stack expense tracker built with React, Firebase and Google Charts.',
    live: 'https://expense-tracker-app-delta-one.vercel.app/sign-in',
    code: 'https://github.com/vanshitadev10/Expense-Tracker-App',
  },
  {
    name: 'Notes Taking App',
    description: 'Notes app with a rich text editor, built with jQuery and vanilla JavaScript.',
    live: 'https://notes-taking-app-5pyt.vercel.app/',
    code: 'https://github.com/vanshitadev10/Notes_Taking_App',
  },
  {
    name: 'Cafe Online Order App',
    description: 'React cafe ordering app with add-to-cart and order calculations.',
    live: 'https://cafe-app-i12w-l8ac072xz-vanshitadev10.vercel.app/',
    code: 'https://github.com/vanshitadev10/Cafe-App',
  },
  {
    name: 'Face Recognition App',
    description: 'Built during the Microsoft Engage 2022 mentorship program.',
    code: 'https://github.com/vanshitadev10/Microsoft-Engage2022-Face-Recognition-App',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'C++', 'C', 'SQL', 'HTML/CSS'] },
  { group: 'Frontend', items: ['React.js', 'Next.js', 'Angular', 'Redux', 'NgRx', 'RxJS', 'React Native', 'WebRTC'] },
  {
    group: 'Backend & data',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Microservices', 'Kafka', 'BullMQ', 'WebSockets', 'Server-Sent Events', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    group: 'AI',
    items: ['OpenAI and Gemini APIs', 'RAG', 'LangChain / LangGraph', 'Vector search (MongoDB Atlas)', 'LLM function calling and agents'],
  },
  {
    group: 'Cloud & DevOps',
    items: ['AWS', 'GCP (Translation, Speech-to-Text, Document AI)', 'Docker', 'Kubernetes', 'Jenkins (CI/CD)', 'OpenTelemetry', 'Linux', 'Git'],
  },
  { group: 'Testing', items: ['Jest', 'React Testing Library', 'Playwright', 'GoogleTest'] },
  { group: 'Security', items: ['AES-256 and RSA encryption', 'OAuth 2.0'] },
  { group: 'Desktop & systems', items: ['Qt/QML', 'Win32 API', 'STL', 'CMake'] },
];

export const education = [
  {
    school: 'Dr. B R Ambedkar National Institute of Technology, Jalandhar',
    degree: 'B.Tech. in Electronics & Communication Engineering',
    period: '2020 – 2024',
    detail: 'CGPA 8.27 / 10',
  },
  {
    school: 'Narain Public School, Patiala',
    degree: 'Class 12, Non-Medical (PCM)',
    period: '2018 – 2020',
  },
  {
    school: 'Our Lady of Fatima Convent Secondary School, Patiala',
    degree: 'Class 10',
    period: 'Completed 2018',
  },
];

export const certifications = [
  'AWS Certified Cloud Practitioner',
  'Google Cloud: Automate Data Capture at Scale with Document AI',
  'Google Cloud: Implement Speech and Language Solutions with Pre-trained APIs',
];

export const achievements = [
  { title: 'Placement Representative', detail: 'NIT Jalandhar, 2023–24' },
  {
    title: 'Microsoft Engage 2022',
    detail: 'Mentee; built a face recognition app',
    href: 'https://github.com/vanshitadev10/Microsoft-Engage2022-Face-Recognition-App',
  },
];

export const certificatesFolder = 'https://drive.google.com/drive/folders/1KL_HZC0vAVTWmi5PrHXJNlkmAs1nUPwO?usp=sharing';
