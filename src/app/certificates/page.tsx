import { PageHead, Section } from "@/components/ui";
export default function Page() {
  return (
    <>
      <PageHead
        k="Learning"
        title="Certificates"
        description="Professional learning and achievements."
      />
      <Section k="Credentials" title="Dicoding Indonesia">
        <div className="grid">
          {[1, 2].map((i) => (
            <article key={i} className="card">
              <div className="number">0{i}</div>
              <h3>Dicoding Indonesia</h3>
              <p>Certificate of completion</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
