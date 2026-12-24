import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { RibbonLight } from "@/components/sections/RibbonLight";
import { OffersCards } from "@/components/sections/OffersCards";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";
import { businessNode, founderNode, graph, websiteNode } from "@/lib/structured-data";
const title = "Création de site internet et d’applications à Orléans";
export const metadata: Metadata = {
  ...pageMetadata(
    title,
    "/",
    "Webase, développeur web indépendant à Orléans : création de sites vitrines et e-commerce, applications web et mobiles, SaaS. Dès 990 € HT, devis gratuit.",
  ),
  title: { absolute: `${title} | Webase` },
};
export default function Home() {
  return (
    <>
      <JsonLd data={graph(businessNode(), websiteNode(), founderNode())} />
      <section className="hero">
        <RibbonLight />
        <div className="hero-copy">
          <h1>
            <span className="kicker">
              <Image src="/origami.svg" width={23} height={17} alt="" />
              Studio web indépendant à Orléans
            </span>{" "}
            Votre savoir-faire, <br />
            <em>en pleine lumière.</em>
          </h1>
          <p className="hero-detail">
            Je conçois et développe des sites web et des applications sur mesure pour les
            indépendants et les PME.
          </p>
          <div className="button-row">
            <ButtonLink href="/estimation?format=express">
              Parlons de votre projet <ArrowUpRight size={17} />
            </ButtonLink>
            <ButtonLink href="#realisations" variant="secondary">
              Voir les projets <ArrowDown size={16} />
            </ButtonLink>
          </div>
        </div>
      </section>
      <section id="realisations" className="showcase">
        <Container>
          <ProjectGrid projects={projects} preview />
        </Container>
      </section>
      <Section id="services" className="expertise">
        <Container className="split">
          <div>
            <p className="eyebrow">Services</p>
            <h2>
              Du site vitrine <br />à l’outil <em>métier.</em>
            </h2>
            <p className="section-description">
              Vous cherchez à recevoir des demandes locales, vendre vos produits ou simplifier les
              réservations ? Je vous aide à choisir ce qui mérite d’être développé.
            </p>
            <Link href="/services" className="text-link">
              Explorer les services <ArrowUpRight size={17} />
            </Link>
          </div>
          <ServiceCards compact />
        </Container>
      </Section>
      <Section className="offers-section">
        <Container>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Création de site internet à Orléans</p>
              <h2>
                Quel <em>budget</em> prévoir ?
              </h2>
            </div>
            <Link href="/offres" className="text-link">
              Comparer les offres <ArrowUpRight size={18} />
            </Link>
          </div>
          <OffersCards compact />
          <p className="pricing-note">
            Prix de départ HT, hors contenus, domaine, hébergement et licences. Pour une boutique ou
            une application, je chiffre votre projet après un premier échange.{" "}
            <Link href="/offres#compris">Voir le détail des frais</Link>.
          </p>
        </Container>
      </Section>
      <Section id="methode" className="studio-teaser">
        <Container className="split">
          <Image
            src="/studio.webp"
            alt="Cartes du studio Webase, origami framboise sur papier blanc et noir"
            width={1536}
            height={1024}
            sizes="(max-width:760px) 90vw, 46vw"
          />
          <div>
            <p className="eyebrow">Le studio</p>
            <h2>
              Vous parlez à celui <br />
              qui <em>développe.</em>
            </h2>
            <p className="section-description">
              Je suis Luis Doudeau, développeur web freelance à Orléans. Du premier croquis au
              dernier test sur votre téléphone, je reste votre interlocuteur. Pour commencer, vous
              pouvez me montrer un site, un plan sur papier ou me raconter votre journée de travail.
            </p>
            <Link href="/studio" className="text-link">
              Ma façon de travailler <ArrowUpRight size={18} />
            </Link>
          </div>
        </Container>
      </Section>
      <FAQSection />
      <CTASection />
    </>
  );
}
