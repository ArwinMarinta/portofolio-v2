import { PageHead, Section } from "@/components/ui";
import JobCards from "@/features/experience/JobCards";
export default function Page() {
  return (
    <>
      <PageHead
        k="Career"
        title="Experience"
        description="My professional journey."
      />
      <Section k="Work history" title="Professional experience">
        <JobCards />
      </Section>
    </>
  );
}
