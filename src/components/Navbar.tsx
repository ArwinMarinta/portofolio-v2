"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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
  return (
    <header>
      <nav>
        <Link className="logo" href="/">
          Wynn<span className="red">.</span>
        </Link>
        <button
          className="btn menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Menu ☰
        </button>
        <div className={`links ${open ? "open" : ""}`} id="nav">
          {pages.map((p) => {
            const href = p === "Home" ? "/" : "/" + p.toLowerCase();
            return (
              <Link
                key={p}
                href={href}
                onClick={() => setOpen(false)}
                className={
                  path === href || (href !== "/" && path.startsWith(href + "/"))
                    ? "active"
                    : ""
                }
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
