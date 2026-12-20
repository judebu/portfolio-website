import { FeaturedProjectRow } from "@/components/featured-project-row";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { ProjectIndex } from "@/components/project-index";
import { innerPage, pageTitle } from "@/components/ui";
import { currentProjects, olderProjects } from "@/content/projects";
import { pageMetadata } from "@/content/site";

export const metadata = pageMetadata("Projects", "Explore Jude Hosmer’s software projects, including Botfish, Atlas, MatchIQ, FilmFlow, Terrier Taste, and Mobile Movie App.", "/projects", {
  url: currentProjects[0].preview.src,
  alt: currentProjects[0].preview.alt,
});

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className={innerPage}>
      <BlurFade>
        <h1 className={`mb-9 ${pageTitle}`}>My Projects</h1>
      </BlurFade>
      <ProjectIndex
        current={currentProjects.map((project, index) => (
          <FeaturedProjectRow
            key={project.slug}
            project={project}
            index={index}
            reversed={index % 2 === 1}
            priority={index === 0}
            featured={false}
            headingLevel="h2"
          />
        ))}
        older={olderProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      />
    </main>
  );
}
