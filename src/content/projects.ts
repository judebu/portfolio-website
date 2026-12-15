export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  subtitle?: string;
  detailSubtitle?: string;
  summary: string;
  featuredSubtitle?: string;
  featuredSummary?: string;
  featuredAlt?: string;
  preview: ProjectImage;
  tags: readonly string[];
  detailTags?: readonly string[];
  facts: readonly (readonly [label: string, value: string])[];
  description: readonly string[];
  highlights?: readonly string[];
  gallery: readonly [ProjectImage, ...ProjectImage[]];
  galleryStyle?: "portrait";
  url: string;
  archived?: boolean;
};

function screenshot(file: string, alt: string, width: number, height: number): ProjectImage {
  return { src: `/images/${file}.png`, alt, width, height };
}

export const projects: readonly Project[] = [
  {
    slug: "atlas",
    name: "Atlas",
    subtitle: "AI-Powered Data Center Site Selection",
    summary: "AI-powered data center site selection platform with an interactive 3D map of Massachusetts to evaluate power infrastructure, land availability, construction costs, and environmental impact.",
    featuredSubtitle: "Data Center Site Selection Platform",
    featuredSummary: "Data center site selection platform with an interactive 3D map of Massachusetts integrated with ClaudeAPI to evaluate power infrastructure, land availability, construction costs, and environmental impact.",
    featuredAlt: "Atlas Massachusetts data center site suitability map",
    preview: screenshot("atlas-preview", "Atlas Massachusetts site suitability map and location selection interface", 2622, 1352),
    tags: ["Next.js", "TypeScript", "Python", "MapLibre", "deck.gl", "Claude API", "AWS Bedrock"],
    facts: [
      ["Type", "Full-Stack Web Application"],
      ["Focus", "Geospatial Analysis & AI-Assisted Site Selection"],
    ],
    description: [
      "Atlas is an AI-powered data center site selection platform built with Next.js, TypeScript, Python, MapLibre, and deck.gl. Its interactive 3D map of Massachusetts helps users evaluate potential sites based on power infrastructure, land availability, construction costs, and environmental impact.",
      "The platform integrates geospatial and environmental datasets with the Claude API through AWS Bedrock to compare locations, assess infrastructure feasibility and community impact, and recommend optimal sites for data center development.",
    ],
    gallery: [screenshot("atlas-preview", "Atlas interface showing Massachusetts site suitability scores and suggested locations", 2622, 1352)],
    url: "https://atlasappai.vercel.app/",
  },
  {
    slug: "matchiq",
    name: "MatchIQ",
    subtitle: "Sports Prediction Web App",
    summary: "Full-stack sports prediction app combining Elo ratings, expected goals (xG), Poisson models, and Monte Carlo simulations, with a historical match data pipeline and a personal betting profit tracker.",
    preview: screenshot("matchiqpreview", "MatchIQ sports prediction app preview", 2764, 1370),
    tags: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Pandas", "SQLAlchemy", "NextAuth", "Google OAuth"],
    facts: [
      ["Created By", "Jude Hosmer"],
      ["Type", "Full-Stack Web Application"],
    ],
    description: [
      "MatchIQ is a full-stack sports prediction app built with Next.js, TypeScript, FastAPI, and PostgreSQL. It combines Elo ratings, expected goals (xG), Poisson models, and Monte Carlo simulations to predict match outcomes.",
      "A historical match data pipeline built with Pandas and SQLAlchemy cleans datasets, removes duplicates, and calculates Elo ratings to support the prediction models.",
      "Google OAuth authentication through NextAuth gives users access to a PostgreSQL-backed profit tracker, where they can record daily betting results and monitor performance over time.",
    ],
    gallery: [screenshot("matchiq-1", "MatchIQ match prediction interface", 1854, 1374)],
    url: "https://match-iq-portfolio.vercel.app/",
  },
  {
    slug: "filmflow",
    name: "FilmFlow",
    subtitle: "Web Movie App",
    detailSubtitle: "Movie Discovery App",
    summary: "Responsive web app to browse, search, and save your favorite films.",
    preview: screenshot("filmflow1", "FilmFlow preview", 2874, 1554),
    tags: ["React/Nextjs", "TypeScript", "TMDB API", "Google Auth", "MongoDB"],
    detailTags: ["React/Nextjs", "TypeScript", "TMDB API", "Google Auth", "MongoDB", "Tailwind CSS"],
    facts: [
      ["Created By", "Jude Hosmer & Ron Bajrami"],
      ["Date", "2025"],
      ["Type", "Final Project"],
      ["Categories", "Web Application"],
    ],
    description: ["FilmFlow is a responsive movie discovery app built with React/Next.js and Tailwind for my CS391 Final Project at Boston University. It uses the TMDB API to power search, trending films and user watchlists, with Google Authentication for secure user accounts and MongoDB for data storage. Interface is optimized for both desktop and mobile users allowing them to easily browse, search, and save their favorite movies."],
    gallery: [screenshot("filmflow1", "FilmFlow interface preview", 2874, 1554)],
    url: "https://fp-cs391.vercel.app/",
    archived: true,
  },
  {
    slug: "terrier-taste",
    name: "Terrier Taste",
    subtitle: "Hackathon Project",
    summary: "Discover top rated local restaurants through student reviews and filters.",
    preview: screenshot("terrier-taste-1", "Terrier Taste preview", 2880, 3278),
    tags: ["Hackathon", "React", "TypeScript", "Express", "Figma", "SQLite"],
    detailTags: ["React", "Vite", "Express", "SQLite", "API", "Figma", "Vercel"],
    facts: [
      ["Created By", "Jude Hosmer, Kazi Hossain, Josh Ilano & Maxim Malikov"],
      ["Date", "Nov 2025"],
      ["Type", "Hackathon Project"],
      ["Categories", "Full Stack App"],
    ],
    description: ["Using Figma for prototyping and a Vite + React + Express stack, Terrier Taste helps BU students quickly discover local restaurants."],
    highlights: [
      "Discover community-rated restaurants with rich photo galleries.",
      "Filter by location, budget, or dietary needs to find the right spot fast.",
      "Save favorites and share reviews to guide fellow students exploring Boston’s food scene.",
    ],
    gallery: [
      screenshot("terrier-taste-1", "Terrier Taste landing page", 2880, 3278),
      screenshot("terrier-taste-2", "Restaurant browse screen", 2880, 3988),
      screenshot("terrier-taste-3", "Filter experience view", 2880, 3088),
      screenshot("terrier-taste-4", "Restaurant detail layout", 2880, 1696),
      screenshot("terrier-taste-5", "Saved favorites gallery", 2622, 1642),
    ],
    url: "https://terrier-taste-hackathon.vercel.app/",
    archived: true,
  },
  {
    slug: "mobile-movie-app",
    name: "Mobile Movie App",
    summary: "Mobile app for exploring and rating trending movies.",
    preview: screenshot("tapin-1", "Mobile Movie App preview", 1206, 2622),
    tags: ["React Native", "NativeWind", "API", "Git/GitHub", "TypeScript"],
    detailTags: ["React Native", "Tailwind", "Expo", "API", "Appwrite", "Git/GitHub", "Mobile App"],
    facts: [
      ["Created By", "Jude Hosmer"],
      ["Date", "2025"],
      ["Type", "Personal Project"],
      ["Categories", "Mobile App Development"],
    ],
    description: ["Mobile app for exploring and rating trending movies, built with React Native, Tailwind, JSX, and Expo, using NativeWind for styling and Appwrite for backend hosting and API integration."],
    gallery: [screenshot("tapin-2", "Mobile Movie App Screenshot 2", 1206, 2622)],
    galleryStyle: "portrait",
    url: "https://google.com",
    archived: true,
  },
];

export const currentProjects = projects.filter((project) => !project.archived);
export const olderProjects = projects.filter((project) => project.archived);
