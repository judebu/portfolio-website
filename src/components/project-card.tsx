import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { BorderBeam } from "./magicui/border-beam";
import { MagicCard } from "./magicui/magic-card";
import { ProjectTitle, Tags, projectDescription, projectTitle } from "./ui";

export function ProjectCard({
  project,
  featured = false,
  priority = false,
  beam = false,
}: {
  project: Project;
  featured?: boolean;
  priority?: boolean;
  beam?: boolean;
}) {
  const Heading = featured ? "h3" : "h2";
  const subtitle = featured ? project.featuredSubtitle ?? project.subtitle : project.subtitle;
  const description = featured ? project.featuredSummary ?? project.summary : project.summary;
  const alt = featured ? project.featuredAlt ?? project.preview.alt : project.preview.alt;
  const oneColumn = featured ? 700 : 520;
  const sizes = project.archived
    ? "(max-width: 520px) 90vw, (max-width: 800px) 44vw, (max-width: 1290px) 29vw, 365px"
    : `(max-width: ${oneColumn}px) 90vw, (max-width: 1290px) 44vw, 565px`;

  return (
    <article className="group relative min-w-0 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-[5px] has-[a:focus-visible]:outline-accent">
      <MagicCard
        gradientSize={280}
        gradientOpacity={0.14}
        className="relative aspect-[1.97] rounded-control border border-line bg-surface transition-colors duration-200 group-hover:border-accent/60 group-focus-within:border-accent motion-reduce:transition-none"
      >
        <Image
          src={project.preview.src}
          alt={alt}
          fill
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className="object-cover object-top transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        {beam && <BorderBeam size={110} duration={9} borderWidth={1.2} />}
      </MagicCard>
      <div className={`grid gap-2 pt-3.5 ${featured ? "" : "pb-1"}`}>
        <Heading className={`${projectTitle} flex items-baseline justify-between gap-2 transition-colors duration-150 group-hover:text-accent group-focus-within:text-accent`}>
          <Link
            id={featured ? undefined : project.slug}
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            <ProjectTitle name={project.name} subtitle={subtitle} />
          </Link>
          <span
            aria-hidden="true"
            className="shrink-0 text-[13px] text-muted opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-hover:opacity-100 motion-reduce:transition-none"
          >
            ↗
          </span>
        </Heading>
        <p className={projectDescription}>{description}</p>
        <Tags items={project.tags} />
      </div>
    </article>
  );
}
