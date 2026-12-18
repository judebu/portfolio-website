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
  coursework: "Data Structures and Algorithms, Computer Systems: C and Assembly, Full Stack Development, Analysis of Algorithms, Artificial Intelligence and Machine Learning, Combinatoric Structures and Discrete Mathematics, Linear Algebra, Applied Statistics, Calculus, Microeconomic and Macroeconomic Analysis, Empirical Economics",
};

type Skill = { name: string } & ({ icon: string; mark?: never } | { mark: string; icon?: never });

export const skillCategories: readonly { id: string; label: string; skills: readonly Skill[] }[] = [
  {
    id: "technical",
    label: "Technical",
    skills: [
      { name: "Python", icon: "python" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Go", mark: "Go" },
      { name: "SQL", mark: "SQL" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "React Native", mark: "RN" },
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
      { name: "Express", mark: "Ex" },
      { name: "FastAPI", mark: "FA" },
      { name: "REST APIs", mark: "API" },
      { name: "OAuth", mark: "OA" },
      { name: "OpenAI API", mark: "AI" },
      { name: "LangChain", mark: "LC" },
    ],
  },
  {
    id: "databases",
    label: "Databases & Cloud",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", mark: "M" },
      { name: "Supabase", mark: "S" },
      { name: "Prisma", mark: "P" },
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
      { name: "GitHub", mark: "GH" },
      { name: "GitHub Actions (CI/CD)", mark: "CI" },
      { name: "Postman", mark: "P" },
      { name: "Jest", mark: "J" },
      { name: "React Testing Library", mark: "RTL" },
      { name: "Pytest", mark: "Py" },
      { name: "Slack", mark: "S" },
    ],
  },
];
