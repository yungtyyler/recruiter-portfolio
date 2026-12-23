import { projects } from "@/lib/constants";
import ProjectCard from "../ui/ProjectCard";

const Projects = () => {
  return (
    <section className="section page-gutters" id="work">
      <div className="page-container">
        <div className="flex flex-col gap-6">
          <span className="section-subheader">Selected engineering work</span>
          <h2 className="section-header">Projects, measured by outcome</h2>
        </div>

        <div className="project-cards__container">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
