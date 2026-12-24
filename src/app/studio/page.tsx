import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { MethodSection } from "@/components/sections/MethodSection";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceArea } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { businessNode, founderNode, graph } from "@/lib/structured-data";
export const metadata = pageMetadata(
  "Luis Doudeau, développeur web freelance à Orléans",
  "/studio",
  "Webase, c’est Luis Doudeau : développeur web et mobile indépendant à Orléans. Sites internet, applications et plateformes sur mesure, avec un interlocuteur direct.",
);
export default function StudioPage() {
  return (
    <>
      <JsonLd data={graph(founderNode(), businessNode())} />
      <Container className="portrait" id="luis-doudeau">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Le studio", path: "/studio" },
          ]}
        />
        <div className="split">
          <div>
            <p className="eyebrow">Le studio indépendant</p>
            <h1>
              Webase, c’est <br />
              <em>Luis Doudeau.</em>
            </h1>
            <p className="intro-description">
              Je suis développeur web freelance à Orléans. Je dessine les interfaces, j’écris le
              code et je vous accompagne une fois le site en ligne.
            </p>
            <Link className="text-link" href="/contact">
              M’écrire directement <ArrowUpRight size={17} />
            </Link>
          </div>
          <figure>
            <Image
              src="/studio.webp"
              alt="Les deux cartes de visite de Webase, sur tranche framboise"
              width={1536}
              height={1024}
              sizes="(max-width:760px) 90vw, 50vw"
              preload
            />
            <figcaption>Webase &nbsp; / &nbsp; Orléans, France</figcaption>
          </figure>
        </div>
      </Container>
      <Section className="letter">
        <Container className="split">
          <h2>
            Mon point <br />
            de <em>départ.</em>
          </h2>
          <div>
            <p>« Qu’est-ce que votre client essaie de faire quand il arrive sur votre site ? »</p>
            <p>
              Quand un artisan me parle d’une galerie, je veux savoir ce qu’il montre pendant ses
              rendez-vous. Des finitions vues de près ? Une rénovation avant et après les travaux ?
              La réponse change les photos à choisir, leur ordre et la place du formulaire.
            </p>
            <p>
              Vous hésitez entre{" "}
              <Link className="faq-link" href="/blog/agence-web-ou-freelance-orleans">
                un freelance et une agence web à Orléans
              </Link>{" "}
              ? Je travaille seul. C’est moi qui prépare le devis et qui transforme vos retours en
              une nouvelle version que vous pouvez essayer directement.
            </p>
            <p>
              Pour le développement, je travaille avec TypeScript, React, Next.js et Node.js. Je
              peux aussi reprendre une application existante, documenter son fonctionnement et en
              assurer la maintenance.
            </p>
            <Link href="/realisations" className="text-link">
              Voir les projets <ArrowUpRight size={17} />
            </Link>
          </div>
        </Container>
      </Section>
      <MethodSection />
      <Section id="zone-intervention">
        <Container className="split">
          <div>
            <p className="eyebrow">Zone d’intervention</p>
            <h2>
              Depuis <em>Orléans,</em>
              <br />
              partout en France.
            </h2>
          </div>
          <div>
            <p>
              J’accompagne les indépendants et les entreprises des 22 communes d’
              {serviceArea.metropolis} et du Loiret. À distance, nous pouvons commenter ensemble la
              maquette en visio et tester le site sur une adresse de prévisualisation.
            </p>
            <details>
              <summary>
                Les communes de la métropole <span>+</span>
              </summary>
              <ul className="area-list">
                {serviceArea.communes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </details>
          </div>
        </Container>
      </Section>
      <CTASection />
    </>
  );
}
