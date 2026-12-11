"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(
        [
          ".sectionhead",
          ".card",
          ".career-company",
          ".project-card",
          ".about",
        ].join(", "),
      );

      elements.forEach((element) => {
        ScrollTrigger.create({
          trigger: element,
          start: "top 92%",
          once: true,

          onEnter: () => {
            gsap.fromTo(
              element,
              {
                opacity: 0,
                y: 24,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: "power2.out",
                immediateRender: false,
                clearProps: "opacity,transform",
                overwrite: "auto",
              },
            );
          },
        });
      });
    });

    return () => {
      context.revert();
    };
  }, [pathname]);

  return null;
}