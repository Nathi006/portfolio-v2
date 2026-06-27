// ============================================================
//  PORTFOLIO DATA — edit everything in this file to make it yours
// ============================================================

export const personal = {
  name: "Nkosinathi Khumalo",
  role: "Aspiring Software Developer",
  tagline: "I build things for the web.",
  bio: "Computer Science student at the University of the Witwatersrand. I love systems programming, web development, and turning ideas into real products.",
  location: "Johannesburg, ZA",
  email: "hello@yourname.dev",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername",
  resumeUrl: "#", // link to your CV PDF
  avatar: null,   // put a URL or import an image here
};

export const skills = [
  // Tech stack — add / remove freely
  { name: "React", color: "#3B82F6" },
  { name: "TypeScript", color: "#FFE500" },
  { name: "Node.js", color: "#00D26A" },
  { name: "Python", color: "#FF6B35" },
  { name: "C / C++", color: "#FF3EA5" },
  { name: "MPI / OpenMP", color: "#FFE500" },
  { name: "PostgreSQL", color: "#3B82F6" },
  { name: "Docker", color: "#00D26A" },
  { name: "Git", color: "#FF6B35" },
  { name: "Linux", color: "#FF3EA5" },
];

export const projects = [
  {
    id: 1,
    title: "Project One",
    description:
      "A short, punchy description of what this project does and why it exists. Focus on the problem it solves.",
    tags: ["React", "Node.js", "PostgreSQL"],
    color: "#FFE500",    // card accent colour
    github: "https://github.com/yourusername/project-one",
    live: "https://project-one.vercel.app",
    year: "2025",
  },
  {
    id: 2,
    title: "Project Two",
    description:
      "Another compelling project. Keep it factual — what it is, what tech you used, and what you learned.",
    tags: ["Python", "MPI", "C++"],
    color: "#FF3EA5",
    github: "https://github.com/yourusername/project-two",
    live: null,
    year: "2025",
  },
  {
    id: 3,
    title: "Project Three",
    description:
      "Third project. Replace all of these with your real work. The cards resize to fit your content.",
    tags: ["Docker", "TypeScript"],
    color: "#00D26A",
    github: "https://github.com/yourusername/project-three",
    live: "https://project-three.netlify.app",
    year: "2024",
  },
  {
    id: 4,
    title: "Project Four",
    description:
      "Fourth project. You can add more objects to this array and the grid will grow automatically.",
    tags: ["React", "Tailwind"],
    color: "#FF6B35",
    github: null,
    live: "https://project-four.vercel.app",
    year: "2024",
  },
];

export const experience = [
  {
    role: "Software Engineering Intern",
    company: "Some Company",
    period: "Jun 2024 – Aug 2024",
    description:
      "What you did, what you shipped, and what you learned. Be specific about impact.",
  },
  {
    role: "Tutor / TA",
    company: "Wits University",
    period: "Feb 2024 – Present",
    description:
      "What you taught, who you helped, and any curriculum contributions you made.",
  },
];

export const education = [
  {
    degree: "BSc Computer Science",
    school: "University of the Witwatersrand",
    period: "2022 – Present",
    note: "Third year. Relevant coursework: Parallel Computing, Machine Learning, Data Structures.",
  },
];
