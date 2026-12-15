import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ProjectTitle, Tags, projectDescription, projectTitle } from "./ui";

export function ProjectCard({ project, featured = false, priority = false }: { project: Project; featured?: boolean; priority?: boolean }) {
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
      <div className="relative aspect-[1.97] overflow-hidden rounded-control border border-line bg-surface transition-colors group-hover:border-accent group-focus-within:border-accent motion-reduce:transition-none">
        <Image
          src={project.preview.src}
          alt={alt}
          fill
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className="object-cover object-top"
        />
      </div>
      <div className={`grid gap-2 pt-3.5 ${featured ? "" : "pb-1"}`}>
        <Heading className={`${projectTitle} group-hover:text-accent group-focus-within:text-accent`}>
          <Link
            id={featured ? undefined : project.slug}
            href={featured ? "/projects" : `/projects/${project.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            <ProjectTitle name={project.name} subtitle={subtitle} />
          </Link>
        </Heading>
        <p className={projectDescription}>{description}</p>
        <Tags items={project.tags} />
      </div>
    </article>
  );
}
