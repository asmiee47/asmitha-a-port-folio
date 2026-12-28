/**
 * All portfolio content lives in this file. Edit it to update the site.
 *
 * Anything set to `null` (or an empty list) is simply left out of the page,
 * so fill those in when you have them:
 *   - certifications, project links
 */

import portraitAsset from "@/assets/asmitha_portrait.jpg.asset.json";
import resumeAsset from "@/assets/resume.pdf.asset.json";

export type Project = {
  name: string;
  tagline: string | null;
  problem: string;
  contribution: string[];
  outcome: string | null;
  tech: string[];
  github: string | null;
  live: string | null;
};

export const profile = {
  name: "Asmitha A",
  role: "Full Stack Developer",
  focus: ".NET · React",
  valueStatement:
    "I build multi-tenant SaaS backends in C#, ASP.NET Core and ABP Framework, and the React front ends that use them.",
  location: "India",
  email: "a.asmithaajithakumari@gmail.com",
  linkedin: "https://www.linkedin.com/in/asmithaajithakumari" as string | null,
  github: "https://github.com/asmiee47" as string | null,
  resumeUrl: resumeAsset.url as string | null,
  /**
   * Portrait shown in the hero arch. `cutout: true` means the background is already
   * removed, so the head may rise above the arch; `false` crops the photo inside the arch.
   */
  photo: { url: portraitAsset.url, width: 880, height: 1100, cutout: false } as {
    url: string;
    width: number;
    height: number;
    cutout: boolean;
  } | null,
  /** Large outlined word that slides behind the hero. Set to null to remove it. */
  backdropWord: "Developer" as string | null,
};

/** Small floating labels around the hero arch (the first three are shown). */
export const heroChips = [".NET", "C#", "React"];

export const site = {
  title: "Asmitha A — Full Stack Developer (.NET, React)",
  description:
    "Full stack developer with 4.5+ years of experience building multi-tenant SaaS backends in C#, ASP.NET Core and ABP Framework, and React front ends.",
};

export const about = {
  paragraphs: [
    "I'm a full stack developer with 4.5+ years of experience designing, building and maintaining enterprise applications and SaaS platforms.",
    "Most of my work is on the backend: REST APIs, multi-tenant architecture, identity and subscription workflows in C#, ASP.NET Core and ABP Framework, on PostgreSQL with Entity Framework Core.",
    "I also build the React, Next.js and TypeScript front ends that consume those APIs. I work in Agile teams, take part in technical design discussions and troubleshoot application issues.",
  ],
  facts: [
    { label: "Experience", value: "4.5+ years" },
    { label: "Location", value: "India" },
    { label: "Current role", value: "Software Developer, 42 Square Solutions" },
    {
      label: "Core stack",
      value: "C#, ASP.NET Core, ABP Framework, EF Core, PostgreSQL, React, TypeScript",
    },
  ],
};

export const skills = [
  {
    group: "Backend",
    items: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "ASP.NET Core Web API",
      "ABP Framework",
      "Entity Framework Core",
      "LINQ",
      "RESTful APIs",
      "ASP.NET Core Identity",
      "Role-Based Access Control",
      "Multi-tenant SaaS architecture",
      "Layered architecture",
      "Domain services",
    ],
  },
  {
    group: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Redux Toolkit",
    ],
  },
  { group: "Database", items: ["PostgreSQL", "MongoDB", "EF Core migrations"] },
  {
    group: "Cloud / DevOps",
    items: ["Azure Communication Services", "Azure Service Bus", "Azure DevOps", "CI/CD", "Git"],
  },
  { group: "Tools", items: ["Postman", "Swagger", "PgAdmin"] },
];

export const experience = [
  {
    role: "Software Developer",
    company: "42 Square Solutions Pvt Ltd",
    location: "Kochi, India",
    dates: "May 2022 — Present",
    bullets: [
      "Built and maintained backend services for SaaS applications in C#, ASP.NET Core and ABP Framework, covering tenant, identity, edition and subscription management.",
      "Developed REST APIs with filtering, search, sorting, pagination and business validations.",
      "Integrated Azure Communication Services for password resets, and Azure Service Bus with background jobs for notification processing.",
      "Implemented API validation, localization, authorization and audit logging on PostgreSQL and Entity Framework Core, and supported front-end integrations in React.js, Next.js and Angular.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "Enterprise Multi-Tenant SaaS Platform",
    tagline: null,
    problem:
      "A SaaS platform serving many tenants needed tenant-aware administration, identity, edition and subscription management.",
    contribution: [
      "Customized tenant administration and identity APIs with tenant-aware logic, multi-value status filtering, search and pagination.",
      "Extended edition and subscription functionality with lifecycle checks, status restrictions, DTO validation and reusable business rules.",
      "Worked with domain services, dependency injection, service overrides, EF Core mappings and PostgreSQL migration issues.",
    ],
    outcome:
      "The built-in ABP password reset flow now reuses the existing ACS email delivery and template rendering, with no duplicate endpoints or senders.",
    tech: [
      "C#",
      "ASP.NET Core",
      "ABP Framework",
      "EF Core",
      "PostgreSQL",
      "Azure Communication Services",
      "Azure Service Bus",
    ],
    github: null,
    live: null,
  },
  {
    name: "GoalRush",
    tagline: "Football scoring web application",
    problem:
      "A football scoring web application that needed responsive, data-driven screens built from reusable parts.",
    contribution: [
      "Built and enhanced the responsive UI with reusable components and data-driven screens.",
      "Integrated APIs and worked on iterative product improvements and issue resolution.",
    ],
    outcome:
      "Contributed to migrating the app from React to Next.js to improve rendering, performance and SEO.",
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    github: null,
    live: null,
  },
  {
    name: "Employee Management Tool",
    tagline: null,
    problem:
      "An early-stage product for employee information and analytics whose requirements had to become working UI workflows.",
    contribution: [
      "Contributed to early product prototyping, turning requirements into interactive UI workflows.",
      "Developed reusable dashboards and data-driven components for employee information and analytics.",
      "Integrated the front end with APIs and supported responsive design and maintainability.",
    ],
    outcome: null,
    tech: ["React.js", "TypeScript", "REST APIs"],
    github: null,
    live: null,
  },
];

export const education = [
  {
    degree: "Bachelor of Technology (B.Tech), Electronics & Communication Engineering",
    school: "Mar Athanasius College of Engineering, Kothamangalam",
    dates: "2017 — 2021" as string | null,
  },
];

/** Add entries like { name: "…", issuer: "…", year: "…" } to show a certifications list. */
export const certifications: { name: string; issuer: string; year: string | null }[] = [];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
