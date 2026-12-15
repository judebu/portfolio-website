import { ProjectCard } from "@/components/project-card";
import { ProjectIndex } from "@/components/project-index";
import { innerPage, pageTitle } from "@/components/ui";
import { currentProjects, olderProjects } from "@/content/projects";
import { pageMetadata } from "@/content/site";

export const metadata = pageMetadata("Projects", "Explore Jude Hosmer’s software projects, including Atlas, MatchIQ, FilmFlow, Terrier Taste, and Mobile Movie App.", "/projects", {
  url: currentProjects[0].preview.src,
  alt: currentProjects[0].preview.alt,
});

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className={innerPage}>
      <h1 className={`mb-9 ${pageTitle}`}>My Projects</h1>
      <ProjectIndex
        current={currentProjects.map((project, index) => <ProjectCard key={project.slug} project={project} priority={index === 0} />)}
        older={olderProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      />
    </main>
  );
}
