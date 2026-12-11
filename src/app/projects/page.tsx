import { PageHead } from "@/components/ui";
import ProjectFilter from "@/features/projects/ProjectFilter";

export default function Page() {
  return (
    <>
      <PageHead
        k="Selected Work"
        title="Projects"
        description="Explore my professional, freelance, internship, personal, and academic projects across web, mobile, and IoT technologies."
      />

      <section className="py-8! md:py-12!">
        <div className="wrap">
          <ProjectFilter />
        </div>
      </section>
    </>
  );
}``