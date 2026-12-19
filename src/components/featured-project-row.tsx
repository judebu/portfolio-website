import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { BorderBeam } from "./magicui/border-beam";
import { MagicCard } from "./magicui/magic-card";
import { ArrowUpRight, ExternalLink, Tags, outlineButton, primaryButton } from "./ui";

export function FeaturedProjectRow({
  project,
  index,
  reversed = false,
  priority = false,
  beam = false,
  featured = true,
  headingLevel = "h3",
}: {
  project: Project;
  index: number;
  reversed?: boolean;
  priority?: boolean;
  beam?: boolean;
  featured?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const numberLabel = String(index + 1).padStart(2, "0");
  const subtitle = featured ? project.featuredSubtitle ?? project.subtitle : project.subtitle;
  const description = featured ? project.featuredSummary ?? project.summary : project.summary;
  const alt = featured ? project.featuredAlt ?? project.preview.alt : project.preview.alt;
  const detailHref = `/projects/${project.slug}` as const;

  return (
    <article className="group grid gap-7 border-t border-line py-10 wide:grid-cols-12 wide:items-center wide:gap-12 wide:py-14">
      {/* Large uncropped project screenshot */}
      <div className={`min-w-0 wide:col-span-7 ${reversed ? "wide:order-2" : ""}`}>
        <Link
          href={detailHref}
          aria-label={`View ${project.name} project`}
          className="block rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <MagicCard
            gradientSize={320}
            gradientOpacity={0.14}
            className="relative rounded-control border border-line bg-surface transition-colors duration-200 group-hover:border-accent/60 group-focus-within:border-accent motion-reduce:transition-none"
          >
            <div
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: `${project.preview.width} / ${project.preview.height}` }}
            >
              <Image
                src={project.preview.src}
                alt={alt}
                fill
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : undefined}
                sizes="(max-width: 800px) 92vw, (max-width: 1290px) 54vw, 660px"
                className="object-cover object-top transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.025] motion-reduce:transition-none"
              />
            </div>
            {beam && <BorderBeam size={115} duration={9} borderWidth={1.2} />}
          </MagicCard>
        </Link>
      </div>

      {/* Original project details column */}
      <div className={`flex min-w-0 flex-col gap-4 wide:col-span-5 ${reversed ? "wide:order-1" : ""}`}>
        <p className="font-mono text-[11.5px] font-medium tracking-[0.06em] uppercase text-muted">
          <span className="text-accent">{numberLabel}</span>
          {subtitle && (
            <>
              <span aria-hidden="true" className="mx-2 text-line-strong">/</span>
              <span>{subtitle}</span>
            </>
          )}
        </p>

        <Heading className="text-[clamp(1.7rem,3vw,2.25rem)] leading-[1.12] font-semibold tracking-[-.04em] text-ink transition-colors duration-150 group-hover:text-accent">
          <Link id={featured ? undefined : project.slug} href={detailHref} className="focus-visible:outline-offset-4">
            {project.name}
          </Link>
        </Heading>

        <p className="text-[15px] leading-[1.65] text-muted">{description}</p>

        <div className="pt-0.5">
          <Tags items={project.tags} />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link href={detailHref} className={`${primaryButton} group/cta`}>
            <span>View Project</span>
            <span
              aria-hidden="true"
              className="inline-flex transition-transform duration-150 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 motion-reduce:transition-none"
            >
              <ArrowUpRight />
            </span>
          </Link>
          <ExternalLink href={project.url} className={`${outlineButton} group/live`}>
            <span>Live Site</span>
            <span
              aria-hidden="true"
              className="inline-flex text-muted transition-transform duration-150 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5 group-hover/live:text-ink motion-reduce:transition-none"
            >
              <ArrowUpRight />
            </span>
          </ExternalLink>
        </div>
      </div>
    </article>
  );
}
