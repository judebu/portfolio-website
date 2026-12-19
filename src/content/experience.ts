export const experience = [
  {
    title: "Software and Investments Intern",
    organization: "Corrie Energy",
    start: { date: "2026-01", label: "Jan 2026" },
    end: { date: "2026-04", label: "April 2026" },
    summary:
      "Built an automated Python and PostgreSQL data pipeline for federal grants, VC firms, and solar PV installers alongside equity research and financial modeling.",
    highlights: [
      "Developed an automated data pipeline using Python and PostgreSQL to collect, clean, and consolidate federal grant opportunities, venture capital firm profiles, and solar PV installer data from multiple sources, supporting fundraising and business development",
      "Conducted equity research and developed financial models to evaluate company performance, estimate intrinsic value, and present a stock investment thesis",
    ],
    technologies: ["Python", "PostgreSQL", "Data Pipelines", "Financial Modeling", "Equity Research"],
  },
  {
    title: "AI Fellow",
    organization: "OpenAI / HandshakeAI",
    start: { date: "2025-10", label: "Oct 2025" },
    end: { date: "2026-09", label: "Sep 2026" },
    summary:
      "Built and tested AI applications and RAG pipelines using Python, OpenAI API, and LangChain, evaluating model responses across prompting strategies.",
    highlights: [
      "Learned how to build and test AI applications using Python, OpenAI API, and LangChain, developing RAG pipelines for document retrieval and evaluating model responses across different prompting strategies",
    ],
    technologies: ["Python", "OpenAI API", "LangChain", "RAG"],
  },
  {
    title: "Software Engineering Intern",
    organization: "Fairmount Innovation Lab",
    start: { date: "2023-05", label: "May 2023" },
    end: { date: "2023-09", label: "Sep 2023" },
    summary:
      "Shipped a full-stack membership and studio reservation platform plus an internal staff dashboard backed by PostgreSQL, AWS S3, and Redis.",
    highlights: [
      "Shipped a full-stack membership and studio reservation platform using React, Next.js, Tailwind CSS, and Node.js, enabling local artists to manage memberships, reserve studio spaces, and register for events.",
      "Developed an internal staff dashboard to manage applications and track member activity, backed by PostgreSQL, AWS S3 for portfolio storage, and Redis for caching and reducing database queries.",
    ],
    technologies: ["React", "Next.js", "Tailwind CSS", "Node.js", "PostgreSQL", "AWS S3", "Redis"],
  },
];

export const education = {
  school: "Boston University",
  degree: "B.S. Computer Science & Economics",
  location: "Boston, MA",
  graduation: { date: "2027-05", label: "May 2027" },
  coursework: [
    {
      category: "Computer Science",
      courses: [
        "Data Structures and Algorithms",
        "Computer Systems: C and Assembly",
        "Full Stack Development",
        "Analysis of Algorithms",
        "Artificial Intelligence and Machine Learning",
      ],
    },
    {
      category: "Economics and Math",
      courses: [
        "Combinatoric Structures and Discrete Mathematics",
        "Linear Algebra",
        "Applied Statistics",
        "Calculus",
        "Microeconomic and Macroeconomic Analysis",
        "Empirical Economics",
      ],
    },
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
