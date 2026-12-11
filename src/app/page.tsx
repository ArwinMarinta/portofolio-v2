import { Button, Section } from "@/components/ui";
import About from "@/features/about/About";
import SkillCards from "@/features/skills/SkillCards";
import JobCards from "@/features/experience/JobCards";
import ProjectCards from "@/features/projects/ProjectCards";
import { projects } from "@/data/projects";
import Hero from "@/features/home/Hero";
import TechMarquee from "@/features/home/TechMarquee";
export default function Home() {
  return (
    <>
      <div className="hero-viewport">
        <Hero />
        <TechMarquee />
      </div>
      <Section
        k="01 / About"
        title="Behind the code"
        action={<Button to="/about">More about me →</Button>}
        band
      >
        <About />
      </Section>
      <Section
        k="02 / Tech stack"
        title="Tools I work with"
        action={<Button to="/skills">View all skills →</Button>}
      >
        <SkillCards limit={3} />
      </Section>
      <Section
        k="03 / Career"
        title="Latest experience"
        action={<Button to="/experience">View all experience →</Button>}
        band
      >
        <JobCards limit={1} />
      </Section>
      <Section
        k="04 / Selected work"
        title="Featured projects"
        action={<Button to="/projects">View all projects →</Button>}
      >
        <ProjectCards items={projects.slice(0, 3)} />
      </Section>
      <Section
        k="05 / Contact"
        title="Let’s build something"
        action={<Button to="/contact">Get in touch →</Button>}
        band
      >
        <p>
          Have a project or an opportunity in mind? I would love to hear from
          you.
        </p>
      </Section>
    </>
  );
}
