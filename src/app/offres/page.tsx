import { ArrowUpRight, Check, Clock3, KeyRound, ShieldCheck } from "lucide-react";
import { PageIntro } from "@/components/ui/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { OffersCards } from "@/components/sections/OffersCards";
import { OfferFinder } from "@/components/sections/OfferFinder";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { graph, offerCatalogNode } from "@/lib/structured-data";
export const metadata = pageMetadata(
  "Prix d’un site internet : offres et tarifs",
  "/offres",
  "Combien coûte un site internet ? Une page dès 990 € HT, un site vitrine dès 1 990 € HT, un site administrable dès 3 490 € HT. Devis gratuit à Orléans.",
);
export default function OffersPage() {
  return (
    <>
      <JsonLd data={graph(offerCatalogNode())} />
      <PageIntro
        breadcrumbs={[
          { name: "Accueil", path: "/" },
          { name: "Offres & tarifs", path: "/offres" },
        ]}
        eyebrow="Tarifs de création de site internet"
        eyebrowInTitle
        title={
          <>
            Combien coûte <br />
            <em>votre site ?</em>
          </>
        }
        description="Une page pour lancer une offre, cinq pour détailler vos services, ou un site que vous mettez à jour vous-même. La création se paie une fois, sans abonnement imposé."
      />
      <Section className="section--top-small">
        <Container>
          <OfferFinder />
          <OffersCards />
          <p className="pricing-note">
            Prix de départ hors taxes. Le montant et la TVA applicable sont précisés sur votre
            devis. Les délais dépendent de la réception des contenus et de vos validations.
          </p>
        </Container>
      </Section>
      <Section id="compris" className="inclusions-section">
        <Container>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Le détail du devis</p>
              <h2>
                Les frais inclus
                <br />
                <em>et les frais à prévoir.</em>
              </h2>
            </div>
          </div>
          <div className="two-column">
            <article className="detail-panel">
              <h3>Dans chaque projet</h3>
              <ul className="check-list">
                {[
                  "Un échange de cadrage et un devis détaillé",
                  "Un design adapté au mobile, à la tablette et à l’ordinateur",
                  "Des pages structurées et les métadonnées essentielles",
                  "Les tests du formulaire et des parcours principaux",
                  "La mise en ligne et la remise des accès",
                  "30 jours de correction des anomalies de livraison",
                ].map((text) => (
                  <li key={text}>
                    <Check size={17} />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="detail-panel">
              <h3>À prévoir à côté</h3>
              <dl className="cost-list">
                <div>
                  <dt>Domaine & hébergement</dt>
                  <dd>
                    Réglés directement aux prestataires. Budget indicatif : 10 à 30 € HT / mois pour
                    l’hébergement et 10 à 25 € HT / an pour le domaine, à confirmer selon la
                    solution.
                  </dd>
                </div>
                <div>
                  <dt>Textes, photos & licences</dt>
                  <dd>
                    Vous fournissez vos contenus. Rédaction, photographie, traduction ou ressources
                    payantes peuvent être chiffrées séparément.
                  </dd>
                </div>
                <div>
                  <dt>Maintenance, si vous le souhaitez</dt>
                  <dd>
                    À partir de 59 € HT / mois : mises à jour, surveillance et sauvegardes selon la
                    solution retenue. Périmètre et fréquence précisés au contrat. Évolutions sur
                    devis.
                  </dd>
                </div>
              </dl>
            </article>
          </div>
          <div className="reassurance-row">
            <div>
              <KeyRound />
              <h3>Les accès sont à vous.</h3>
              <p>Vos comptes à votre nom, les livrables et droits définis au contrat.</p>
            </div>
            <div>
              <Clock3 />
              <h3>Un paiement en 3 étapes.</h3>
              <p>40 % au démarrage, 30 % aux maquettes, 30 % avant la mise en ligne.</p>
            </div>
            <div>
              <ShieldCheck />
              <h3>Vous validez avant.</h3>
              <p>Le budget et le calendrier sont fixés avant de commencer.</p>
            </div>
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <div className="custom-offer">
            <div>
              <p className="eyebrow">Projets sur mesure</p>
              <h2>Boutiques et applications</h2>
              <p>
                <Link href="/services/refonte-site-internet">Refonte</Link>,{" "}
                <Link href="/services/creation-site-e-commerce">boutique en ligne</Link>,{" "}
                <Link href="/services/developpement-application-web">application métier</Link>,{" "}
                <Link href="/services/creation-application-mobile">application mobile</Link> ou{" "}
                <Link href="/services/developpement-saas-mvp">plateforme SaaS</Link> : on étudie le
                besoin avant de parler solution et budget.
              </p>
            </div>
            <ButtonLink href="/estimation?format=complet">
              Décrire mon projet <ArrowUpRight size={18} />
            </ButtonLink>
          </div>
        </Container>
      </Section>
      <FAQSection />
      <CTASection />
    </>
  );
}
