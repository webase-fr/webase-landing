import { PageIntro } from "@/components/ui/PageIntro";
import { Container } from "@/components/ui/Container";

import { MethodSection } from "@/components/sections/MethodSection";
import { CTASection } from "@/components/sections/CTASection";
import { ServiceCards } from "@/components/sections/ServiceCards";

import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Services web à Orléans : sites, applications et SEO",
  "/services",
  "Site vitrine, e-commerce, refonte, application web et mobile, SaaS, SEO et maintenance : les services de Webase, développeur web indépendant à Orléans.",
);
export default function ServicesPage() {
  return (
    <div className="service-hub">
      <PageIntro
        breadcrumbs={[
          { name: "Accueil", path: "/" },
          { name: "Services", path: "/services" },
        ]}
        eyebrow="Services de développement web · Orléans"
        eyebrowInTitle
        title={
          <>
            Sites, applications <br />
            <em>et suivi.</em>
          </>
        }
        description="Pour la création de votre site web à Orléans, la refonte d’une boutique ou le développement d’un logiciel métier, je vous accompagne de la première maquette à la maintenance."
      />
      <Container>
        <ServiceCards hub />
      </Container>
      <MethodSection />
      <CTASection />
    </div>
  );
}
