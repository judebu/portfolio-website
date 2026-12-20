import Link from "next/link";
import { notFound } from "next/navigation";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MorphingImageDialog } from "@/components/motion-primitives/morphing-dialog";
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
    <main id="main-content" tabIndex={-1} className={innerPage}>
      <BlurFade>
        <header className="mb-8 grid items-end gap-5 border-b border-line pb-6 compact:grid-cols-[minmax(0,1fr)_auto]">
          <Link href={`/projects#${project.slug}`} scroll={false} className={`${outlineButton} group col-span-full justify-self-start`} aria-label="Back to projects">
            <span aria-hidden="true" className="inline-block transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transition-none">←</span> Back
          </Link>
          <ProjectHeading className="max-w-[24ch] text-[clamp(32px,4.6vw,58px)] leading-[1.1] font-semibold tracking-[-.065em]">
            <ProjectTitle name={project.name} subtitle={project.detailSubtitle ?? project.subtitle} />
          </ProjectHeading>
          <ExternalLink href={project.url} className={`${primaryButton} max-compact:justify-self-start`}>View Project</ExternalLink>
        </header>
      </BlurFade>

      <BlurFade delay={0.07} className="grid items-start gap-[clamp(24px,5vw,64px)] wide:grid-cols-2">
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
          <div className="grid min-w-0 gap-2">
            <MorphingImageDialog
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={portrait ? "300px" : "(max-width: 800px) 90vw, (max-width: 1290px) 43vw, 550px"}
              className={portrait ? "w-[min(100%,300px)]" : "w-full"}
              caption={`${project.name} — ${image.alt}`}
            />
            <ExternalLink href={project.url} className={`${textLink} group w-fit hover:underline`}>
              View the full project here<span aria-hidden="true" className="ms-1 inline-block text-[10px] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">↗</span>
            </ExternalLink>
          </div>
        )}
      </BlurFade>
    </main>
  );
}
