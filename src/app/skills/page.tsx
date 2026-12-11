import { PageHead, Section } from "@/components/ui";
import SkillCards from "@/features/skills/SkillCards";
export default function Page() {
  return (
    <>
      <PageHead
        k="Tech stack"
        title="Skills"
        description="Technologies and tools I work with."
      />
      <Section k="Capabilities" title="Technology stack">
        <SkillCards />
      </Section>
    </>
  );
}
