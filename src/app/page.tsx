import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroField } from "@/components/hero-field";
import { ProjectCard } from "@/components/project-card";
import { TypingRole } from "@/components/typing-role";
import { ArrowUpRight, ExternalLink, lead, outlineButton, primaryButton, projectGap, sectionTitle, shell, textLink } from "@/components/ui";
import { currentProjects } from "@/content/projects";
import { profiles, siteDescription, siteName } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} | Portfolio`,
    description: siteDescription,
    url: "/",
    images: [{ url: "/images/atlas-preview.png", alt: "Atlas Massachusetts data center site suitability map" }],
  },
};

const socialLinks = [
  { name: "LinkedIn", href: profiles.linkedIn, icon: "/images/linkedin-svgrepo-com.svg" },
  { name: "GitHub", href: profiles.gitHub, icon: "/images/github-mark.svg" },
  { name: "Email", href: `mailto:${profiles.email}`, icon: "/images/Gmail_icon_(2020).svg" },
];

function Availability() {
  return (
    <aside className="border-s border-line ps-4 pt-1.5 nav:ps-6">
      <p className="text-[14px] font-medium text-accent">Open to new grad roles and internships</p>
      <p className="mt-[7px] text-[13px] text-muted">Boston University <time dateTime="2027-05">May 2027</time></p>
      <div className="mt-3 -ms-1.5 flex gap-1.5">
        {socialLinks.map(({ name, href, icon }) => (
          <a
            key={name}
            href={href}
            title={name}
            target={name === "Email" ? undefined : "_blank"}
            rel={name === "Email" ? undefined : "noopener noreferrer"}
            className="grid size-11 place-items-center rounded-control border border-transparent transition-colors hover:border-accent hover:bg-surface motion-reduce:transition-none"
          >
            <Image src={icon} alt={name} width={18} height={18} className={`object-contain ${name === "GitHub" ? "invert" : ""}`} />
          </a>
        ))}
      </div>
    </aside>
  );
}

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section aria-labelledby="intro-title" className="relative isolate overflow-hidden">
        <div className={`${shell} grid items-end gap-[clamp(24px,4vw,48px)] pt-[clamp(56px,8vw,120px)] pb-[clamp(48px,6vw,88px)] nav:grid-cols-[minmax(0,1fr)_minmax(225px,270px)]`}>
          <div>
            <p className="text-[15px] text-muted">Hi I&apos;m <TypingRole /></p>
            <h1 id="intro-title" className="mt-1.5 mb-5 text-[clamp(46px,8.2vw,120px)] leading-[1.07] font-semibold tracking-[-.084em]">{siteName}</h1>
            <p className={lead}>Senior at Boston University majoring in computer science and economics.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/projects" className={primaryButton}>View Projects</Link>
              <Link href="/contact" className={outlineButton}>Contact <ArrowUpRight /></Link>
            </div>
          </div>
          <Availability />
        </div>
        <HeroField />
      </section>

      <section aria-labelledby="featured-title" className={`${shell} border-t border-line pt-[26px] pb-16`}>
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
          <h2 id="featured-title" className={sectionTitle}>Featured Projects</h2>
          <Link href="/projects" className={`${textLink} group`}>
            View All Projects<span aria-hidden="true" className="ms-[.45em] inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none">↗</span>
          </Link>
        </div>
        <div className={`grid nav:grid-cols-2 ${projectGap}`}>
          {currentProjects.map((project) => <ProjectCard key={project.slug} project={project} featured />)}
        </div>
        <div className="mt-8 flex">
          <ExternalLink href={profiles.gitHub} className={outlineButton}>
            <Image src="/images/github-mark.svg" alt="" width={18} height={18} className="object-contain invert" />
            View My GitHub
          </ExternalLink>
        </div>
      </section>
    </main>
  );
}
