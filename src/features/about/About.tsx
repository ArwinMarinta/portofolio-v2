import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { profile } from "@/data/profile";

export default function About() {
  const socialLinks = [
    {
      name: "LinkedIn",
      href: profile.social.linkedin,
      icon: FaLinkedin,
      style: "bg-[#0A66C2] hover:bg-[#004182]",
    },
    {
      name: "GitHub",
      href: profile.social.github,
      icon: FaGithub,
      style: "bg-[#24292F] hover:bg-[#111827]",
    },
    {
      name: "Email",
      href: `mailto:${profile.email}`,
      icon: SiGmail,
      style: "bg-[#EA4335] hover:bg-[#C5221F]",
    },
  ];

  return (
    <div className="about">
      <Image
        className="portrait"
        src="/images/arwin.jpeg"
        alt={profile.fullName}
        width={500}
        height={500}
        style={{
          objectFit: "cover",
        }}
      />

      <div>
        <div className="eyebrow text-[#EB2E33]! font-bold">
          {profile.position} & {profile.role}
        </div>

        <h3>Hi, I&apos;m {profile.name}.</h3>

        <p>{profile.summary}</p>

        <p>{profile.about}</p>

        <p>{profile.leadership}</p>

        {/* Professional Focus */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {profile.focus.map((item) => (
            <span
              key={item}
              className="rounded-lg border border-[#EB2E33]/20 bg-[#EB2E33]/5 px-3 py-1.5 text-xs font-medium text-[#C52227]"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Social Links */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {socialLinks.map(({ name, href, icon: Icon, style }) => (
            <a
              key={name}
              href={href}
              target={name === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={`
        group inline-flex items-center justify-center
        gap-2.5 rounded-lg
        px-4 py-2.5
        text-sm font-semibold text-white!
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:shadow-lg
        active:scale-95
        ${style}
      `}
            >
              <Icon size={18} className="shrink-0" />

              <span>{name}</span>

              <ArrowUpRight
                size={14}
                className="
          ml-1 opacity-80
          transition-transform duration-300
          group-hover:translate-x-0.5
          group-hover:-translate-y-0.5
        "
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}