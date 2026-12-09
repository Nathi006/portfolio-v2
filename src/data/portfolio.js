import profile from "../assets/profile2.jpg";
import toodleSignIn from "../assets/previews/toodle.webp";
import toodleDashboard from "../assets/previews/toodle-dashboard.webp";
import toodleCourses from "../assets/previews/toodle-courses.webp";
import unisquareHome from "../assets/previews/unisquare.webp";
import unisquareMarketplace from "../assets/previews/unisquare-marketplace.webp";
import unisquareMessages from "../assets/previews/unisquare-messages.webp";

export const personal = {
  name: "Nkosinathi Khumalo",
  role: "Software Engineering & Full-Stack Development",
  headline:
    "Final-year Computer Science student at Wits, building practical, user-focused full-stack applications.",
  bio: [
    "I'm a final-year Computer Science student at the University of the Witwatersrand with a passion for software engineering and full-stack development.",
    "I enjoy building practical, user-focused applications and working in collaborative, agile teams, from designing a REST API and its data model to shipping the React front end that sits on top of it.",
  ],
  status: "Open to graduate & junior developer roles",
  location: "Johannesburg, South Africa",
  email: "khumalogiven08@gmail.com",
  github: "https://github.com/Nathi006",
  linkedin: "https://www.linkedin.com/in/nkosinathi-khumalo06",
  resumeUrl: "/Nkosinathi_Khumalo_CV.pdf",
  avatar: profile,
};

export const education = {
  degree: "BSc Computer Science and Computational Applications",
  school: "University of the Witwatersrand",
  period: "Feb 2024 – Dec 2026",
  coursework: [
    "Software Design",
    "Mobile Computing",
    "Advanced Analysis of Algorithms",
    "Parallel Computing",
    "Machine Learning",
    "Computer Graphics & Visualisation",
    "Data Structures and Algorithms",
  ],
};

export const projects = [
  {
    id: "toodle",
    title: "Toodle",
    subtitle: "Tutor Management System",
    context: "5-person Scrum team",
    summary:
      "A full-stack platform that replaces a Wits school's manual tutoring admin: form applications with hand-checked marks, spreadsheet attendance, emailed excusals and manual timesheet sign-off.",
    details: [
      {
        label: "Back end",
        text: "Express.js 5 REST API on PostgreSQL 16 (Neon) via Prisma ORM, Zod request validation, Auth0 role-based access control for organiser, tutor and student roles, and transactional email via Resend.",
      },
      {
        label: "Front end & delivery",
        text: "React 19, Vite and Tailwind CSS v4. Client deployed on Vercel, API on Render and docs on Cloudflare Pages.",
      },
    ],
    stack: ["React", "Express.js", "PostgreSQL", "Prisma", "Auth0", "Zod", "Tailwind CSS"],
    github: "https://github.com/inf-loopers/Toodle",
    live: "https://toodle-neon.vercel.app/",
    // Screens shown in the project's browser-frame gallery, in order.
    previews: [
      { src: toodleSignIn, label: "Landing page" },
      { src: toodleDashboard, label: "Tutor dashboard" },
      { src: toodleCourses, label: "Courses" },
    ],
  },
  {
    id: "unisquare",
    title: "UniSquare",
    subtitle: "Campus Marketplace",
    context: "Agile team project",
    summary:
      "A peer-to-peer platform for university students to buy, sell and trade items, with student sign-in, listings (images, category, condition, price, sale or trade), in-app messaging and ratings.",
    details: [
      {
        label: "Back end",
        text: "Node.js and Express.js 5 REST API backed by Supabase, with Jest and Supertest API tests and GitHub Actions CI running ESLint, tests and Codecov coverage on every merge.",
      },
      {
        label: "Front end & delivery",
        text: "React 19, Vite, Tailwind CSS v4 and React Router, tested with Jest and React Testing Library. Deployed on Azure Static Web Apps.",
      },
    ],
    stack: ["React", "Express.js", "Supabase", "Jest", "GitHub Actions", "Azure"],
    github: "https://github.com/Dev-astators/campus-marketplace",
    live: "https://nice-water-0d3098403.1.azurestaticapps.net/",
    previews: [
      { src: unisquareHome, label: "Landing page" },
      { src: unisquareMarketplace, label: "Marketplace" },
      { src: unisquareMessages, label: "Messages" },
    ],
  },
];

export const otherProjects = [
  {
    title: "ShopMate",
    description:
      "An Android app that connects elderly and disabled people with volunteers who do their shopping for them.",
    tags: ["Java", "Android Studio", "Figma"],
    github: "https://github.com/Nathi006/Shop-Mate",
    year: "2025",
  },
  {
    title: "CareConnect",
    description:
      "Adapt IT hackathon project: a donation-matching platform that connects donors with people in need. I designed and built the front-end layout with the team.",
    tags: ["Java", "Android Studio", "Figma"],
    github: "https://github.com/Nathi006/CareConnect",
    year: "2025",
  },
];

export const experience = [
  {
    role: "Academic Tutor",
    org: "University of the Witwatersrand",
    location: "Johannesburg",
    period: "Feb 2026 – Nov 2026",
    points: [
      "Taught first-year students in Introduction to Data Structures and Algorithms (COMS1017A/COMS1021A).",
      "Helped students debug their code and reason step by step through algorithmic problems.",
    ],
  },
];

export const leadership = [
  {
    role: "Secretary",
    org: "Wits Coding & Digital Innovation Society",
    period: "Nov 2026 – Present",
    points: [
      "Keep executive minutes, manage society correspondence and coordinate logistics for coding events.",
    ],
  },
  {
    role: "Secretary",
    org: "Computer Science & Applied Mathematics Student Council, Wits",
    period: "Nov 2025 – Nov 2026",
    points: [
      "Kept council minutes and records and handled communication between students and the school.",
    ],
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "C++", "Python", "C", "SQL"] },
  { group: "Front end", items: ["React", "Vite", "Next.js", "Tailwind CSS", "HTML", "CSS"] },
  {
    group: "Back end & data",
    items: ["Node.js", "Express.js", "REST APIs", "Flask", "PostgreSQL", "Supabase", "Prisma ORM", "SQLite"],
  },
  {
    group: "Cloud & tools",
    items: ["Git", "GitHub Actions", "Docker", "Azure", "Vercel", "Render", "Auth0", "Jest"],
  },
  {
    group: "Practices",
    items: [
      "Agile / Scrum",
      "Git Flow",
      "Code Review",
      "Role-Based Access Control",
      "Parallel Programming (MPI, OpenMP)",
    ],
  },
];
