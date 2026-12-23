import { ArrowUpRight, ArrowDown } from "lucide-react";
import type { Degree, HeroLink, Job, MyLink, ProfessionalLink, Project } from "./types";

export const siteConfig = {
  name: "Tyler Varzeas",
  title: "Tyler Varzeas | Full-Stack Software Engineer",
  description:
    "Full-stack software engineer based in Spokane, WA, building scalable web applications with React, Next.js, TypeScript, REST APIs, and PostgreSQL.",
  url: "https://tylervarzeas.com",
};

export const heroLinks: HeroLink[] = [
  {
    title: "GitHub",
    eventName: "github_click",
    url: "https://github.com/yungtyyler",
    icon: <ArrowUpRight size={18} aria-hidden="true" className="place-self-center" />,
  },
  {
    title: "LinkedIn",
    eventName: "linkedin_click",
    url: "https://www.linkedin.com/in/tyler-varzeas",
    icon: <ArrowUpRight size={18} aria-hidden="true" className="place-self-center" />,
  },
  {
    title: "Resume",
    eventName: "resume_download",
    url: "/resume.pdf",
    icon: <ArrowDown size={18} aria-hidden="true" className="place-self-center" />,
  },
];

export const footerLinks: ProfessionalLink[] = [
  {
    title: "GitHub",
    eventName: "github_click",
    url: "https://github.com/yungtyyler",
  },
  {
    title: "LinkedIn",
    eventName: "linkedin_click",
    url: "https://www.linkedin.com/in/tyler-varzeas",
  },
  {
    title: "Resume",
    eventName: "resume_download",
    url: "/resume.pdf",
  },
];

export const navLinks: MyLink[] = [
  { url: "#work", title: "Work" },
  { url: "#experience", title: "Experience" },
  { url: "#stack", title: "Stack" },
  { url: "#contact", title: "Contact" },
];

export const projects: Project[] = [
  {
    title: "Hampton Products",
    projectType: "Enterprise Software",
    imageUrl: "/illustrations/inventory.svg",
    description:
      "Developed production applications supporting inventory management and internal business operations across multiple consumer product brands.",
    problem:
      "Legacy applications suffered from slow load times and complicated access to centralized product data.",
    architecture:
      "Built React and Next.js interfaces connected to SQL Server through typed REST APIs, with automated testing and deployment through Azure DevOps.",
    technologyUsed: ["React", "Next.js", "TypeScript", "REST APIs", "SQL Server", "Azure DevOps"],
    liveLink: "https://hamptonproducts.com",
  },
  {
    title: "LIMSly",
    projectType: "Laboratory Management Platform",
    imageUrl: "/illustrations/samples.svg",
    description:
      "Built a laboratory information management system to organize samples, testing protocols, and laboratory workflows.",
    problem:
      "Tracking sample lifecycles across disconnected spreadsheets makes maintaining data integrity and traceability difficult.",
    architecture:
      "Designed a relational PostgreSQL database using Prisma, with server-side validation and a Next.js interface for managing sample lifecycles.",
    technologyUsed: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
    liveLink: "https://laboratory-sample-tracker-client.vercel.app",
    githubLink: "https://github.com/yungtyyler/",
  },
  {
    title: "Bingd",
    projectType: "Consumer Web Application",
    imageUrl: "/illustrations/watch-progress.svg",
    description:
      "Built and deployed a television tracking platform that allows users to discover shows, manage watchlists, and track episode progress.",
    problem:
      "Viewers struggle to track their progress and upcoming episode releases across multiple streaming platforms.",
    architecture:
      "Integrated the TVmaze API with a Next.js application, using Clerk for authentication and PostgreSQL to persist user-specific watch history.",
    technologyUsed: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Clerk", "Vercel"],
    liveLink: "https://getbingd.com",
    githubLink: "https://github.com/yungtyyler/bingd",
  },
];

export const jobs: Job[] = [
  {
    fromDate: "AUGUST 2026",
    toDate: "PRESENT",
    title: "Digital Marketing Specialist, Web & Search",
    company: "Horizon Credit Union",
    description: "I improve WordPress landing pages using GA4 insights and structured data.",
  },
  {
    fromDate: "JULY 2023",
    toDate: "MAY 2025",
    title: "Web Developer",
    company: "Hampton Products",
    description:
      "I built React inventory tools that connect to SQL Server through typed REST APIs.",
  },
  {
    fromDate: "OCTOBER 2022",
    toDate: "DECEMBER 2025",
    title: "Founder and Full-Stack Developer",
    company: "Prime Web Solutions",
    description:
      "I built client websites and dashboards with relational data models and server-side validation.",
  },
];

export const degrees: Degree[] = [
  {
    level: "B.S.",
    concentration: "Computer Science",
    university: "Western Governors University",
    graduationYear: 2027,
    graduated: false,
    logo: "/logos/wgu_logo.png",
  },
  {
    level: "M.A.",
    concentration: "Education",
    university: "National University",
    graduationYear: 2022,
    graduated: true,
    logo: "/logos/national_university_logo.png",
  },
  {
    level: "B.S.",
    concentration: "Environmental Science",
    university: "Baylor University",
    graduationYear: 2020,
    graduated: true,
    logo: "/logos/baylor_university_logo.svg",
  },
];
