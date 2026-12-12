import { Info, ArrowUpRight } from "lucide-react";
import { FaLinkedin, FaGithub, FaGitlab } from "react-icons/fa";
import { profile } from "@/data/profile";

export default function ContactForm() {
  const socialLinks = [
    {
      name: "LinkedIn",
      href: profile.social.linkedin,
      icon: FaLinkedin,
      style: "bg-[#0A66C2] text-white!",
    },
    {
      name: "GitHub",
      href: profile.social.github,
      icon: FaGithub,
      style: "bg-[#24292F] text-white!",
    },
  ];

  return (
    <div className="contact">
      {/* Contact Information */}
      <div>
        <div className="eyebrow text-[#EB2E33]!">
          Get in touch
        </div>

        <h3>{profile.name}</h3>

        <p>{profile.role}</p>

        <p className="mt-4! leading-relaxed">
          Have a project in mind, a collaboration opportunity,
          or just want to connect? Feel free to reach out
          through my social platforms.
        </p>

        {/* Social Media */}
        <div className="mt-6 border-t border-slate-200 pt-5">
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Connect with me
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map(({ name, href, icon: Icon, style }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  group inline-flex items-center gap-2
                  rounded-lg px-4 py-2.5
                  text-sm font-semibold
                  transition-all duration-300
                  hover:-translate-y-1 hover:shadow-lg
                  ${style}
                `}
              >
                <Icon size={18} />

                {name}

                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <form className="card">
        {/* Information */}
        <div className="mb-5 flex items-start gap-3 rounded-lg border border-[#2C99D6]/20 bg-[#2C99D6]/5 p-4">
          <Info
            size={20}
            className="mt-0.5 shrink-0 text-[#2C99D6]"
          />

          <div>
            <div className="text-sm font-semibold text-[#1875A8]">
              Contact form unavailable
            </div>

            <p className="mb-0! mt-1! text-xs leading-relaxed text-slate-500">
              The contact form is currently under development.
              In the meantime, feel free to connect with me
              through my social platforms.
            </p>
          </div>
        </div>

        {/* Disabled Form Fields */}
        <fieldset
          disabled
          className="m-0 flex min-w-0 flex-col gap-4 border-0 p-0 opacity-60"
        >
          <label>
            Name
            <input
              placeholder="Your name"
              className="cursor-not-allowed! bg-slate-100!"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              placeholder="Your email address"
              className="cursor-not-allowed! bg-slate-100!"
            />
          </label>

          <label>
            Message
            <textarea
              rows={5}
              placeholder="Write your message..."
              className="cursor-not-allowed! resize-none bg-slate-100!"
            />
          </label>

          <button
            type="button"
            disabled
            className="btn primary cursor-not-allowed! border-slate-300! bg-slate-300! text-slate-500! shadow-none!"
          >
            Send message ↗
          </button>
        </fieldset>
      </form>
    </div>
  );
}