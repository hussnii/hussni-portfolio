import {
  personalInfo,
  projectsData,
  skillCategories,
  experienceData,
  journeyMilestones,
  processSteps,
} from "../../data/portfolioData.js";
import { CONTACT_NOTE, WELCOME_MESSAGE } from "./knowledge.js";

/**
 * Phase 8 — guided (demo) answers.
 *
 * This is NOT an AI model. It is a small, deterministic retrieval layer over the
 * same verified portfolio data the site renders, used when no AI endpoint is
 * configured or when the endpoint cannot be reached. The interface labels this
 * state "Guided demo" so nobody mistakes it for a live model.
 */

const normalize = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const projectById = (id) => projectsData.find((project) => project.id === id);

const caseStudyLink = (id) => {
  const project = projectById(id);
  return project ? { label: `${project.title} case study`, to: `/projects/${project.id}` } : null;
};

const PROJECT_LINKS = (ids) => ids.map(caseStudyLink).filter(Boolean);

const skillsByGroup = skillCategories
  .map((category) => `${category.title.toLowerCase()} — ${category.items.join(", ")}`)
  .join("; ");

const projectList = projectsData
  .map((project) => `- ${project.title}: ${project.category} · ${project.status}`)
  .join("\n");

const TOPICS = [
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "yo", "salam", "greetings"],
    answer: () => ({
      text: "Hello — welcome. I'm Hussnia's assistant. Ask me about her projects, her stack, her experience at Alyah, or how to reach her, and I'll point you to the right part of the portfolio.",
      links: [
        { label: "Projects", to: "/#projects" },
        { label: "Contact", to: "/#contact" },
      ],
    }),
  },
  {
    id: "meta",
    keywords: [
      "are you real",
      "real ai",
      "chatgpt",
      "gpt",
      "what model",
      "which model",
      "how do you work",
      "demo mode",
      "are you ai",
      "are you an ai",
      "do you use ai",
      "use ai",
      "artificial intelligence",
    ],
    answer: () => ({
      text: "I'm the assistant built into this portfolio. When a server-side AI endpoint is configured I answer with a live model; otherwise I answer from a fixed guide generated from Hussnia's verified portfolio data, which is what the 'Guided demo' label means. Either way I only use what the site actually documents, and I'll say so when something isn't published.",
      links: [{ label: "About Hussnia", to: "/#about" }],
    }),
  },
  {
    id: "identity",
    keywords: [
      "who",
      "hussnia",
      "background",
      "introduce",
      "yourself",
      "bio",
      "profile",
      "where is she",
      "based",
      "location",
      "summary",
    ],
    answer: () => ({
      text: `${personalInfo.fullName} is a ${personalInfo.title} and ${personalInfo.education.status.toLowerCase()} at ${personalInfo.education.institution}, based in ${personalInfo.location}. She works across frontend interfaces, backend APIs, and database layers, and she's drawn to minimalist interfaces and practical AI integration. Her stated approach is to understand systems from first principles rather than stitching black boxes together.`,
      links: [
        { label: "About section", to: "/#about" },
        { label: "Her journey", to: "/#experience" },
      ],
    }),
  },
  {
    id: "projects",
    keywords: [
      "projects",
      "project",
      "her projects",
      "case studies",
      "case study",
      "built",
      "work samples",
      "portfolio work",
    ],
    answer: () => ({
      text: `She documents four projects:\n${projectList}\nEach one has a case study page with context, problem, approach, and the scope that is actually confirmed.`,
      links: [{ label: "All projects", to: "/#projects" }, ...PROJECT_LINKS(["spareflow", "foundbridge"])],
    }),
  },
  {
    id: "spareflow",
    keywords: ["spareflow", "spare parts", "saas", "inventory", "multi tenant", "multitenant"],
    answer: () => ({
      text: "SpareFlow is her featured project: a multi-tenant spare parts management SaaS. The confirmed stack is React.js on the client, Node.js and Express.js for the API layer, and MongoDB for data. It's built around structuring inventory tracking and business/resource management workflows per tenant, and it's marked completed and featured. No public repository or live link is published on the portfolio yet.",
      links: [caseStudyLink("spareflow")].filter(Boolean),
    }),
  },
  {
    id: "good-hands",
    keywords: ["good hands", "goodhands", "charity", "ngo", "donation", "social impact"],
    answer: () => ({
      text: "Good Hands is a Charity Management System built around community support, accessibility, and human-centred coordination. What's confirmed on the site is the project's purpose and that community and social-impact coordination is its focus; the detailed stack, feature list, and links are still marked as pending verification, so I won't guess at them.",
      links: [caseStudyLink("good-hands")].filter(Boolean),
    }),
  },
  {
    id: "zikir",
    keywords: ["zikir", "dhikr", "counter", "prayer", "tasbih"],
    answer: () => ({
      text: `Zikir Counter is a minimalist digital counter for everyday use: a clear, legible count display, a one-tap reset, and no distracting chrome. It's built with JavaScript and React.js and is live at ${projectById("zikir-counter")?.liveUrl}. It's the one project with a public live URL on the portfolio.`,
      links: [
        caseStudyLink("zikir-counter"),
        { label: "Open live site", href: projectById("zikir-counter")?.liveUrl },
      ].filter(Boolean),
    }),
  },
  {
    id: "foundbridge",
    keywords: ["foundbridge", "university discovery", "campus", "lost and found", "ai matching", "matching"],
    answer: () => ({
      text: "FoundBridge is a university discovery platform currently in development, built with React, Vite, Tailwind CSS, and React Router. It focuses on university selection, campus discovery flows, and guided item reporting. One important clarification: AI-assisted matching is planned, not implemented — the portfolio deliberately doesn't claim it as a shipped feature.",
      links: [caseStudyLink("foundbridge")].filter(Boolean),
    }),
  },
  {
    id: "skills",
    keywords: [
      "technologies",
      "technology",
      "skills",
      "stack",
      "tech",
      "tools",
      "languages",
      "frameworks",
      "database",
      "databases",
      "what does she use",
    ],
    answer: () => ({
      text: `The portfolio lists these skill groups: ${skillsByGroup}. That's the complete published set — no other frameworks, certifications, or tools are claimed.`,
      links: [{ label: "Skills section", to: "/#skills" }],
    }),
  },
  {
    id: "experience",
    keywords: ["experience", "alyah", "job", "jobs", "employer", "employment", "internship", "worked", "company"],
    answer: () => ({
      text: `She works as a ${experienceData[0]?.role ?? "Full-Stack Developer"} at ${experienceData[0]?.company ?? "Alyah"}. The employer and role are confirmed; the dates, location, responsibilities, achievements, and production stack are deliberately unpublished until she can verify them, so the portfolio marks those fields as pending rather than estimating.`,
      links: [{ label: "Experience section", to: "/#experience" }],
    }),
  },
  {
    id: "education",
    keywords: ["education", "study", "studying", "university", "degree", "student", "bahir dar", "school"],
    answer: () => ({
      text: `She's completing a ${personalInfo.education.degree} at ${personalInfo.education.institution} and is currently in her ${personalInfo.education.status.toLowerCase().replace(" student", "")} year. Alongside that she builds full-stack projects, which is where most of the practical work in this portfolio comes from.`,
      links: [{ label: "Her journey", to: "/#experience" }],
    }),
  },
  {
    id: "contact",
    keywords: ["contact", "email", "e mail", "reach", "telegram", "linkedin", "github", "connect", "get in touch", "message her"],
    answer: () => ({
      text: `The contact section has a form that opens a prefilled email, plus her GitHub (@hussnii) and LinkedIn (hussni-mohammed) profiles. The email address and Telegram handle shown on the site (${personalInfo.links.email} and ${personalInfo.links.telegramHandle}) are still awaiting her final confirmation, so treat those two as provisional rather than verified.`,
      links: [{ label: "Contact section", to: "/#contact" }],
    }),
  },
  {
    id: "why-hire",
    keywords: [
      "why should",
      "why hire",
      "hire her",
      "work with her",
      "good fit",
      "recruit",
      "strengths",
      "why hussnia",
      "value",
    ],
    answer: () => ({
      text: "Three things stand out in the work documented here. First, range with structure: she builds the interface, the API, and the data layer, and SpareFlow shows that end to end. Second, she works from first principles — discovery, architecture, implementation, testing, iteration — rather than assembling black boxes. Third, the portfolio is honest: unverified details are marked as pending instead of invented, which is a good signal for how she'd handle a real codebase.",
      links: [
        { label: "Projects", to: "/#projects" },
        { label: "Contact her", to: "/#contact" },
      ],
    }),
  },
  {
    id: "journey",
    keywords: [
      "journey",
      "started",
      "how did she start",
      "milestones",
      "learning path",
      "process",
      "workflow",
      "approach",
      "how does she work",
    ],
    answer: () => ({
      text: `Her published journey runs through four milestones:\n${journeyMilestones
        .map((milestone) => `- ${milestone.phase}: ${milestone.title}`)
        .join("\n")}\nHer working process is ${processSteps.map((step) => step.title.toLowerCase()).join(" → ")}.`,
      links: [
        { label: "Journey", to: "/#experience" },
        { label: "About", to: "/#about" },
      ],
    }),
  },
  {
    id: "site",
    keywords: [
      "this site",
      "this website",
      "built with",
      "how was this",
      "the design",
      "theme",
      "cursor",
      "animation",
      "portfolio built",
    ],
    answer: () => ({
      text: "This portfolio is a React 19 app built with Vite and Tailwind CSS v4, with Framer Motion for the editorial reveals, a canvas starfield, a custom orbital cursor, a scroll-linked spaceship navigator, and a light/dark theme system driven by CSS variables. It deliberately avoids a generic template look.",
      links: [{ label: "Back to the top", to: "/#home" }],
    }),
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "appreciate", "great", "nice work", "cool"],
    answer: () => ({
      text: "Glad it was useful. If you're evaluating her work, the SpareFlow case study is the quickest way to see the full stack in one place — and the contact section is the right route for anything specific.",
      links: [
        { label: "SpareFlow case study", to: "/projects/spareflow" },
        { label: "Contact", to: "/#contact" },
      ],
    }),
  },
];

