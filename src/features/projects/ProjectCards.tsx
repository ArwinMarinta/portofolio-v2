import Link from "next/link";
import Image from "next/image";

import {
  ArrowUpRight,
  Globe,
  Smartphone,
  Cpu,
  MonitorSmartphone,
  Network,
  Code2,
} from "lucide-react";

import { projects } from "@/data/projects";
import type { Project, ProjectPlatform } from "@/data/projects";

import { TechLogo } from "@/components/ui";

interface ProjectCardsProps {
  items?: Project[];
}

const platformIcons = {
  Web: Globe,
  Mobile: Smartphone,
  IoT: Cpu,
  "Web & Mobile": MonitorSmartphone,
  "Web & IoT": Network,
};

function getPlatformIcon(platform: ProjectPlatform) {
  return platformIcons[platform] || Code2;
}

const categoryStyles: Record<string, string> = {
  Professional:
    "border-blue-200 bg-blue-50 text-blue-700",

  Freelance:
    "border-purple-200 bg-purple-50 text-purple-700",

  Internship:
    "border-amber-200 bg-amber-50 text-amber-700",

  Personal:
    "border-emerald-200 bg-emerald-50 text-emerald-700",

  "Academic & Bootcamp":
    "border-slate-200 bg-slate-100 text-slate-600",
};

const statusStyles: Record<string, string> = {
  Active:
    "border-emerald-200 bg-emerald-50 text-emerald-700",

  Completed:
    "border-blue-200 bg-blue-50 text-blue-700",

  "In Development":
    "border-amber-200 bg-amber-50 text-amber-700",
};

export default function ProjectCards({
  items = projects,
}: ProjectCardsProps) {
  return (
    <div className="grid">
      {items.map((project) => {
        const PlatformIcon = getPlatformIcon(project.platform);

        const thumbnail =
          project.thumbnail || project.images[0];

        const visibleTechnologies =
          project.technologies.slice(0, 4);

        const remainingTechnologies =
          project.technologies.length -
          visibleTechnologies.length;

        return (
          <Link
            key={project.id}
            href={`/projects/${project.slug}`}
            className="
              card project group
              relative flex! h-full flex-col
              overflow-hidden
              border-t-[6px]!
              border-t-[#EB2E33]!
            "
          >
            {/* Project Thumbnail */}
            <div
              className="
                thumb relative
                flex! h-52! w-full
                shrink-0 items-center
                justify-center overflow-hidden
                bg-[#2C99D6]!
              "
            >
              {thumbnail ? (
                <Image
                  src={thumbnail}
                  alt={project.name}
                  fill
                  sizes="
                  (max-width: 768px) 100vw,
                  (max-width: 1024px) 50vw,
                  33vw
                "
                                className="
                  object-cover
                  transition-transform duration-500
                  group-hover:scale-105
                "
                />
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <PlatformIcon
                    size={56}
                    strokeWidth={1.4}
                    className="text-white!"
                  />

                  <span className="text-xs! font-semibold uppercase tracking-widest text-white/80!">
                    {project.platform}
                  </span>
                </div>
              )}

              {/* Platform Badge */}
              <div
                className="
                  absolute bottom-3 left-3
                  inline-flex items-center gap-1.5
                  rounded-md bg-black/50
                  px-3 py-1.5
                  text-xs font-medium
                  text-white! backdrop-blur-sm
                "
              >
                <PlatformIcon size={14} />

                {project.platform}
              </div>
            </div>

            {/* Project Information */}
            <div className="info flex! flex-1 flex-col gap-3">
              {/* Category and Status */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`
                    rounded-md border px-2.5 py-1
                    text-[11px] font-semibold
                    ${categoryStyles[project.category] || ""}
                  `}
                >
                  {project.category}
                </span>

                {project.status !== "Unspecified" && (
                  <span
                    className={`
                      inline-flex items-center gap-1.5
                      rounded-md border px-2.5 py-1
                      text-[11px] font-semibold
                      ${statusStyles[project.status] || ""}
                    `}
                  >
                    {project.status === "Active" && (
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                    )}

                    {project.status}
                  </span>
                )}
              </div>

              {/* Project Name */}
              <h3 className="m-0! leading-snug!">
                {project.name}
              </h3>

              {/* Role and Company */}
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#EB2E33]!">
                  {project.role}
                </span>

                {project.company && (
                  <span className="text-xs text-slate-500!">
                    {project.company}
                  </span>
                )}
              </div>

              {/* Description */}
              <p
                className="
                  m-0! line-clamp-3
                  text-sm leading-relaxed!
                "
              >
                {project.description}
              </p>

              {/* Technology Stack */}
              {project.technologies.length > 0 && (
                <div className="mt-1 border-t border-[#EB2E33]/10 pt-3">
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Technology Stack
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {visibleTechnologies.map((name) => (
                      <span
                        key={name}
                        className="
                          tag inline-flex! h-8! w-fit!
                          shrink-0 items-center gap-1.5
                          whitespace-nowrap rounded-md!
                          px-2! py-1! text-xs!
                        "
                      >
                        <TechLogo name={name} />

                        {name}
                      </span>
                    ))}

                    {remainingTechnologies > 0 && (
                      <span
                        className="
                          inline-flex h-8 items-center
                          rounded-md
                          border border-[#EB2E33]/15
                          bg-[#EB2E33]/5 px-2.5
                          text-xs font-semibold
                          text-[#EB2E33]!
                        "
                      >
                        +{remainingTechnologies}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Project Footer */}
              <div className="mt-auto pt-3">
                <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                  <span className="text-sm font-semibold text-[#2C99D6]!">
                    View details
                  </span>

                  <div
                    className="
                      flex size-8 items-center
                      justify-center rounded-lg
                      bg-[#2C99D6]/10
                      text-[#2C99D6]
                      transition-all duration-300
                      group-hover:bg-[#2C99D6]
                      group-hover:text-white
                    "
                  >
                    <ArrowUpRight
                      size={18}
                      className="
                        transition-transform duration-300
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                      "
                    />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}