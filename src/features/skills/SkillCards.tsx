import { skills } from "@/data/skills";
import { TechLogo } from "@/components/ui";

export default function SkillCards({
  limit = skills.length,
}: {
  limit?: number;
}) {
  return (
    <div className="grid">
      {skills.slice(0, limit).map(([name, technologies], index) => (
        <article
          key={name}
          className="card relative flex h-full flex-col overflow-hidden border-t-[6px]! border-t-[#EB2E33]!"
        >
          {/* Card Number */}
          <div className="number text-[#EB2E33]!">
            {String(index + 1).padStart(2, "0")}
          </div>

          {/* Card Title */}
          <h3 className="mb-4!">
            {name}
          </h3>

          {/* Divider */}
          <div className="mb-5 h-px w-full bg-[#EB2E33]/15" />

          {/* Technology Stack */}
          <div className="flex flex-wrap content-start items-start gap-2">
            {technologies.split(",").map((technology) => {
              const techName = technology.trim();

              return (
                <span
                  key={techName}
                  className="
                    tag inline-flex! h-10! w-fit!
                    shrink-0 items-center gap-2
                    whitespace-nowrap
                    rounded-lg!
                    px-3! py-2!
                    transition-all duration-200
                    hover:border-[#EB2E33]/30!
                    hover:bg-[#EB2E33]/5!
                  "
                >
                  <TechLogo name={techName} />

                  {techName}
                </span>
              );
            })}
          </div>
        </article>
      ))}
    </div>
  );
}