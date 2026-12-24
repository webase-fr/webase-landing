import { mailReady } from "@/lib/server/delivery-config";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { FormSidebar } from "@/components/forms/FormSidebar";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { BriefCards } from "@/components/sections/BriefCards";
import { offers, site } from "@/content/site";
import { projectTypes } from "@/lib/lead-schema";
import { formatPrice } from "@/lib/estimate";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Devis gratuit pour votre site internet ou application",
  "/estimation",
  "Décrivez votre projet de site ou d’application en 2 minutes, ou préparez un brief complet en 5 à 8 minutes. Devis gratuit et sans engagement.",
);
export default async function EstimationPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const value = (key: string) =>
    typeof params[key] === "string" ? (params[key] as string) : undefined;
  const mode = value("format");
  const selectedOffer = offers.find((offer) => offer.id === value("offre"));
  const projectType = projectTypes.find((type) => type.value === value("type"))?.value;
  if (mode !== "express" && mode !== "complet") {
    return (
      <>
        <PageIntro
          eyebrow="Devis gratuit pour un site web ou une application"
          eyebrowInTitle
          title={
            <>
              Votre projet, <em>à votre rythme.</em>
            </>
          }
          description="Envoyez une première idée ou détaillez les fonctions attendues. Je vous répondrai personnellement pour fixer ensemble un périmètre et un budget."
        />
        <Section className="section--top-small quote-entry">
          <Container>
            {selectedOffer && (
              <p className="notice">
                Votre point de départ : <strong>{selectedOffer.name}</strong>, dès{" "}
                {formatPrice(selectedOffer.price)} HT. Le périmètre sera précisé ensemble.
              </p>
            )}
            <BriefCards offer={selectedOffer?.id} projectType={projectType} />
            <p className="brief-alternative">
              Vous préférez écrire directement ?{" "}
              <a href={`mailto:${site.email}`} className="text-link">
                {site.email}
              </a>
            </p>
          </Container>
        </Section>
      </>
    );
  }
  return (
    <section className="form-page">
      <Container className="form-layout">
        <FormSidebar
          title={
            <>
              Demander <em>un devis.</em>
            </>
          }
          description="Je vous répondrai par e-mail pour préciser les prochaines étapes. Le devis est gratuit et sans engagement."
        />
        <div className="form-panel">
          <QuoteForm
            automatic={mailReady()}
            key={JSON.stringify([value("format"), value("offre"), value("type")])}
            initialMode={mode}
            initialOffer={selectedOffer?.id}
            initialType={projectType}
          />
        </div>
      </Container>
    </section>
  );
}
