import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import ContactHero from "@/components/sections/contact/ContactHero";
import ContactDetails from "@/components/sections/contact/ContactDetails";
import ContactForm from "@/components/sections/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Foodies Fine Dining",
  description:
    "Get in touch with the Foodies team for table reservations, inquiries, and directions to 123 Culinary Avenue, Paris.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <section className="py-20 md:py-28 bg-surface">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
            <div className="md:col-span-5">
              <ContactDetails />
            </div>
            <div className="md:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
