import { projects } from "@/lib/constants";
import ProjectCard from "../ui/ProjectCard";

const Projects = () => {
  return (
    <section className="section page-gutters" id="work">
      <div className="page-container">
        <div className="items-center justify-between gap-6 md:grid md:grid-cols-3">
          <div className="flex flex-col gap-6 md:col-span-2">
            <span className="section-subheader">Selected engineering work</span>
            <h2 className="section-header">Projects, measured by outcome</h2>
          </div>
          <p>
            Each case shows the problem, the architecture choice and the result. Replace the
            placeholders with your own projects.
          </p>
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
