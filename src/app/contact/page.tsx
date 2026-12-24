import { connection } from "next/server";
import { mailReady } from "@/lib/server/delivery-config";
import { ContactForm } from "@/components/forms/ContactForm";
import { FormSidebar } from "@/components/forms/FormSidebar";
import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Contacter un développeur web à Orléans",
  "/contact",
  "Une question, une idée de site ou d’application ? Écrivez directement à Luis Doudeau, développeur web indépendant à Orléans. Réponse personnelle, sans engagement.",
);
export default async function ContactPage() {
  await connection();
  return (
    <section className="form-page">
      <Container className="form-layout">
        <FormSidebar
          title={
            <>
              Écrire au <em>studio.</em>
            </>
          }
          description="Une question sur votre site, une idée d’application ou une demande de maintenance ? Je vous répondrai personnellement."
        />
        <div className="form-panel">
          <ContactForm automatic={mailReady()} />
        </div>
      </Container>
    </section>
  );
}
