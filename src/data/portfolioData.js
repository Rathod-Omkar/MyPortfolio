export const PROFILE = {
  name: "Omkar Rathod",
  brand: "OMKAR RATHOD",
  firstName: "Omkar",
  email: "rathodomkar007@gmail.com",
  github: "https://github.com/Rathod-Omkar",
  githubHandle: "github.com/Rathod-Omkar",
  linkedin: "https://www.linkedin.com/in/omkar-rathod-a31b9224a/",
  linkedinHandle: "linkedin.com/in/omkar-rathod",
  resumeUrl:
    "https://drive.google.com/file/d/18sbuatoNi4xlrgvf0-d4DrsSsVzUIbcm/view?usp=sharing",
  status: "Open to opportunities",
  headlineLine1: "Hey, I'm Omkar",
  headlineLine2: "I build reliable software",
  subtitle:
    "Full-stack developer focused on backend systems, clean interfaces, and scalable web applications.",
  about:
    "I'm Omkar Rathod, a full-stack developer focused on building dependable backend systems, clean REST APIs, and responsive React interfaces. I enjoy turning complex workflows like financial ledgers and task assignment rules into straightforward software.",
  avatarSrc: "/images/My Image.png",
};

export const TECH_STACK = [
  // Languages
  { name: "JavaScript", badge: "JS" },
  { name: "Java", badge: "J" },
  { name: "Python", badge: "PY" },
  // Frameworks & Runtime
  { name: "React", badge: "⚛" },
  { name: "Node.js", badge: "N" },
  { name: "Express", badge: "EX" },
  // Databases
  { name: "PostgreSQL", badge: "PG" },
  { name: "MySQL", badge: "SQL" },
  { name: "MongoDB", badge: "M" },
  // Tools & Deployment
  { name: "Git", badge: "G" },
  { name: "Vercel", badge: "▲" },
  { name: "Render", badge: "R" },
];

export const PROJECTS = [
  {
    id: "splitledger",
    title: "SPLITLEDGER",
    year: "2026",
    summary:
      "Split group expenses, track exact paise-based balances with an append-only ledger, and settle up with fewer payments.",
    highlights: [
      "Append-only ledger with reversing entries for edits & deletions",
      "Accountless group members identified by display name",
      "Idempotency keys for safe expense and settlement writes",
      "Simplified debt calculation with JWT HTTP-only cookie & Google auth",
    ],
    tags: ["React", "Node.js", "Express", "PostgreSQL"],
    liveUrl: "https://splitledger.omkar.click/login",
    repoUrl: "https://github.com/Rathod-Omkar/SplitLedger",
  },
  {
    id: "nestify",
    title: "NESTIFY",
    year: "2026",
    summary:
      "List and browse rental properties, with secure sign-in for hosts and guests.",
    highlights: [
      "Server-rendered property listings and detail views with EJS & ejs-mate",
      "Session-based authentication via Passport.js & passport-local-mongoose",
      "Image upload handling with Multer and Mongoose schema persistence",
      "RESTful routing with method-override and connect-flash feedback",
    ],
    tags: ["Node.js", "Express", "MongoDB", "EJS"],
    liveUrl: "https://nestify.omkar.click/signup",
    repoUrl: "https://github.com/Rathod-Omkar/Nestify",
  },
  {
    id: "entms",
    title: "ENTMS",
    year: "2026",
    summary:
      "Employee And Task Management System: Manage employee records, assign tasks with eligibility rules, and track status workflows from a live dashboard.",
    highlights: [
      "Task IDs (TSK-001) with max 3 active tasks & leave-period eligibility checks",
      "Backend-generated completion dates and validated status transitions",
      "Search, filters, sorting, and pagination persisted in URL query strings",
      "Employee snapshots preserved on tasks for historical accuracy",
    ],
    tags: ["React", "Express", "MongoDB", "Vite"],
    liveUrl: "https://entms.omkar.click/",
    repoUrl: "https://github.com/Rathod-Omkar/ENTMS",
  },
  {
    id: "mergecat",
    title: "MERGECAT",
    year: "2026",
    summary:
      "Vibecoded merge-cat game built just for fun — drop and combine matching cats in the browser.",
    highlights: [
      "Vibecoded side project built purely for fun",
      "Drop-and-merge cat physics with combo progression",
      "Playable live in the browser",
    ],
    tags: ["Vibecoded", "Three.js", "TypeScript", "Just for Fun"],
    liveUrl: "https://mergecat.omkar.click/",
    repoUrl: "https://github.com/Rathod-Omkar/MergeCat",
  },
];

export const FOCUS_ITEMS = [
  {
    title: "Full-Stack Systems",
    meta: "React, Node.js, Express",
  },
  {
    title: "Databases & Auth",
    meta: "PostgreSQL, MongoDB, JWT",
  },
  {
    title: "DSA & Problem Solving",
    meta: "Java & Algorithms",
  },
];
