import Image from "next/image";

import { jobs } from "@/data/jobs";
import { TechLogo } from "@/components/ui";

interface JobCardsProps {
  limit?: number;
}

export default function JobCards({
  limit = jobs.length,
}: JobCardsProps) {
  return (
    <div className="career-list">
      {jobs.slice(0, limit).map((job) => (
        <article className="career-company" key={job.id}>
          {/* Company Header */}
          <div className="company-heading">
            {/* Company Logo */}
            {/* Company Logo */}
            <div
              className={`
    flex size-20 shrink-0
    items-center justify-center
    overflow-hidden rounded-xl
    md:size-24
    ${job.logo
                  ? "border border-[#2C99D6]/15 bg-white p-2"
                  : "bg-[#2C99D6]"
                }
  `}
            >
              {job.logo ? (
                <Image
                  src={job.logo}
                  alt={`${job.company} logo`}
                  width={96}
                  height={96}
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="text-2xl font-bold text-white!">
                  {job.initials}
                </span>
              )}
            </div>

            {/* Company Information */}
            <div className="flex min-w-0 flex-col gap-1">
              <h3 className="m-0!">
                {job.company}
              </h3>

              {job.jobsite && (
                <p className="m-0! font-medium text-[#EB2E33]!">
                  {job.jobsite}
                </p>
              )}

              <p className="m-0! text-sm">
                {job.location}
              </p>
            </div>
          </div>

          {/* Company Header Divider */}
          <div className="my-5 h-px w-full bg-[#EB2E33]/15" />

          {/* Career Timeline */}
          <div className="role-track">
            {job.roles.map((role) => (
              <div className="career-role" key={role.id}>
                <span className="role-dot" />

                {/* Period */}
                <div className="eyebrow mb-2!">
                  {role.period}
                </div>

                {/* Position */}
                <h3 className="mb-3!">
                  {role.title}
                </h3>

                {/* Employment Status */}
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-[#EB2E33]/20 bg-[#EB2E33]/5 px-3 py-1.5 text-xs font-semibold text-[#C52227]!">
                    {role.employmentType}
                  </span>

                  {role.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700!">
                      <span className="size-1.5 rounded-full bg-emerald-500" />

                      Current Position
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="mb-3! leading-relaxed!">
                  {role.description}
                </p>

                {/* Responsibilities */}
                <ul className="my-3! list-disc! pl-5! marker:text-[#EB2E33]">
                  {role.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="mb-1! mt-0! p-0! text-sm leading-relaxed! text-[#475569]"
                    >
                      {responsibility}
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                {role.technologies.length > 0 && (
                  <div className="mt-5 border-t border-[#EB2E33]/10 pt-4">
                    <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Technology Stack
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {role.technologies.map((name) => (
                        <span
                          key={name}
                          className="
                            tag inline-flex! h-9! w-fit!
                            shrink-0 items-center gap-2
                            whitespace-nowrap rounded-lg!
                            px-3! py-1.5!
                            transition-all duration-200
                            hover:border-[#EB2E33]/30!
                            hover:bg-[#EB2E33]/5!
                          "
                        >
                          <TechLogo name={name} />

                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Company Photo Gallery */}
          {job.photos.length > 0 && (
            <details className="career-gallery">
              <summary>
                <span className="show-label">
                  Show photos
                </span>

                <span className="hide-label">
                  Hide photos
                </span>

                <span className="gallery-arrow">
                  ⌄
                </span>
              </summary>

              <div className="gallery-grid">
                {job.photos.map((photo) => (
                  <figure key={photo.src}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={600}
                      height={400}
                      className="h-auto w-full object-cover"
                    />

                    <figcaption>
                      {photo.alt}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </details>
          )}
        </article>
      ))}
    </div>
  );
}