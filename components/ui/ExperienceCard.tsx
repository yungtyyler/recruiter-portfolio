import type { Job } from "@/lib/types";

const ExperienceCard = ({ jobs }: { jobs: Job[] }) => {
  return (
    <div className="experience-card__container md:col-span-4">
      <span className="font-mono font-thin text-secondary-text uppercase">Timeline</span>
      <h3 className="mt-4 mb-6 text-3xl font-extrabold">Engineering Roles</h3>

      <ul className="experience-card__list">
        {jobs.map(({ company, description, fromDate, title, toDate }) => (
          <li className="experience-card__list-item" key={title}>
            <p className="font-mono font-thin text-accent uppercase">
              {fromDate} - {toDate}
            </p>
            <h4 className="text-2xl font-bold">{title}</h4>
            <p className="text-secondary-text">
              <span className="font-bold">{company}</span> • {description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceCard;
