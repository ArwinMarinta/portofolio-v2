import { PageHead, Section } from "@/components/ui";
import About from "@/features/about/About";

import { education } from "@/data/education";

export default function Page() {
  return (
    <>
      <PageHead
        k="About me"
        title="Behind the code"
        description="Get to know my background, professional journey, and passion for software engineering."
      />

      <Section
        k="Profile"
        title="Arwin Marinta"
      >
        <About />
      </Section>

      <Section
        k="Education"
        title="Learning journey"
        band
      >
        <div className="timeline">
          {education.map((item) => (
            <article
              className="card"
              key={item.id}
            >
              <div className="eyebrow">
                {item.period}
              </div>
              <h3 className="font-bold">{item.institution}</h3>
              <h4>{item.degree}</h4>
              <p>{item.location}</p>
              <p>{item.description}</p>
              <div className="mt-5 flex flex-col gap-4">
                {/* Grade & Achievement */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-[#EB2E33]/20 bg-[#EB2E33]/10 px-4 py-2 text-sm font-semibold text-[#C52227]">
                    {item.grade}
                  </span>
                  {item.achievement && (
                    <span className="rounded-lg border border-[#EB2E33]/20 bg-[#EB2E33]/10 px-4 py-2 text-sm font-semibold text-[#C52227]">
                      {item.achievement}
                    </span>
                  )}
                </div>
                {/* Subjects */}
                <div className="flex flex-wrap items-center gap-2">
                  {item.subjects.map((subject) => (
                    <span
                      key={subject}
                      className="rounded-lg border border-[#EB2E33]/10 bg-[#EB2E33]/5 px-3 py-1.5 text-xs font-medium text-[#C52227] transition-colors duration-200 hover:bg-[#EB2E33]/10"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}