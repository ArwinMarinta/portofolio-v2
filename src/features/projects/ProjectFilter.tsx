"use client";

import { useMemo, useState } from "react";

import {
  Search,
  X,
  FolderOpen,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";

import { projects } from "@/data/projects";
import ProjectCards from "./ProjectCards";

const categories = [
  "All",
  ...new Set(projects.map((project) => project.category)),
];

const platforms = [
  "All",
  ...new Set(projects.map((project) => project.platform)),
];

export default function ProjectFilter() {
  const [category, setCategory] = useState<string>("All");
  const [platform, setPlatform] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filteredProjects = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        category === "All" ||
        project.category === category;

      const matchesPlatform =
        platform === "All" ||
        project.platform === platform;

      const searchableContent = [
        project.name,
        project.description,
        project.overview,
        project.category,
        project.platform,
        project.role,
        project.company ?? "",
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        searchableContent.includes(keyword);

      return (
        matchesCategory &&
        matchesPlatform &&
        matchesSearch
      );
    });
  }, [category, platform, search]);

  const hasActiveFilter =
    category !== "All" ||
    platform !== "All" ||
    search.trim() !== "";

  const resetFilters = () => {
    setCategory("All");
    setPlatform("All");
    setSearch("");
  };

  const getCategoryCount = (value: string) => {
    if (value === "All") {
      return projects.length;
    }

    return projects.filter(
      (project) => project.category === value,
    ).length;
  };

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Filter Container */}
      <div
        className="
          w-full rounded-2xl!
          border border-slate-200!
          border-t-[5px]!
          border-t-[#EB2E33]!
          bg-white!
          p-4! shadow-sm
          sm:p-5!
          md:p-6!
        "
      >
        {/* Filter Header */}
        <div className="mb-5! flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="
                flex size-11 shrink-0
                items-center justify-center
                rounded-xl
                bg-[#EB2E33]/10
                text-[#EB2E33]
              "
            >
              <SlidersHorizontal size={21} />
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="m-0! text-base! font-bold text-slate-800!">
                Explore Projects
              </h3>

              <p className="m-0! text-xs! leading-normal! text-slate-500!">
                Browse projects by category and platform.
              </p>
            </div>
          </div>

          {/* Reset Filter */}
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="
                inline-flex! min-h-9!
                cursor-pointer items-center
                justify-center gap-2!
                rounded-lg!
                border border-[#EB2E33]/20!
                bg-[#EB2E33]/5!
                px-3! py-2!
                text-xs! font-semibold
                text-[#EB2E33]!
                transition-all duration-200
                hover:bg-[#EB2E33]/10!
              "
            >
              <X size={15} />

              Reset Filters
            </button>
          )}
        </div>

        {/* Search and Platform */}
        <div className="flex w-full flex-col gap-3 md:flex-row">
          {/* Search Input */}
          <div className="relative min-w-0 flex-1">
            <Search
              size={18}
              className="
                pointer-events-none
                absolute left-4 top-1/2
                z-10 -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="text"
              value={search}
              aria-label="Search projects"
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search projects or technologies..."
              className="
                m-0! block! h-12! w-full!
                rounded-xl!
                border border-slate-200!
                bg-slate-50!
                py-3! pl-12! pr-11!
                text-sm! leading-normal!
                text-slate-700!
                outline-none!
                transition-all duration-200
                placeholder:text-slate-400
                focus:border-[#2C99D6]!
                focus:ring-2
                focus:ring-[#2C99D6]/10
              "
            />

            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className="
                  absolute right-3 top-1/2
                  flex! size-7!
                  -translate-y-1/2
                  cursor-pointer
                  items-center justify-center
                  rounded-md!
                  border-0!
                  bg-transparent!
                  p-0!
                  text-slate-400!
                  transition-colors
                  hover:bg-slate-200!
                  hover:text-[#EB2E33]!
                "
              >
                <X size={17} />
              </button>
            )}
          </div>

          {/* Platform Filter */}
          <div className="relative w-full shrink-0 md:w-56">
            <select
              value={platform}
              aria-label="Filter by platform"
              onChange={(event) =>
                setPlatform(event.target.value)
              }
              className="
                m-0! block! h-12! w-full!
                cursor-pointer appearance-none!
                rounded-xl!
                border border-slate-200!
                bg-slate-50!
                py-3! pl-4! pr-10!
                text-sm! leading-normal!
                text-slate-700!
                outline-none!
                transition-all duration-200
                focus:border-[#2C99D6]!
                focus:ring-2
                focus:ring-[#2C99D6]/10
              "
            >
              {platforms.map((item) => (
                <option key={item} value={item}>
                  {item === "All"
                    ? "All Platforms"
                    : item}
                </option>
              ))}
            </select>

            <ChevronDown
              size={17}
              className="
                pointer-events-none
                absolute right-4 top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="mt-5! border-t border-slate-200 pt-5!">
          <div
            className="
              mb-3!
              text-xs font-semibold
              uppercase tracking-wider
              text-slate-500
            "
          >
            Project Category
          </div>

          <div className="flex flex-wrap items-center gap-2.5!">
            {categories.map((item) => {
              const isActive = category === item;

              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCategory(item)}
                  className={`
                    m-0!
                    inline-flex! min-h-10!
                    w-auto! shrink-0
                    cursor-pointer
                    items-center justify-center
                    gap-2!
                    whitespace-nowrap
                    rounded-lg!
                    border
                    px-4! py-2.5!
                    text-xs! font-semibold
                    leading-normal!
                    transition-all duration-200
                    ${isActive
                      ? `
                          border-[#EB2E33]!
                          bg-[#EB2E33]!
                          text-white!
                          shadow-sm
                        `
                      : `
                          border-slate-200!
                          bg-white!
                          text-slate-600!
                          hover:border-[#EB2E33]/30!
                          hover:bg-[#EB2E33]/5!
                          hover:text-[#EB2E33]!
                        `
                    }
                  `}
                >
                  {item === "All"
                    ? "All Projects"
                    : item}

                  <span
                    className={`
                      inline-flex!
                      min-w-5!
                      items-center justify-center
                      rounded-md!
                      px-1.5! py-0.5!
                      text-[10px]! font-bold
                      leading-normal!
                      ${isActive
                        ? "bg-white/20! text-white!"
                        : "bg-slate-100! text-slate-500!"
                      }
                    `}
                  >
                    {getCategoryCount(item)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Result Information */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0! text-sm! leading-normal!">
          Showing{" "}
          <span className="font-bold text-[#EB2E33]!">
            {filteredProjects.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold">
            {projects.length}
          </span>{" "}
          projects
        </p>

        {category !== "All" && (
          <span
            className="
              inline-flex items-center
              rounded-lg!
              border border-[#EB2E33]/15
              bg-[#EB2E33]/5
              px-3! py-1.5!
              text-xs font-semibold
              text-[#EB2E33]!
            "
          >
            {category}
          </span>
        )}
      </div>

      {/* Project Results */}
      {filteredProjects.length > 0 ? (
        <ProjectCards items={filteredProjects} />
      ) : (
        <div
          className="
            flex min-h-72 w-full
            flex-col items-center
            justify-center
            rounded-2xl!
            border border-dashed
            border-slate-300!
            bg-white!
            p-6! text-center
            md:p-10!
          "
        >
          <div
            className="
              mb-4!
              flex size-16
              items-center justify-center
              rounded-2xl
              bg-[#2C99D6]/10
              text-[#2C99D6]
            "
          >
            <FolderOpen size={30} />
          </div>

          <h3 className="mb-2! text-lg! font-bold text-slate-800!">
            No projects found
          </h3>

          <p className="mb-5! max-w-sm text-sm! leading-relaxed! text-slate-500!">
            Try adjusting your search or filters to find
            the projects you are looking for.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="
              inline-flex! min-h-10!
              cursor-pointer
              items-center justify-center
              gap-2!
              rounded-lg!
              border-0!
              bg-[#EB2E33]!
              px-5! py-2.5!
              text-sm! font-semibold
              text-white!
              transition-all duration-200
              hover:bg-[#C52227]!
            "
          >
            <X size={16} />

            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}