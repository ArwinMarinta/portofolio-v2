"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let context: gsap.Context | undefined;

    const frame = requestAnimationFrame(() => {
      context = gsap.context(() => {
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
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: element,
                start: "top 92%",
                once: true,
              },
            },
          );
        });

        ScrollTrigger.refresh();
      });
    });

    return () => {
      cancelAnimationFrame(frame);

      context?.revert();
    };
  }, [pathname]);

  return null;
}