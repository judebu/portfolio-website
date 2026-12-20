import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import atlasPreviewImage from "../../public/images/atlas-preview.png";
import { CopyEmailButton } from "@/components/copy-email-button";
import { HeroField } from "@/components/hero-field";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { AnimatedGroup } from "@/components/motion-primitives/animated-group";
import { InView } from "@/components/motion-primitives/in-view";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { FeaturedProjectRow } from "@/components/featured-project-row";
import { TypingRole } from "@/components/typing-role";
import { ArrowUpRight, ExternalLink, lead, outlineButton, primaryButton, sectionTitle, shell, textLink } from "@/components/ui";
import { experience } from "@/content/experience";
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
    images: [{ url: atlasPreviewImage.src, alt: "Atlas Massachusetts data center site suitability map" }],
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
            className="grid size-11 place-items-center rounded-control border border-transparent transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <Image src={icon} alt={name} width={18} height={18} className={`object-contain ${name === "GitHub" ? "dark:invert" : ""}`} />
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
        <DotPattern
          width={24}
          height={24}
          cr={1}
          className="-z-20 fill-ink/[0.06] [mask-image:radial-gradient(ellipse_at_50%_40%,black_25%,transparent_78%)]"
        />
        <div className={`${shell} grid items-end gap-[clamp(24px,4vw,48px)] pt-[clamp(56px,8vw,120px)] pb-[clamp(48px,6vw,88px)] nav:grid-cols-[minmax(0,1fr)_minmax(225px,270px)]`}>
          <div>
            <p className="text-[15px] text-muted">Hi I&apos;m <TypingRole /></p>

            <TextEffect
              id="intro-title"
              as="h1"
              per="word"
              preset="fade-in-blur"
              delay={0.08}
              speedReveal={1.2}
              className="mt-1.5 mb-5 text-[clamp(46px,8.2vw,120px)] leading-[1.07] font-semibold tracking-[-.084em]"
            >
              {siteName}
            </TextEffect>

            <TextEffect
              as="p"
              per="word"
              preset="fade-in-blur"
              delay={0.2}
              speedReveal={1.8}
              className={lead}
            >
              Senior at Boston University majoring in computer science and economics.
            </TextEffect>

            <AnimatedGroup immediate delay={0.3} stagger={0.06} y={8} className="mt-7 flex flex-wrap items-center gap-3">
              <InteractiveHoverButton href="/projects">View Projects</InteractiveHoverButton>
              <Link href="/contact" className={`${outlineButton} group`}>
                <span>Contact</span>
                <span className="inline-flex transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
                  <ArrowUpRight />
                </span>
              </Link>
            </AnimatedGroup>
          </div>
          <Availability />
        </div>
        <HeroField />
      </section>

      <section aria-labelledby="featured-title" className={`${shell} border-t border-line pt-[26px] pb-16`}>
        <InView>
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
            <h2 id="featured-title" className={sectionTitle}>Featured Projects</h2>
            <Link href="/projects" className={`${textLink} group`}>
              View All Projects<span aria-hidden="true" className="ms-[.45em] inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none">↗</span>
            </Link>
          </div>
        </InView>
        <AnimatedGroup stagger={0.09} className="border-b border-line">
          {currentProjects.map((project, index) => (
            <FeaturedProjectRow
              key={project.slug}
              project={project}
              index={index}
              reversed={index % 2 === 1}
              priority={index === 0}
              beam={index === 0}
            />
          ))}
        </AnimatedGroup>
        <InView delay={0.08} className="mt-8 flex">
          <ExternalLink href={profiles.gitHub} className={`${outlineButton} group`}>
            <Image src="/images/github-mark.svg" alt="" width={18} height={18} className="object-contain transition-transform duration-200 group-hover:scale-110 dark:invert motion-reduce:transition-none" />
            <span>View My GitHub</span>
          </ExternalLink>
        </InView>
      </section>

      {/* Experience Snapshot */}
      <section aria-labelledby="home-experience-title" className={`${shell} border-t border-line py-[clamp(48px,6vw,84px)]`}>
        <InView>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div className="space-y-2">
              <p className="font-mono text-[11.5px] font-medium tracking-[0.06em] uppercase text-muted">
                <span className="text-accent">02</span>
                <span aria-hidden="true" className="mx-2 text-line-strong">/</span>
                <span>Background</span>
              </p>
              <h2 id="home-experience-title" className={sectionTitle}>Experience</h2>
            </div>
            <Link href="/experience" className={`${textLink} group`}>
              Full experience &amp; skills<span aria-hidden="true" className="ms-[.45em] inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">↗</span>
            </Link>
          </div>
        </InView>
        <AnimatedGroup stagger={0.07} className="border-b border-line">
          {experience.map((item) => (
            <div
              key={item.organization}
              className="grid gap-3 border-t border-line py-6 wide:grid-cols-[minmax(190px,0.8fr)_minmax(0,2fr)] wide:gap-12"
            >
              <div className="space-y-1">
                <p className="text-[13px] text-muted tabular-nums">
                  <time dateTime={item.start.date}>{item.start.label}</time> – <time dateTime={item.end.date}>{item.end.label}</time>
                </p>
                <p className="text-[14px] font-medium text-accent">{item.organization}</p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-[18px] leading-[1.35] font-semibold tracking-[-.025em] text-ink">
                  {item.title}
                </h3>
                <p className="max-w-[64ch] text-[14.5px] leading-[1.6] text-muted">
                  {item.summary}
                </p>
                <ul
                  role="list"
                  className="pt-1 font-mono text-[11px] leading-[1.65] text-ink-subtle"
                >
                  {item.technologies.map((tech, techIdx) => (
                    <li key={tech} className="inline">
                      {tech}
                      {techIdx < item.technologies.length - 1 && (
                        <>
                          {"\u00a0"}
                          <span aria-hidden="true" className="px-1 text-line-strong">
                            ·
                          </span>{" "}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </AnimatedGroup>
      </section>

      {/* Contact Closing Section */}
      <section aria-labelledby="home-contact-title" className={`${shell} border-t border-line py-[clamp(56px,8vw,108px)]`}>
        <InView>
          <div className="grid gap-8 wide:grid-cols-12 wide:items-end">
            <div className="space-y-4 wide:col-span-7">
              <p className="font-mono text-[11.5px] font-medium tracking-[0.06em] uppercase text-muted">
                <span className="text-accent">03</span>
                <span aria-hidden="true" className="mx-2 text-line-strong">/</span>
                <span>Contact</span>
              </p>
              <h2
                id="home-contact-title"
                className="text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-.05em] text-ink"
              >
                Feel free to contact me for opportunities..
              </h2>
              <p className="max-w-[50ch] text-[15.5px] leading-[1.6] text-muted">
                Graduating from Boston University in May 2027 and looking for full-time software engineering roles across full-stack, frontend, backend, and AI.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 wide:col-span-5 wide:justify-end">
              <CopyEmailButton
                showEmail
                variant="primary"
                className={`${primaryButton} whitespace-nowrap`}
              />
              <Link href="/contact" className={`${outlineButton} group whitespace-nowrap`}>
                <span>Send a message</span>
                <span
                  aria-hidden="true"
                  className="inline-flex text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink motion-reduce:transition-none"
                >
                  <ArrowUpRight />
                </span>
              </Link>
            </div>
          </div>
        </InView>
      </section>
    </main>
  );
}
