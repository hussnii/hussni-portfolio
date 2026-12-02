export const personalInfo = {
  monogram: "HM",
  displayName: "HUSSNIA MOHAMMED",
  fullName: "Hussnia Mohammed Yebrie",
  title: "Full-Stack Developer",
  subtitle: "FULL-STACK DEVELOPER | SOFTWARE ENGINEERING",
  eyebrow: "BEYOND THE ORDINARY.",
  location: "Bahir Dar, Ethiopia",
  education: {
    degree: "BSc in Software Engineering",
    institution: "Bahir Dar University",
    status: "Fourth-year Software Engineering student",
  },
  intro:
    "I'm Hussnia Mohammed, a Full-Stack Developer and fourth-year Software Engineering student at Bahir Dar University. I focus on building clean, structured web applications across frontend interfaces, backend APIs, and database layers.",
  // Single-line hero statement. `accent` is set in Instrument Serif italic.
  heroIntro: {
    lead: "I build clean, structured web applications across",
    accent: "frontend interfaces, backend APIs, and database layers.",
  },
  // Optional portrait photograph for the hero plate. Drop the file in
  // `client/public/` and point this at its path (e.g. "/portrait.jpg").
  // Left empty until a real photograph is available, so the plate renders a
  // clearly labelled placeholder instead of an invented image.
  portrait: "",
  approach:
    "I care about understanding systems from first principles rather than stitching black boxes together—moving deliberately from problem discovery and architecture planning to clean implementation, testing, and iteration.",
  interests: [
    "Full-stack web architecture",
    "Thoughtful, minimalist user interfaces",
    "Practical AI integration and intelligent application workflows",
  ],
  links: {
    github: "https://github.com/hussnii",
    linkedin: "https://www.linkedin.com/in/hussni-mohammed/",
    existingPortfolio: "https://portfolio-brpw.vercel.app/",
    email: "hussnimuhammed335@gmail.com",
    telegramHandle: "@hhuussniii",
    telegram: "https://t.me/hhuussniii",
  },
};

export const navigationItems = [
  { id: "home", number: "01", label: "Home", href: "/#home" },
  { id: "about", number: "02", label: "About", href: "/#about" },
  { id: "experience", number: "03", label: "Experience", href: "/#experience" },
  { id: "skills", number: "04", label: "Skills", href: "/#skills" },
  { id: "projects", number: "05", label: "Projects", href: "/#projects" },
  { id: "contact", number: "06", label: "Contact", href: "/#contact" },
];

export const journeyMilestones = [
  {
    phase: "Start",
    title: "Software Engineering Foundations",
    detail: "Enrolled in Software Engineering at Bahir Dar University.",
  },
  {
    phase: "Core",
    title: "Computer Science & Problem Solving",
    detail: "Built strong programming fundamentals in C++, Java, and structured problem solving.",
  },
  {
    phase: "Web",
    title: "Full-Stack Web Systems",
    detail:
      "Transitioned into building practical web applications using React.js, Node.js, Express.js, MongoDB, and MySQL.",
  },
  {
    phase: "Now",
    title: "Fourth Year · Full-Stack & AI Exploration",
    detail:
      "Continuing full-stack engineering work while exploring practical ways AI can power useful software.",
  },
];

export const processSteps = [
  { step: "01", title: "Discover", description: "Understand the problem and intended users." },
  { step: "02", title: "Plan", description: "Define requirements, user flows, and architecture." },
  { step: "03", title: "Design", description: "Create an intuitive, consistent interface." },
  { step: "04", title: "Build", description: "Develop components, APIs, and data layers cleanly." },
  { step: "05", title: "Test", description: "Verify functionality, usability, and error handling." },
  { step: "06", title: "Deploy", description: "Publish the application and continue refining it." },
];

// Experience entries.
// Only add details once they are verified. Empty arrays render an explicit
// "awaiting verification" placeholder instead of invented content, and
// `pendingFields` controls which metadata chips are marked as pending.
export const experienceData = [
  {
    id: "alyah",
    company: "Alyah",
    role: "Full-Stack Developer",
    period: "Dates pending confirmation",
    location: "Location and work mode pending confirmation",
    summary:
      "Full-Stack Developer at Alyah. The employer and role are confirmed; the timeline, responsibilities, achievements, and production stack are intentionally withheld until they can be verified rather than estimated.",
    responsibilities: [],
    achievements: [],
    stack: [],
    pendingFields: [
      "period",
      "location",
      "responsibilities",
      "achievements",
      "stack",
    ],
    isPlaceholderMeta: true,
  },
];

