import { degrees, jobs } from "@/lib/constants";
import ExperienceCard from "../ui/ExperienceCard";
import EducationCard from "../ui/EducationCard";

const Experience = () => {
  return (
    <section className="section page-gutters" id="experience">
      <div className="page-container">
        <div className="flex flex-col gap-6">
          <span className="section-subheader">Experience and foundation</span>
          <h2 className="section-header">Where I build my skills</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-7">
          <ExperienceCard jobs={jobs} />
          <EducationCard degrees={degrees} />
        </div>
      </div>
    </section>
  );
};

export default Experience;
