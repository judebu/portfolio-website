import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCarousel } from "@/components/project-carousel";
import { ProjectHeading } from "@/components/project-heading";
import { ExternalLink, ProjectTitle, Tags, innerPage, outlineButton, primaryButton, textLink } from "@/components/ui";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const project = await getProject(params);
  const subtitle = project.detailSubtitle ?? project.subtitle;
  return pageMetadata(subtitle ? `${project.name} · ${subtitle}` : project.name, project.summary, `/projects/${project.slug}`, {
    url: project.preview.src,
    alt: project.preview.alt,
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = await getProject(params);
  const image = project.gallery[0];
  const portrait = project.galleryStyle === "portrait";

  return (
    <main id="main-content" tabIndex={-1} className={`${innerPage} motion-safe:animate-reveal`}>
      <header className="mb-8 grid items-end gap-5 border-b border-line pb-6 compact:grid-cols-[minmax(0,1fr)_auto]">
        <Link href={`/projects#${project.slug}`} scroll={false} className={`${outlineButton} col-span-full justify-self-start`} aria-label="Back to projects">← Back</Link>
        <ProjectHeading className="max-w-[24ch] text-[clamp(32px,4.6vw,58px)] leading-[1.1] font-semibold tracking-[-.065em]">
          <ProjectTitle name={project.name} subtitle={project.detailSubtitle ?? project.subtitle} />
        </ProjectHeading>
        <ExternalLink href={project.url} className={`${primaryButton} max-compact:justify-self-start`}>View Project</ExternalLink>
      </header>

      <div className="grid items-start gap-[clamp(24px,5vw,64px)] wide:grid-cols-2">
        <div className="grid min-w-0 gap-6">
          <dl className="grid gap-4 compact:grid-cols-2">
            {project.facts.map(([label, value]) => (
              <div key={label} className="min-w-0 border-b border-line pb-2.5">
                <dt className="mb-1 text-[12px] font-semibold text-accent">{label}:</dt>
                <dd className="text-[14px] [overflow-wrap:anywhere]">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="max-w-[65ch] space-y-3 text-muted">
            {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {project.highlights && (
              <ul className="list-disc space-y-1.5 ps-5">
                {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            )}
          </div>
          <Tags items={project.detailTags ?? project.tags} />
        </div>

        {project.gallery.length > 1 ? (
          <ProjectCarousel images={project.gallery} name={project.name} url={project.url} />
        ) : (
          <ExternalLink href={project.url} className="group grid min-w-0 gap-2">
            <Image
              {...image}
              sizes={portrait ? "280px" : "(max-width: 800px) 90vw, (max-width: 1290px) 43vw, 550px"}
              className={`h-auto max-h-[560px] rounded-control border border-line bg-surface object-contain transition-colors group-hover:border-accent group-focus-visible:border-accent motion-reduce:transition-none ${portrait ? "w-[min(100%,280px)]" : "w-full"}`}
            />
            <span className={`${textLink} w-fit group-hover:underline`}>View the full project here</span>
          </ExternalLink>
        )}
      </div>
    </main>
  );
}
