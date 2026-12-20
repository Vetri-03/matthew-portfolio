/* Every piece of text on the site lives here. Edit this file to change the content. */

export const profile = {
  name: "Matthew Edward",
  first: "Matthew",
  last: "Edward",
  email: "matthewedward07367@gmail.com",
  phone: "+91 81488 26467",
  phoneRaw: "918148826467",
  linkedin: "https://www.linkedin.com/in/matthew-edward-573ba4244",
  linkedinLabel: "in/matthew-edward-573ba4244",
  photo: "assets/matthew.jpg",
  portrait: "assets/matthew-portrait.jpg",
  base: "Chennai, Tamil Nadu",
  coords: "13.0827° N · 80.2707° E",
  role: "Tech Support & Software Developer",
  pitch:
    "I build real-time, production-grade web apps with React.js and Python, and keep live projects running smoothly as a tech support & software developer at Xenovex Technologies.",
};

export const whatsappLink = (text = "Hi Matthew, I saw your portfolio and would like to connect.") =>
  `https://wa.me/${profile.phoneRaw}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject = "Hello from your portfolio", body = "") =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const sections = [
  { id: "home", n: "01", label: "Home", hint: "Start point" },
  { id: "about", n: "02", label: "About", hint: "Current location" },
  { id: "experience", n: "03", label: "Experience", hint: "The route" },
  { id: "projects", n: "04", label: "Projects", hint: "Landmarks" },
  { id: "skills", n: "05", label: "Skills", hint: "Satellites" },
  { id: "education", n: "06", label: "Education", hint: "Checkpoints" },
  { id: "contact", n: "07", label: "Contact", hint: "Destination" },
] as const;
export type SectionId = (typeof sections)[number]["id"];

/** Rotating titles under the name in the hero. */
export const roles = ["Tech Support", "Software Developer"];

export const stats = [
  { value: 1.5, decimals: 1, suffix: "+", label: "Years of hands-on experience" },
  { value: 7, decimals: 0, suffix: "", label: "Projects built" },
  { value: 6, decimals: 0, suffix: "", label: "Certifications earned" },
  { value: 2, decimals: 0, suffix: "", label: "Live projects supported: AED & RCS" },
];

/* ---------- 02 · About ---------- */
export const about = [
  "I'm a software developer with 1.5+ years of hands-on experience designing and building scalable, production-grade web applications with React.js and Python. My path started in hardware: a diploma, then a BE in Electronics and Communication Engineering. From there I moved up the stack to interfaces people enjoy using.",
  "Today I'm a tech support & software developer at Xenovex Technologies. I build and maintain the AED project's real-time vehicle tracking platform, and support the AED and RCS projects day to day: fixing bugs, debugging issues and helping the people who rely on them.",
  "Before that I built RAG-powered enterprise agents, an AI résumé and ATS optimizer and a text-to-extension developer platform at Zaalima Development, after internships in frontend and full-stack development.",
];

export const services = [
  {
    icon: "code",
    title: "Frontend & UI/UX",
    text: "Responsive, high-performance React interfaces that turn complex requirements into screens that feel simple.",
  },
  {
    icon: "stack",
    title: "Full-stack web apps",
    text: "React on the front, Python or Node.js behind it, MySQL underneath. Built to scale and to keep running.",
  },
  {
    icon: "spark",
    title: "GenAI & RAG agents",
    text: "Enterprise agents that answer from internal documents, AI chatbots and résumé tools that beat the ATS.",
  },
  {
    icon: "headset",
    title: "Tech support & debugging",
    text: "Hands-on technical support, bug fixing and debugging that keeps live projects like AED and RCS running.",
  },
] as const;
export type IconName = (typeof services)[number]["icon"] | "pin" | "mail" | "whatsapp" | "linkedin" | "phone" | "arrow" | "copy" | "close" | "menu" | "search" | "cap" | "badge" | "bug" | "external" | "send";

/* ---------- 03 · Experience ---------- */
export type RoleBlock = { title: string; project: string; icon: IconName; points: string[] };

/** The current position at Xenovex: software development plus tech support across two live projects. */
export const current = {
  company: "Xenovex Technologies",
  period: "Jul 2026 – Present",
  headline: "Tech Support & Software Developer",
  blocks: [
    {
      title: "Software Developer",
      project: "AED Project",
      icon: "code",
      points: [
        "Developed and maintained a real-time vehicle tracking web application for monitoring and tracking field vehicles and devices.",
        "Implemented UI improvements, bug fixes, debugging and performance optimizations to improve application stability and usability.",
        "Worked on an AI call agent that handles support calls and follows up with AED officers on open tickets.",
      ],
    },
    {
      title: "Tech Support",
      project: "AED (Agricultural Engineering Dept.) & RCS Projects",
      icon: "headset",
      points: [
        "Provide day-to-day technical support to the users and teams of the AED and RCS projects.",
        "Handle bug fixing and debugging to keep both systems stable, and coordinate GPS tracking for field devices.",
      ],
    },
  ] satisfies RoleBlock[],
};

export const route: { role: string; company: string; period: string; points: string[]; tags: string[]; intern?: boolean }[] = [
  {
    role: "Full Stack Web Developer",
    company: "Zaalima Development",
    period: "Dec 2025 – May 2026",
    points: [
      "Developed an Enterprise SOP Agent using RAG architecture to generate automated responses based on internal company documents.",
      "Built an AI Resume Architect & ATS Optimization system.",
      "Developed a Text-to-Extension Developer Platform using modern web technologies.",
    ],
    tags: ["RAG", "GenAI", "MERN", "React.js"],
  },
  {
    role: "Full Stack Development Intern",
    company: "IntellectsEra Technologies",
    intern: true,
    period: "Sep 2025 – Dec 2025",
    points: [
      "Contributed to product design for the “Smart Hours” platform.",
      "Designed frontend interfaces focusing on usability and responsive design.",
    ],
    tags: ["Frontend", "UI/UX", "Product design"],
  },
  {
    role: "Frontend Developer Intern",
    company: "Anudip Foundation",
    intern: true,
    period: "Jun 2025 – Sep 2025",
    points: [
      "Developed a full-featured frontend using React.js integrated with a Python-based API.",
      "Built responsive UI components and optimized performance.",
    ],
    tags: ["React.js", "Python API", "Responsive UI"],
  },
  {
    role: "Full Stack Web Developer Intern",
    company: "Quantanics Techserv",
    intern: true,
    period: "Apr 2025 – May 2025",
    points: [
      "Developed scalable web applications using React.js for the frontend and Python for the backend.",
      "Collaborated with backend and design teams to deliver functional web applications.",
    ],
    tags: ["React.js", "Python", "Teamwork"],
  },
];

/* ---------- 04 · Projects ---------- */
export type Visual = "call" | "tracking" | "rag" | "ats" | "extension" | "pcb" | "hours";
export type Project = {
  id: string;
  visual: Visual;
  title: string;
  where: string;
  /** When Matthew worked on it. Shown on the card. */
  period: string;
  summary: string;
  points: string[];
  tags: string[];
  live?: boolean;
};

/** Newest first. Keep new entries in date order. */
export const projects: Project[] = [
  {
    id: "call-agent",
    visual: "call",
    title: "AI Support Call Agent",
    where: "Xenovex Technologies · AED Project",
    period: "Nov 2026 – Present",
    summary: "A voice AI agent that handles support calls and phones AED officers to ask about the tickets that have been raised.",
    points: [
      "Handles support calls in Tamil and English, asking follow-up questions and recording the answers against the ticket.",
      "Calls AED officers about tickets raised for vehicles with no GPS signal in the last 24 hours, to find the reason and whether a technician is needed.",
      "Turns each conversation into structured ticket details the support team can act on.",
    ],
    tags: ["Voice AI", "Python", "FastAPI", "React.js", "Tamil & English"],
  },
  {
    id: "aed",
    visual: "tracking",
    title: "AED Real-Time Vehicle Tracking",
    where: "Xenovex Technologies · AED Project",
    period: "Jul 2026 – Present",
    live: true,
    summary: "A live web app that monitors and tracks field vehicles and devices for the Agricultural Engineering Department.",
    points: [
      "Developed and maintained the real-time vehicle tracking web application.",
      "Shipped UI improvements, bug fixes, debugging and performance optimizations for stability and usability.",
      "Also provide tech support for the project, keeping it running for its users.",
    ],
    tags: ["React.js", "Real-time", "Vehicle tracking", "Performance"],
  },
  {
    id: "rag",
    visual: "rag",
    title: "Enterprise RAG Agent",
    where: "Zaalima Development",
    period: "Dec 2025 – May 2026",
    summary: "An enterprise SOP agent that reads internal company documents and generates automated answers with RAG.",
    points: [
      "Built with the MERN stack on a retrieval-augmented generation (RAG) architecture.",
      "Generates automated responses grounded in internal company documents and SOPs.",
    ],
    tags: ["MongoDB", "Express", "React.js", "Node.js", "RAG", "GenAI"],
  },
  {
    id: "ats",
    visual: "ats",
    title: "AI Resume Architect & ATS Optimizer",
    where: "Zaalima Development",
    period: "Dec 2025 – May 2026",
    summary: "An AI system that helps build résumés and optimise them to get through applicant tracking systems.",
    points: ["Built the AI Resume Architect and its ATS optimization system.", "Uses generative AI to shape résumé content for ATS screening."],
    tags: ["Generative AI", "React.js", "ATS", "UI/UX"],
  },
  {
    id: "extension",
    visual: "extension",
    title: "Text-to-Extension Developer Platform",
    where: "Zaalima Development",
    period: "Dec 2025 – May 2026",
    summary: "A developer platform that turns a plain-language prompt into a working browser extension.",
    points: ["Developed the platform using modern web technologies.", "Designed the prompt-to-build flow for developers."],
    tags: ["GenAI", "JavaScript", "Developer tools"],
  },
  {
    id: "hours",
    visual: "hours",
    title: "Smart Hours Platform",
    where: "IntellectsEra Technologies · Internship",
    period: "Sep 2025 – Dec 2025",
    summary: "Product design and responsive frontend work for the Smart Hours platform.",
    points: ["Contributed to the platform's product design.", "Designed frontend interfaces focused on usability and responsive design."],
    tags: ["Product design", "UI/UX", "Responsive"],
  },
  {
    id: "pcb",
    visual: "pcb",
    title: "Fault Identification in PCB",
    where: "Academic project · K.L.N. College of Engineering",
    period: "2025",
    summary: "Computer vision that spots faults on printed circuit boards using a Transformer YOLOv5 with CSPDarknet.",
    points: ["Built a fault-identification model with Transformer YOLOv5 and CSPDarknet modeling.", "Brings the ECE hardware background together with deep learning."],
    tags: ["Python", "YOLOv5", "Transformers", "Computer vision"],
  },
];

/* ---------- 05 · Skills ---------- */
export const skillGroups = [
  { id: "dev", title: "Programming & Development", items: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Python", "MySQL", "C++", "Basic Embedded"] },
  { id: "ai", title: "AI & Tools", items: ["Generative AI", "RAG Architecture", "AI Chatbot Development"] },
  { id: "field", title: "Support & Debugging", items: ["Technical Support", "Bug Fixing & Debugging", "GPS Coordination"] },
  { id: "design", title: "Design & Productivity", items: ["UI/UX Design", "Microsoft Excel", "Canva"] },
  { id: "soft", title: "Soft Skills", items: ["Logical Thinking", "Team Collaboration", "Leadership", "Time Management"] },
] as const;
export type SkillGroupId = (typeof skillGroups)[number]["id"];

/** The orbit diagram: three rings of satellites around Matthew. */
export const orbits: { r: number; speed: number; items: { label: string; group: SkillGroupId }[] }[] = [
  {
    r: 0.36,
    speed: 46,
    items: [
      { label: "React.js", group: "dev" },
      { label: "JavaScript", group: "dev" },
      { label: "HTML", group: "dev" },
      { label: "CSS", group: "dev" },
    ],
  },
  {
    r: 0.66,
    speed: 70,
    items: [
      { label: "Python", group: "dev" },
      { label: "Node.js", group: "dev" },
      { label: "MySQL", group: "dev" },
      { label: "UI/UX", group: "design" },
      { label: "C++", group: "dev" },
    ],
  },
  {
    r: 0.95,
    speed: 100,
    items: [
      { label: "GenAI", group: "ai" },
      { label: "RAG", group: "ai" },
      { label: "Canva", group: "design" },
      { label: "Tech Support", group: "field" },
      { label: "Chatbots", group: "ai" },
      { label: "Debugging", group: "field" },
    ],
  },
];

export const marquee = ["React.js", "Python", "Node.js", "Generative AI", "RAG", "Tech Support", "UI/UX", "MySQL", "JavaScript", "Debugging", "HTML & CSS", "C++"];

/* ---------- 06 · Education ---------- */
export const education = [
  { degree: "BE in Electronics and Communication Engineering", school: "K.L.N. College of Engineering", period: "2022 – 2025" },
  { degree: "Diploma", school: "Govt Polytechnic College", period: "2019 – 2022" },
];

export const certifications = [
  { title: "Advanced Frontend Development", tag: "Frontend" },
  { title: "Certificate in C In-Depth", tag: "Programming" },
  { title: "Google AI Essentials", tag: "AI" },
  { title: "MySQL for Beginners Advanced", tag: "Database" },
  { title: "Python", tag: "Programming" },
  { title: "Drone Assembling", tag: "Hardware" },
];
