export const profile = {
  name: "Hout Soksitchey",
  role: "Software Developer",
  tagline:
    "I build payment systems, automation, and web platforms — from bank APIs and QR payments to AI-powered apps and Telegram bots.",
  location: "Phnom Penh, Cambodia",
  email: "soksithcheyhoout@gmail.com",
  socials: {
    telegram: "https://t.me/kaixite",
  },
  about: [
    "I'm a software developer from Phnom Penh who builds practical products that solve real problems — payment APIs, school management systems, game top-up stores, and automation bots.",
    "I work across the whole stack: designing clean APIs, integrating QR payments and checkout flows, wiring up AI features, and shipping reliable tools that people actually use every day.",
  ],
  stats: [
    { label: "Projects Built", value: "5+" },
    { label: "Payment Systems", value: "3+" },
    { label: "Telegram Bots", value: "2+" },
  ],
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Frontend",
    items: ["PHP", "Laravel", "React.js"],
  },
  {
    category: "Backend",
    items: ["Python", "Node.js", "Java"],
  },
  {
    category: "Database",
    items: ["MySQL / SQL", "phpMyAdmin", "DBMS"],
  },
  {
    category: "Integrations",
    items: ["KHQR / Payments", "AI / OpenAI", "Docker", "Git"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link: string;
  external?: boolean; // open in a new browser tab instead of the preview frame
  accent: string;
  image: string;
  icon: string;
  category: string;
};

export const projects: Project[] = [
  {
    title: "ByMeBank",
    description:
      "A bank payment API service — generate KHQR codes, accept transfers, and verify payments in real time. Built to be sold as a plug-and-play API for other developers and businesses.",
    tags: ["Node.js", "REST API", "KHQR"],
    link: "https://bymebank.xyz/",
    accent: "from-emerald-500/20 to-teal-500/20",
    image: "/bymebankpicture.png",
    icon: "qr",
    category: "Payment API",
  },
  {
    title: "School Management System",
    description:
      "A web platform for schools to manage students, staff, and tuition — with integrated online payments and AI-assisted tools built into the dashboard.",
    tags: ["Next.js", "Payments", "AI"],
    link: "https://school-management-system-xjrx.onrender.com/",
    accent: "from-indigo-500/20 to-purple-500/20",
    image: "/school.png",
    icon: "school",
    category: "Web Platform",
  },
  {
    title: "Game Top-Up Store",
    description:
      "An online store for topping up in-game currency like diamonds — with instant delivery and secure QR payment checkout.",
    tags: ["Web", "E-commerce", "Payments"],
    link: "https://robux-shop-web.onrender.com/",
    external: true,
    accent: "from-sky-500/20 to-cyan-500/20",
    image: "/game.png",
    icon: "game",
    category: "E-Commerce",
  },
  {
    title: "Telegram Bot",
    description:
      "A Telegram bot that automates orders, payments, and customer notifications — turning a chat into a full self-serve storefront.",
    tags: ["Telegram API", "Node.js", "Automation"],
    link: "https://web.telegram.org/k/#@Apicheckingpayment_bot",
    external: true,
    accent: "from-fuchsia-500/20 to-pink-500/20",
    image: "/telegrambot.png",
    icon: "bot",
    category: "Automation",
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineering",
    company: "BELTEI International University",
    period: "Present · Year 3, Sem 1",
    description:
      "Studying software engineering while building production products — payment APIs, a school management system, a game top-up store, and Telegram bots.",
  },
  {
    role: "Started Programming",
    company: "Self-Taught",
    period: "2024",
    description:
      "Began my journey into software development — learning full-stack web, APIs, and automation by building real projects from day one.",
  },
];
