
import profile from "../assets/profile2.jpg"
export const personal = {
  name: "Nkosinathi Khumalo",
  role: "Aspiring Software Developer",
  tagline: null,
  bio: "I am a 3rd Year Computer Science student at the University of the Witwatersrand (WITS). I am a student with an interest in building practical and user centerd software solutions. I am a disciplined individual seeking to contribute my skills in a professional environment while continuing and learning to grow.",
  location: "Johannesburg, ZA",
  email: "khumalogiven08@gmail.com",
  github: "https://github.com/Nathi006",
  linkedin: "https://www.linkedin.com/in/nkosinathi-khumalo06",
  resumeUrl: "#", // link to your CV PDF
  avatar: profile,   
};

export const skills = [
  // Tech stack
  { name: "Javascript", color: "#FFE500" },
  { name: "Python", color: "#FF6B35" },
  { name: "C / C++", color: "#FF3EA5" },
  { name: "Java", color: "#FFE500" },
  { name: "PostgreSQL", color: "#3B82F6" },
  { name: "HTML & CSS", color: "#00D26A" },
  { name: "Git", color: "#FF6B35" },
  { name: "Figma", color: "#00D26A" },


];

export const projects = [
  {
    id: 1,
    title: "Uni Square",
    description:
      "I have collaborated in a team to create a platform that connects students for buying, selling, and trading items on campus. This was developed using Agile methodologies and structured development practices",
    tags: ["React", "Node.js", "PostgreSQL (via Supabase)"],
    color: "#FFE500",    // card accent colour
    github: "https://github.com/Dev-astators/campus-marketplace",
    live: "https://nice-water-0d3098403.1.azurestaticapps.net/",
    year: "2026",
  },
  {
    id: 2,
    title: "Shop Mate",
    description:
      "Shopmate is an Android mobile application designed to bridge the gap between the elderly/disabled and volunteers willing to assist them. The app allows volunteers to do shopping for vulnerable people who cannot be out shopping by themselves. ",
    tags: ["Java", "Android Studio","Figma"],
    color: "#FF3EA5",
    github: "https://github.com/Nathi006/Shop-Mate",
    live: null,
    year: "2025",
  },
  {
    id: 3,
    title: "Care Connect",
    description:
      "An Adapt IT hackathon project. CareConnect is a donation matching platform that connects donors with people in need. The platform helps people donate essential items or request donations and an intelligent matching system ensures that donations reach those in need.I contributed to designing and building the frontend layout of the application with a team of devs.",
    tags: ["Java", "Android Studio", "Figma"],
    color: "#00D26A",
    github: "https://github.com/Nathi006/CareConnect",
    live: null,
    year: "2025",
  },


];

export const experience = [
    {
    role: "Wits Computer Science and Applied Mathematics (CSAM) Student Council",
    company: "Wits University",
    period: "Nov 2025 – Nov 2026",
    description:
      "I serve as the secretary of the CSAM student council where i provide administrative support by managing meeting records, coordinating communication between the school and the council, organising council activities and maintaining accurate documentation while supporting effective student representation and leadership",
  },
  {
    role: "Private Tutor",
    company: "NK Tutoring Services",
    period: " feb 2026 – present",
    description:
      "I deliver personalized tutoring sessions for computer science students, simplifying complex concepts, supporting coursework, and enhancing students’ programming and analytical skills.",
  },
  {
    role: "Wits Promaths Society Tutor",
    company: "Wits University",
    period: "Feb 2025 – Nov 2025",
    description:
      "I tutored first year Promaths society CS students in their introductory computer science modules. Offering academic support and ensuring that they develop their problem solving and coding skills.",
  },
];

export const education = [
  {
    degree: "BSc Computer Science",
    school: "University of the Witwatersrand",
    period: "2024 – Present",
    note: "Third year. Relevant coursework: Parallel Computing, Machine Learning, Data Structures & Algorithms, Analysis of Algorithms, Computer Networks, Linear Algebra, Applied Mathematics.",
  },
];
