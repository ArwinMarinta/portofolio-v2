"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

const pages = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  // "Certificates",
  "Contact",
];

export default function Navbar() {
  const path = usePathname();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`
        sticky! top-0 z-50
        border-0!
        transition-all duration-[400ms] ease-in-out
        ${scrolled
          ? "bg-white! shadow-sm!"
          : "bg-[#2C99D6]! shadow-none!"
        }
      `}
    >
      <nav>
        {/* Logo */}
        <Link
          href="/"
          aria-label="WYNN Home"
          className="logo inline-flex! shrink-0 items-center"
        >
          <Image
            src="/images/Logo WYNN.png"
            alt="WYNN Logo"
            width={80}
            height={80}
            className="
      h-13! w-35!
      rounded-lg!
      object-contain
      transition-transform duration-300
      hover:scale-105
    "
          />
        </Link>

        {/* Mobile Menu */}
        <button
          className={`
            btn menu rounded-lg!
            transition-colors duration-[400ms]
            ${scrolled
              ? "border-[#2C99D6]/20! bg-white! text-[#2C99D6]!"
              : "border-white/30! bg-white/10! text-white!"
            }
          `}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          Menu ☰
        </button>

        {/* Navigation Links */}
        <div
          className={`links gap-2! ${open ? "open" : ""}`}
          id="nav"
        >
          {pages.map((p) => {
            const href =
              p === "Home" ? "/" : "/" + p.toLowerCase();

            const isActive =
              path === href ||
              (href !== "/" && path.startsWith(href + "/"));

            return (
              <Link
                key={p}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`
                  inline-flex! items-center justify-center
                  rounded-xl!
                  px-4! py-2!
                  text-sm font-semibold
                  border-0! no-underline!
                  after:hidden! before:hidden!
                  transition-all duration-300 ease-in-out
                  ${scrolled || open
                    ? isActive
                      ? "bg-[#EB2E33]/10! text-[#EB2E33]!"
                      : "bg-transparent! text-slate-700! hover:bg-[#EB2E33]/5! hover:text-[#EB2E33]!"
                    : isActive
                      ? "bg-white/20! text-white!"
                      : "bg-transparent! text-white! hover:bg-white/10!"
                  }
                `}
              >
                {p}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}