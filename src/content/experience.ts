export const experience = [
  {
    title: "Software and Investments Intern",
    organization: "Corrie Energy",
    start: { date: "2026-01", label: "Jan 2026" },
    end: { date: "2026-04", label: "April 2026" },
    highlights: [
      "Developed automated web scraping software to source and analyze federal grants, venture capital firms, and solar PV installer data with integrated AI, supporting fundraising and business development efforts",
      "Conducted equity research and financial analysis using valuation and financial modeling techniques to develop and present a stock investment thesis",
    ],
  },
  {
    title: "AI Fellow",
    organization: "OpenAI / HandshakeAI",
    start: { date: "2025-10", label: "Oct 2025" },
    end: { date: "2026-09", label: "Sep 2026" },
    highlights: [
      "Learned how to build and test AI applications using Python, OpenAI API, and LangChain, developing RAG pipelines for document retrieval and evaluating model responses across different prompting strategies",
    ],
  },
  {
    title: "Software Engineering Intern",
    organization: "Fairmount Innovation Lab",
    start: { date: "2023-05", label: "May 2023" },
    end: { date: "2023-09", label: "Sep 2023" },
    highlights: [
      "Developed a full stack web application using React, Next.js, Tailwind CSS, Node.js, and PostgreSQL to help local artists manage memberships, reserve studio spaces, and register for events",
      "Built an internal dashboard for staff to manage applications and track member activity, integrating AWS S3 for artist portfolio storage and Redis to reduce database queries",
    ],
  },
];

export const education = {
  school: "Boston University",
  degree: "B.S. Computer Science & Economics",
  location: "Boston, MA",
  graduation: { date: "2027-05", label: "May 2027" },
  coursework: [
    "Data Structures and Algorithms",
    "Computer Systems: C and Assembly",
    "Full Stack Development",
    "Analysis of Algorithms",
    "Artificial Intelligence and Machine Learning",
    "Combinatoric Structures and Discrete Mathematics",
    "Linear Algebra",
    "Applied Statistics",
    "Calculus",
    "Microeconomic and Macroeconomic Analysis",
    "Empirical Economics",
  ],
};

type Skill = { name: string; icon: string; lightIcon?: boolean; iconSize?: number };

export const skillCategories: readonly { id: string; label: string; skills: readonly Skill[] }[] = [
  {
    id: "technical",
    label: "Technical",
    skills: [
      { name: "Python", icon: "python" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Go", icon: "go" },
      { name: "SQL", icon: "sql", lightIcon: true },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs", lightIcon: true },
      { name: "React Native", icon: "reactnative" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "HTML", icon: "html5" },
      { name: "Java", icon: "java" },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express", lightIcon: true },
      { name: "FastAPI", icon: "fastapi" },
      { name: "REST APIs", icon: "rest-api", lightIcon: true },
      { name: "OAuth", icon: "oauth" },
      { name: "OpenAI API", icon: "openai", iconSize: 28 },
      { name: "LangChain", icon: "langchain", lightIcon: true },
    ],
  },
  {
    id: "databases",
    label: "Databases & Cloud",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Supabase", icon: "supabase" },
      { name: "Prisma", icon: "prisma", lightIcon: true },
      { name: "Redis", icon: "redis" },
      { name: "AWS", icon: "amazonwebservices" },
      { name: "Docker", icon: "docker" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github", lightIcon: true },
      { name: "GitHub Actions (CI/CD)", icon: "githubactions" },
      { name: "Postman", icon: "postman" },
      { name: "Jest", icon: "jest" },
      { name: "React Testing Library", icon: "testinglibrary", lightIcon: true },
      { name: "Playwright", icon: "playwright" },
      { name: "Pytest", icon: "pytest" },
      { name: "Slack", icon: "slack" },
    ],
  },
];
