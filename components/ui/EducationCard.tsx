import type { Degree } from "@/lib/types";
import Image from "next/image";

const EducationCard = ({ degrees }: { degrees: Degree[] }) => {
  return (
    <div className="experience-card__container md:col-span-3">
      <h3 className="font-mono font-thin text-secondary-text uppercase">Education</h3>
      <ul className="space-y-4">
        {degrees.map(({ concentration, graduationYear, level, university, graduated, logo }) => (
          <li key={university}>
            <div className="mb-4 flex items-center gap-2 border-b border-border">
              {logo && (
                <Image
                  alt={`${logo} logo`}
                  src={logo}
                  width={50}
                  height={50}
                  className="h-full w-full max-w-12.5 rounded-xl bg-white object-cover p-2"
                />
              )}
              <h4 className="mt-4 mb-6 text-2xl font-extrabold">
                {level} {concentration}
              </h4>
            </div>

            {graduated ? (
              <span className="rounded-full border border-green-700 bg-green-700/10 px-2 py-1 text-green-700">
                Complete
              </span>
            ) : (
              <span className="rounded-full border border-accent bg-accent/10 px-2 py-1 text-accent">
                In Progress
              </span>
            )}

            <ul className="mt-4 flex flex-col gap-4">
              <li className="flex items-center justify-between gap-4">
                <p className="text-secondary-text">Institution</p>
                <p className="text-right">{university}</p>
              </li>
              <li className="flex items-center justify-between gap-4">
                <p className="text-secondary-text">{graduated ? "Graduated" : "Expected"}</p>
                <p className="text-right">{graduationYear}</p>
              </li>
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EducationCard;