export const skillCategories = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend",
    items: ["React.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    id: "backend",
    number: "02",
    title: "Backend",
    items: ["Node.js", "Express.js"],
  },
  {
    id: "databases",
    number: "03",
    title: "Databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    id: "languages",
    number: "04",
    title: "Programming Languages",
    items: ["JavaScript", "C++", "Java"],
  },
  {
    id: "tools",
    number: "05",
    title: "Tools & Technologies",
    items: ["Git", "GitHub", "REST APIs", "Vite"],
  },
];

export const projectsData = [
  {
    id: "spareflow",
    number: "01",
    title: "SpareFlow",
    category: "Multi-Tenant Spare Parts Management SaaS",
    status: "Completed / Featured",
    statusTone: "accent",
    summary:
      "Multi-Tenant Spare Parts Management SaaS built to structure inventory tracking and business management workflows across tenants.",
    overview:
      "SpareFlow is a structured SaaS application focused on organizing spare parts inventory and business operations through a clean, dashboard-style interface.",
    problem:
      "Problem framing pending verification.",
    solution:
      "Designed a multi-tenant web architecture separating inventory records and business management flows with React.js, Node.js, Express.js, and MongoDB.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Multi-tenant spare parts inventory management",
      "Business and resource management workflows",
    ],
    screenshotNote: "Illustrative 3D composition — not an application screenshot.",
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "good-hands",
    number: "02",
    title: "Good Hands",
    category: "Charity Management System",
    status: "Featured",
    statusTone: "neutral",
    summary:
      "Charity Management System designed around community support, accessibility, and human-centered coordination.",
    overview:
      "Good Hands is a community and social-impact focused web project created to support structured charity management with a welcoming, clear user experience.",
    problem:
      "Problem framing pending verification.",
    solution:
      "Architecture and implementation notes pending verification.",
    stack: [],
    features: [
      "Community and social-impact coordination focus",
      "Additional verified features pending confirmation",
    ],
    screenshotNote: "Illustrative 3D composition — not an application screenshot.",
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "zikir-counter",
    number: "03",
    title: "Zikir Counter",
    category: "Digital Personal Utility",
    status: "Live",
    statusTone: "live",
    summary:
      "A calm, focused digital Zikir Counter web application providing distraction-free counting and instant reset controls.",
    overview:
      "Zikir Counter is a minimalist digital counter built for everyday personal utility with high visual clarity and responsive interaction.",
    problem:
      "Many mobile and web counters feel cluttered with ads or distracting chrome that breaks focus during remembrance.",
    solution:
      "Built a clean, distraction-free web utility deployed live on Vercel featuring a clear count display and immediate reset action.",
    stack: ["JavaScript", "React.js"],
    features: [
      "Digital counter interaction",
      "Clear, legible count display",
      "One-tap reset action",
    ],
    screenshotNote:
      "Illustrative 3D composition — not a screenshot of the live app at prayer-time-zikir-counter.vercel.app.",
    githubUrl: "",
    liveUrl: "https://prayer-time-zikir-counter.vercel.app/",
  },
  {
    id: "foundbridge",
    number: "04",
    title: "FoundBridge",
    category: "University Discovery Platform",
    status: "In Development",
    statusTone: "wip",
    summary:
      "University Discovery Platform currently in active development to help students discover campus resources and reunite lost items across university networks.",
    overview:
      "FoundBridge is an ongoing platform project built with React, Vite, Tailwind CSS, and React Router, focusing on clear campus discovery flows and landing experiences.",
    problem:
      "Useful campus information and lost-and-found reports are often scattered across informal group chats and physical notice boards.",
    solution:
      "Currently developing a unified web platform structured around university selection, clean discovery flows, and guided item reporting. (No AI matching features are claimed as implemented while in development.)",
    stack: ["React.js", "Vite", "Tailwind CSS", "React Router"],
    features: [
      "University discovery landing experience",
      "Structured campus network & reporting navigation (in development)",
    ],
    screenshotNote:
      "Conceptual visualization — project in active development; verified screenshots pending. AI-assisted matching is planned, not implemented.",
    githubUrl: "",
    liveUrl: "",
  },
];
