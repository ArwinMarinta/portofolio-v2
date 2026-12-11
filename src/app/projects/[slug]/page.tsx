import { Suspense } from "react";

import Image from "next/image";
import { notFound } from "next/navigation";

import {
  PageHead,
  Section,
  Button,
  TechLogo,
} from "@/components/ui";

import { projects } from "@/data/projects";

interface ProjectDetailProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function Page({
  params,
}: ProjectDetailProps) {
  return (
    <Suspense fallback={<ProjectDetailLoading />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({
  params,
}: ProjectDetailProps) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug,
  );

  if (!project) {
    notFound();
  }

  return (
    <>
      {/* Page Header */}
      <PageHead
        k={`${project.category} / ${project.role}`}
        title={project.name}
        description={project.description}
      />

      {/* Project Overview */}
      <Section
        k="01 / Overview"
        title="About this project"
        action={
          <Button to="/projects">
            All projects →
          </Button>
        }
      >
        <div className="card">
          <h3>{project.name}</h3>

          <p className="leading-relaxed!">
            {project.overview}
          </p>

          {/* Project Information */}
          <div className="mt-5! flex flex-wrap items-center gap-2">
            {/* Role */}
            <span className="rounded-lg border border-[#EB2E33]/20 bg-[#EB2E33]/5 px-3! py-1.5! text-xs font-semibold text-[#C52227]!">
              {project.role}
            </span>

            {/* Category */}
            <span className="rounded-lg border border-[#EB2E33]/20 bg-[#EB2E33]/5 px-3! py-1.5! text-xs font-semibold text-[#C52227]!">
              {project.category}
            </span>

            {/* Platform */}
            <span className="rounded-lg border border-[#2C99D6]/20 bg-[#2C99D6]/10 px-3! py-1.5! text-xs font-semibold text-[#2C99D6]!">
              {project.platform}
            </span>

            {/* Company */}
            {project.company && (
              <span className="rounded-lg border border-slate-200 bg-slate-50 px-3! py-1.5! text-xs font-semibold text-slate-600!">
                {project.company}
              </span>
            )}

            {/* Project Status */}
            {project.status !== "Unspecified" && (
              <span
                className={`
                  inline-flex items-center gap-1.5
                  rounded-lg border
                  px-3! py-1.5!
                  text-xs font-semibold
                  ${project.status === "Active"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700!"
                    : project.status === "Completed"
                      ? "border-blue-200 bg-blue-50 text-blue-700!"
                      : "border-amber-200 bg-amber-50 text-amber-700!"
                  }
                `}
              >
                {project.status === "Active" && (
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                )}

                {project.status}
              </span>
            )}
          </div>
        </div>
      </Section>

      {/* Technology Stack */}
      {project.technologies.length > 0 && (
        <Section
          k="02 / Technology"
          title="Technology stack"
          band
        >
          <div className="flex flex-wrap items-center gap-2.5!">
            {project.technologies.map((name) => (
              <span
                key={name}
                className="
                  tag inline-flex! h-10! w-fit!
                  shrink-0 items-center gap-2
                  whitespace-nowrap rounded-lg!
                  px-3! py-2!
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
        </Section>
      )}

      {/* Project Features */}
      {project.features.length > 0 && (
        <Section
          k="03 / Features"
          title="What I built"
        >
          <div className="grid">
            {project.features.map(
              (feature, index) => (
                <article
                  key={feature}
                  className="
                    card relative h-full
                    overflow-hidden
                    border-t-[6px]!
                    border-t-[#EB2E33]!
                  "
                >
                  <div className="number text-[#EB2E33]!">
                    {String(index + 1).padStart(
                      2,
                      "0",
                    )}
                  </div>

                  <h3 className="m-0!">
                    {feature}
                  </h3>
                </article>
              ),
            )}
          </div>
        </Section>
      )}

      {/* Project Documentation */}
      {project.images.length > 0 && (
        <Section
          k="04 / Documentation"
          title="Project gallery"
          band
        >
          <div className="grid">
            {project.images.map(
              (image, index) => (
                <figure
                  key={image}
                  className="
                    m-0! overflow-hidden
                    rounded-xl
                    border border-slate-200
                    bg-white
                  "
                >
                  <Image
                    src={image}
                    alt={`${project.name} ${index + 1}`}
                    width={800}
                    height={500}
                    className="
                      h-auto w-full
                      object-cover
                    "
                  />
                </figure>
              ),
            )}
          </div>
        </Section>
      )}

      {/* Project Links */}
      {(project.liveUrl || project.repositoryUrl) && (
        <Section
          k="05 / Links"
          title="Explore the project"
        >
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center
                  justify-center rounded-lg
                  bg-[#2C99D6]
                  px-5! py-3!
                  text-sm font-semibold
                  text-white!
                  transition-colors duration-200
                  hover:bg-[#2385BD]
                "
              >
                Live Website ↗
              </a>
            )}

            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center
                  justify-center rounded-lg
                  bg-[#24292F]
                  px-5! py-3!
                  text-sm font-semibold
                  text-white!
                  transition-colors duration-200
                  hover:bg-[#111827]
                "
              >
                Source Code ↗
              </a>
            )}
          </div>
        </Section>
      )}
    </>
  );
}

/* Loading Skeleton */
function ProjectDetailLoading() {
  return (
    <div className="animate-pulse">
      {/* Header Skeleton */}
      <div className="bg-[#2C99D6] py-12! md:py-16!">
        <div className="wrap">
          <div className="mb-4! h-4 w-40 rounded-md bg-white/30" />

          <div className="mb-5! h-12 w-3/4 rounded-lg bg-white/30 md:w-1/2" />

          <div className="h-5 w-full rounded-md bg-white/20 md:w-2/3" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="wrap py-10!">
        <div className="flex flex-col gap-6">
          <div className="h-4 w-32 rounded-md bg-slate-200" />

          <div className="h-8 w-64 rounded-lg bg-slate-200" />

          <div className="rounded-xl border border-slate-200 bg-white p-6!">
            <div className="flex flex-col gap-4">
              <div className="h-6 w-1/2 rounded-md bg-slate-200" />

              <div className="h-4 w-full rounded-md bg-slate-200" />

              <div className="h-4 w-full rounded-md bg-slate-200" />

              <div className="h-4 w-2/3 rounded-md bg-slate-200" />

              <div className="mt-3! flex flex-wrap gap-2">
                <div className="h-8 w-28 rounded-lg bg-slate-200" />

                <div className="h-8 w-24 rounded-lg bg-slate-200" />

                <div className="h-8 w-20 rounded-lg bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}