# Asmitha A Port Folio

Build a single-page portfolio website for me, a .NET full stack / backend developer. 
The audience is recruiters and engineering managers, who should understand who I am, 
what I can do and how to contact me within 10 seconds.

CONTENT RULES
- Use only facts from my resume below. Do not invent projects, companies, metrics, 
  testimonials, skill percentages or links.
- If something is missing, leave that element out and tell me what you need.
- Write in clear, confident first person. No buzzwords.

SECTIONS (in order)
1. Sticky navbar: my name, section links, "Download Resume" button.
2. Hero: name, role, one-line value statement, "View Projects" and "Contact Me" 
   buttons, GitHub and LinkedIn icons.
3. About: 3–4 lines, plus key facts (experience, location, core stack).
4. Skills: grouped tags (Backend, Frontend, Database, Cloud/DevOps, Tools). 
   No progress bars.
5. Experience: timeline with role, company, dates and 2–4 achievement bullets.
6. Projects: cards with the problem, my contribution, tech used, outcome, and 
   GitHub/live links where available.
7. Education and certifications.
8. Contact: email link with a copy button, LinkedIn, GitHub.

DESIGN
- Modern, minimal, plenty of white space, content first.
- Light theme: background #FAFAF9, surface #FFFFFF, text #0F172A, 
  muted text #475569, accent #0F766E (deep teal), border #E2E8F0.
- Dark theme with toggle: background #0B1120, surface #111A2E, text #E2E8F0, 
  muted #94A3B8, accent #2DD4BF, border #1E293B.
- Fonts: Inter for text, JetBrains Mono for small tech labels.
- Subtle fade-in on scroll and gentle hover effects only. Respect reduced motion.

TECHNICAL
- React, TypeScript, Tailwind. Reusable components, with all content in one data 
  file so I can edit it easily.
- Fully responsive (mobile first), accessible (semantic HTML, keyboard navigation, 
  good contrast), fast.
- Page title, meta description and social share tags.
- "Download Resume" serves the attached PDF. No backend or database.

MY RESUME
ASMITHA A
Full stack developer
7510129228
a.asmithaajithakumari@gmail.com | India | LinkedIn
PROFESSIONAL SUMMARY
Full Stack Developer with 4.5+ years of experience in designing, developing, and maintaining enterprise applications and
SaaS platforms. Strong hands-on expertise in C#, .NET Core, ASP.NET Core, ABP Framework, Entity Framework Core,
React.js, and TypeScript. Experienced in developing RESTful APIs, building scalable backend services, implementing
multi-tenant architecture, and developing responsive frontend applications. Skilled in PostgreSQL database management,
Azure integrations, application security, identity management, and subscription workflows. Good understanding of object
oriented programming, SOLID principles, modular application architecture, and software design practices. Experienced in
collaborating with cross-functional teams, participating in technical design discussions, troubleshooting application issues,
and delivering secure, scalable, and maintainable full-stack solutions.
TECHNICAL SKILLS
Programming Languages 
Frontend Technologies
Architecture & Design
: C#, .NET, ASP.NET Core, ASP.NET Core Web API, ABP Framework, Entity Framework
Core, LINQ, RESTful API Development
: React.js, Next.js, Angular, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS,
Redux Toolkit
: Multi-tenant SaaS Architecture, domain services, Layered Architecture, ASP.NET Core
Identity, Role-Based Access Control (RBAC)
: Postman, Swagger, PgAdmin, MongoDB
Development & Database
tools
PROFESSIONAL EXPERIENCE
Software Developer, 42 Square Solutions Pvt Ltd, Kochi, India
May 2022 — Present
Developed and maintained backend services for SaaS applications using C#, ASP.NET Core, and ABP Framework,
implementing application services, repositories, and domain logic for tenant, identity, edition, and subscription
management.
Developed REST APIs with filtering, search, sorting, pagination, and business validations. Integrated Azure
Communication Services for password resets and Azure Service Bus with background jobs for notification processing.
Worked with PostgreSQL and Entity Framework Core for data access, entity configuration, migrations, and
troubleshooting. Implemented API validation, localization, authorization, and audit logging, while supporting frontend
integrations using React.js, Next.js, and Angular. Collaborated with Agile teams using Git and Azure DevOps to deliver
maintainable features.
PROJECTS
Enterprise Multi-Tenant SaaS Platform
C#, ASP.NET Core, ABP Framework, EF Core, PostgreSQL, Azure Communication Services, Azure Service Bus
Customized tenant administration and identity-related APIs with tenant-aware logic, multi-value status filtering,
search and pagination.
Extended edition and subscription functionality with lifecycle checks, status restrictions, DTO validation and reusable
business rules.
Customized built-in ABP password reset email flow to reuse ACS email delivery and template rendering rather than
introducing duplicate endpoints or senders.
Worked with domain services, dependency injection, service overrides, EF Core mappings and PostgreSQL migration
issues.
GoalRush | Football Scoring Web Application
React.js, Next.js, TypeScript, Tailwind CSS, REST APIs
Built and enhanced a responsive football scoring web application with reusable UI components and data-driven
screens.
Contributed to migrating the React application to Next.js to improve rendering, performance and SEO.
Integrated APIs and collaborated on iterative product improvements and issue resolution.
Employee Management Tool
React.js, TypeScript, REST APIs
Contributed to early product prototyping, translating requirements into interactive UI workflows.
Developed reusable dashboards and data-driven components for employee information and analytics.
Integrated frontend interfaces with APIs and supported responsive design and maintainability.
EDUCATION
Mar Athanasius College of Engineering, Kothamangalam 
& Communication Engineering
Bachelor of Technology (B.Tech), Electronics
2017 — 202

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://asmitha-a-port-folio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3efa01f9-36ca-5cdc-9861-2661910dcc6b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
