import TrackedLink from "@/components/ui/TrackedLink";
import type { Project } from "@/lib/types";
import { ArrowUpRight } from "lucide-react";
import ThemedImage from "@/components/ui/ThemedImage";

const ProjectCard = (project: Project) => {
  const {
    title,
    projectType,
    description,
    architecture,
    imageUrl,
    problem,
    technologyUsed,
    liveLink,
    githubLink,
  } = project;

  return (
    <div className="project-cards__card">
      {/* Image */}
      <div className="project-cards__image-container">
        <ThemedImage
          alt={`${title} illustration`}
          src={imageUrl}
          width={320}
          height={176}
          className="h-auto w-full"
        />
      </div>

      {/* Introduction */}
      <div className="project-cards__intro">
        <span className="project-cards__subheader">{projectType}</span>

        <h3 className="project-cards__title">{title}</h3>

        <p className="project-cards__description">{description}</p>
      </div>

      {/* Problem */}
      <div className="project-cards__project-bg-container">
        <p className="project-cards__project-bg-name md:col-span-3">Problem</p>

        <p className="md:col-span-5">{problem}</p>
      </div>

      {/* Architecture */}
      <div className="project-cards__project-bg-container">
        <p className="project-cards__project-bg-name md:col-span-3">Architecture</p>

        <p className="md:col-span-5">{architecture}</p>
      </div>

      {/* Technologies */}
      <div className="project-cards__technologies">
        {technologyUsed.map((tech) => (
          <span key={tech} className="project-cards__tech-item">
            {tech}
          </span>
        ))}
      </div>

      {/* Live Links */}
      <div className="project-cards__links">
        {liveLink && (
          <TrackedLink
            placement="projects"
            project={title}
            eventName="project_click"
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-button text-accent hover:text-accent-hover"
          >
            View Project
            <ArrowUpRight size={18} aria-hidden="true" />
          </TrackedLink>
        )}

        {githubLink && (
          <TrackedLink
            placement="projects"
            project={title}
            eventName="github_click"
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-button text-secondary-text hover:text-primary-text"
          >
            GitHub
            <ArrowUpRight size={18} aria-hidden="true" />
          </TrackedLink>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
