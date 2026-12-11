import Link from "next/link";
import type { ReactNode } from "react";
import { logoMap, reactIconMap } from "@/data/logoMap";
import { TbCode } from "react-icons/tb";
export function Button({
  to,
  children,
  primary = false,
}: {
  to: string;
  children: ReactNode;
  primary?: boolean;
}) {
  return (
    <Link className={`btn ${primary ? "primary" : ""}`} href={to}>
      {children}
    </Link>
  );
}
export function TechLogo({ name }: { name: string }) {
  const techName = name.trim();

  const logo = logoMap[techName];
  const reactIcon = reactIconMap[techName];

  // Devicon
  if (logo) {
    return (
      <img
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${logo}.svg`}
        alt={`${techName} logo`}
        title={techName}
        className="size-5 shrink-0 object-contain"
        loading="lazy"
      />
    );
  }

  // React Icons
  if (reactIcon) {
    const Icon = reactIcon.icon;

    return (
      <Icon
        size={20}
        color={reactIcon.color}
        title={techName}
        className="shrink-0"
      />
    );
  }

  // Default Fallback
  return (
    <TbCode
      size={20}
      color="#2C99D6"
      title={techName}
      className="shrink-0"
    />
  );
}

export function PageHead({
  k,
  title,
  description,
}: {
  k: string;
  title: string;
  description: string;
}) {
  return (
    <div className="pagehead">
      <div className="wrap">
        <div className="eyebrow">{k}</div>
        <h1>
          {title}
          <span className="text-[#EB2E33]">.</span>
        </h1>
        <p>{description}</p>
      </div>
    </div>
  );
}
export function Section({
  k,
  title,
  action,
  children,
  band = false,
}: {
  k: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
  band?: boolean;
}) {
  const tone = k.includes("About")
    ? "about"
    : k.includes("Tech stack") || k === "Capabilities"
      ? "skills"
      : k.includes("Career") || k === "Work history"
        ? "career"
        : k.includes("Contact")
          ? "contact"
          : "default";
  return (
    <section data-tone={tone} className={band ? "band" : ""}>
      <div className="wrap">
        <div className="sectionhead">
          <div>
            <div className="eyebrow">{k}</div>
            <h2>
              {title}
              <span className="red">.</span>
            </h2>
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}
