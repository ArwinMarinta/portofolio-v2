import { PageHead, Section } from "@/components/ui";
import ContactForm from "@/features/contact/ContactForm";
export default function Page() {
  return (
    <>
      <PageHead
        k="Get in touch"
        title="Contact"
        description="Let’s build something together."
      />
      <Section k="Say hello" title="Send a message">
        <ContactForm />
      </Section>
    </>
  );
}
