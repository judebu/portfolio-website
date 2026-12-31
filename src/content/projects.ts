import type { StaticImageData } from "next/image";
import botfishAnalysisImage from "../../public/images/botfish-analysis.png";
import botfishEngineImage from "../../public/images/botfish-engine.png";
import botfishHowItWorksImage from "../../public/images/botfish-how-it-works.png";
import atlasPreviewImage from "../../public/images/atlas-preview.png";
import atlasOverviewImage from "../../public/images/atlas-overview.png";
import matchiq1Image from "../../public/images/matchiq-1.png";
import matchiqResultsImage from "../../public/images/matchiq-results.png";
import matchiqComparisonImage from "../../public/images/matchiq-comparison.png";
import matchiqHowItWorksImage from "../../public/images/matchiq-how-it-works.png";
import filmflow1Image from "../../public/images/filmflow1.png";
import filmflowSearchImage from "../../public/images/filmflow-search.png";
import filmflowDetailImage from "../../public/images/filmflow-detail.png";
import terrierTaste1Image from "../../public/images/terrier-taste-1.png";
import terrierTaste5Image from "../../public/images/terrier-taste-5.png";
import terrierTaste2Image from "../../public/images/terrier-taste-2.png";
import terrierTaste3Image from "../../public/images/terrier-taste-3.png";
import terrierTaste4Image from "../../public/images/terrier-taste-4.png";
import tapin1Image from "../../public/images/tapin-1.png";
import tapin2Image from "../../public/images/tapin-2.png";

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

function screenshot(image: StaticImageData, alt: string): ProjectImage {
  return { src: image.src, alt, width: image.width, height: image.height };
}