const FALLBACK = {
  text: "I can only answer from Hussnia's verified portfolio content, and that question falls outside what's published. I can cover who she is, her four projects (SpareFlow, Good Hands, Zikir Counter, FoundBridge), her skills, her experience at Alyah, her development journey, or how to reach her.",
  links: [
    { label: "Projects", to: "/#projects" },
    { label: "Contact", to: "/#contact" },
  ],
};

function scoreTopic(topic, question, words) {
  return topic.keywords.reduce((total, keyword) => {
    if (keyword.includes(" ")) return total + (question.includes(keyword) ? 4 : 0);
    return total + (words.has(keyword) ? 2 : 0);
  }, 0);
}

function bestTopic(question) {
  const normalized = normalize(question);
  if (!normalized) return null;
  const words = new Set(normalized.split(" "));

  let best = null;
  let bestScore = 0;

  for (const topic of TOPICS) {
    const score = scoreTopic(topic, normalized, words);
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }

  return bestScore > 0 ? best : null;
}

/** Deterministic, grounded answer used in guided mode. */
export function answerLocally(question) {
  const topic = bestTopic(question);
  if (!topic) return { ...FALLBACK, mode: "demo" };
  const answer = topic.answer();
  return { text: answer.text, links: answer.links ?? [], mode: "demo" };
}

/** Contextual links for a live-model reply, so answers stay actionable. */
export function linksForQuestion(question) {
  const topic = bestTopic(question);
  return topic ? topic.answer().links ?? [] : [];
}

export { WELCOME_MESSAGE, CONTACT_NOTE };
