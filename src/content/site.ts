import type { Metadata } from "next";

export const siteName = "Jude Hosmer";
export const siteUrl = "https://judehosmer.vercel.app";
export const siteDescription = "Jude Hosmer’s portfolio, featuring software projects and experience in computer science and economics at Boston University.";

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
] as const;

export const profiles = {
  linkedIn: "https://linkedin.com/in/judehosmer",
  gitHub: "https://github.com/judebu",
  email: "hosmerjude@gmail.com",
};

export function pageMetadata(title: string, description: string, path: string, image?: { url: string; alt: string }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      title: `${title} | ${siteName}`,
      description,
      url: path,
      ...(image && { images: [image] }),
    },
  } satisfies Metadata;
}