export const projects: readonly Project[] = [
  {
    slug: "botfish",
    name: "Botfish",
    subtitle: "Chess Engine and Reinforcement Learning Platform",
    summary: "Full-stack chess application featuring a custom chess engine, interactive position analysis, real-time search telemetry, and a self-play reinforcement learning pipeline.",
    preview: screenshot(botfishAnalysisImage, "Botfish chessboard with position evaluation history and feature contributions"),
    tags: ["Next.js", "TypeScript", "Java 21", "Spring Boot", "REST APIs", "Reinforcement Learning"],
    facts: [
      ["Type", "Full-Stack Web Application"],
      ["Focus", "Adversarial Search & Reinforcement Learning"],
    ],
    description: [
      "Botfish is a full-stack chess application built with Next.js, TypeScript, Java 21, and Spring Boot. It features a custom chess engine exposed through REST APIs, interactive position analysis, and real-time search telemetry.",
      "The engine uses iterative deepening, alpha-beta pruning, and transposition caching to perform adversarial search. A self-play reinforcement learning pipeline trains a position evaluation model using 11 chess features.",
    ],
    gallery: [
      screenshot(botfishAnalysisImage, "Botfish chessboard with position evaluation history and feature contributions"),
      screenshot(botfishEngineImage, "Botfish engine search telemetry showing depth, nodes searched, alpha-beta cutoffs, and transposition hits"),
      screenshot(botfishHowItWorksImage, "Botfish How it works page demonstrating the 11 board features on an interactive middlegame position"),
    ],
    url: "https://botfish.vercel.app/",
  },
  {
    slug: "atlas",
    name: "Atlas",
    subtitle: "AI-Powered Data Center Site Selection",
    summary: "AI-powered data center site selection platform with an interactive 3D map of Massachusetts to evaluate power infrastructure, land availability, construction costs, and environmental impact.",
    featuredSubtitle: "Data Center Site Selection Platform",
    featuredSummary: "Data center site selection platform with an interactive 3D map of Massachusetts integrated with ClaudeAPI to evaluate power infrastructure, land availability, construction costs, and environmental impact.",
    featuredAlt: "Atlas Massachusetts data center site suitability map",
    preview: screenshot(atlasPreviewImage, "Atlas statewide Massachusetts site suitability map with ranked sites and the site inspector panel"),
    tags: ["Next.js", "TypeScript", "Python", "MapLibre", "deck.gl", "Claude API", "AWS Bedrock"],
    facts: [
      ["Type", "Full-Stack Web Application"],
      ["Focus", "Geospatial Analysis & AI-Assisted Site Selection"],
    ],
    description: [
      "Atlas is an AI-powered data center site selection platform built with Next.js, TypeScript, Python, MapLibre, and deck.gl. Its interactive 3D map of Massachusetts helps users evaluate potential sites based on power infrastructure, land availability, construction costs, and environmental impact.",
      "The platform integrates geospatial and environmental datasets with the Claude API through AWS Bedrock to compare locations, assess infrastructure feasibility and community impact, and recommend optimal sites for data center development.",
    ],
    gallery: [
      screenshot(atlasPreviewImage, "Atlas statewide Massachusetts site suitability map with ranked sites and example site scores"),
      screenshot(atlasOverviewImage, "Atlas statewide Massachusetts suitability map with ranked screening cells and a suitability legend"),
    ],
    url: "https://atlasappai.vercel.app/",
  },
  {
    slug: "matchiq",
    name: "MatchIQ",
    subtitle: "Sports Prediction Web App",
    summary: "Full-stack sports prediction app combining Elo ratings, expected goals (xG), Poisson models, and Monte Carlo simulations, with a historical match data pipeline and a personal betting profit tracker.",
    preview: screenshot(matchiq1Image, "MatchIQ match prediction form and win probabilities for Arsenal versus Liverpool"),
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
    gallery: [
      screenshot(matchiq1Image, "MatchIQ match prediction form and win probabilities for Arsenal versus Liverpool"),
      screenshot(matchiqResultsImage, "MatchIQ scoreline probability matrix with expected goals and match outcome probabilities"),
      screenshot(matchiqComparisonImage, "MatchIQ team statistics comparison with Elo ratings, recent form, and predicted scorelines"),
      screenshot(matchiqHowItWorksImage, "MatchIQ How it works page explaining Elo ratings, attack and defense strength, and expected goals"),
    ],
    url: "https://officialmatchiq.vercel.app/",
  },
  {
    slug: "filmflow",
    name: "FilmFlow",
    subtitle: "Web Movie App",
    detailSubtitle: "Movie Discovery App",
    summary: "Responsive web app to browse, search, and save your favorite films.",
    preview: screenshot(filmflow1Image, "FilmFlow homepage with its movie discovery banner and trending film posters"),
    tags: ["React/Nextjs", "TypeScript", "TMDB API", "Google Auth", "MongoDB"],
    detailTags: ["React/Nextjs", "TypeScript", "TMDB API", "Google Auth", "MongoDB", "Tailwind CSS"],
    facts: [
      ["Created By", "Jude Hosmer & Ron Bajrami"],
      ["Date", "2025"],
      ["Type", "Final Project"],
      ["Categories", "Web Application"],
    ],
    description: ["FilmFlow is a responsive movie discovery app built with React/Next.js and Tailwind for my CS391 Final Project at Boston University. It uses the TMDB API to power search, trending films and user watchlists, with Google Authentication for secure user accounts and MongoDB for data storage. Interface is optimized for both desktop and mobile users allowing them to easily browse, search, and save their favorite movies."],
    gallery: [
      screenshot(filmflow1Image, "FilmFlow homepage with its movie discovery banner and trending film posters"),
      screenshot(filmflowSearchImage, "FilmFlow movie search results for Dune with posters, ratings, and descriptions"),
      screenshot(filmflowDetailImage, "FilmFlow detail page for Dune Part Two with its poster, synopsis, rating, and cast navigation"),
    ],
    url: "https://fp-cs391.vercel.app/",
    archived: true,
  },
  {
    slug: "terrier-taste",
    name: "Terrier Taste",
    subtitle: "Hackathon Project",
    summary: "Discover top rated local restaurants through student reviews and filters.",
    preview: screenshot(terrierTaste1Image, "Terrier Taste homepage introducing the Boston University dining companion"),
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
      screenshot(terrierTaste1Image, "Terrier Taste homepage introducing the Boston University dining companion"),
      screenshot(terrierTaste5Image, "Terrier Taste restaurant search and price filters using the live site's sample data"),
      screenshot(terrierTaste2Image, "Earlier Terrier Taste restaurant explorer with interactive Boston map and review controls"),
      screenshot(terrierTaste3Image, "Earlier Terrier Taste signed-in dashboard with dining preferences and recent reviews"),
      screenshot(terrierTaste4Image, "Terrier Taste sign-in page"),
    ],
    url: "https://terrier-taste-hackathon.vercel.app/",
    archived: true,
  },
  {
    slug: "mobile-movie-app",
    name: "Mobile Movie App",
    summary: "Mobile app for exploring and rating trending movies.",
    preview: screenshot(tapin1Image, "Mobile Movie App preview"),
    tags: ["React Native", "NativeWind", "API", "Git/GitHub", "TypeScript"],
    detailTags: ["React Native", "Tailwind", "Expo", "API", "Appwrite", "Git/GitHub", "Mobile App"],
    facts: [
      ["Created By", "Jude Hosmer"],
      ["Date", "2025"],
      ["Type", "Personal Project"],
      ["Categories", "Mobile App Development"],
    ],
    description: ["Mobile app for exploring and rating trending movies, built with React Native, Tailwind, JSX, and Expo, using NativeWind for styling and Appwrite for backend hosting and API integration."],
    gallery: [screenshot(tapin2Image, "Mobile Movie App Screenshot 2")],
    galleryStyle: "portrait",
    url: "https://google.com",
    archived: true,
  },
];

export const currentProjects = projects.filter((project) => !project.archived);
export const olderProjects = projects.filter((project) => project.archived);
