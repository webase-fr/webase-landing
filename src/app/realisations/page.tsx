import { projects } from "@/content/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/ui/PageIntro";
import { CTASection } from "@/components/sections/CTASection";
import { pageMetadata, absoluteUrl } from "@/lib/metadata";
import { graph } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
export const metadata = pageMetadata(
  "Réalisations web du studio à Orléans",
  "/realisations",
  "Sites vitrines, magazines et interfaces interactives. Parcourez les projets du studio Webase à Orléans et découvrez chaque écran en détail.",
);
export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={graph({
          "@type": "ItemList",
          itemListElement: projects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: absoluteUrl("/realisations#" + p.slug),
            image: absoluteUrl(p.screens[0].image),
          })),
        })}
      />
      <PageIntro
        breadcrumbs={[
          { name: "Accueil", path: "/" },
          { name: "Réalisations", path: "/realisations" },
        ]}
        eyebrow="Réalisations web du studio à Orléans"
        eyebrowInTitle
        title={
          <>
            Projets <em>choisis.</em>
          </>
        }
        description="Choisir un cours de boxe, écouter un disque ou parcourir une carte. Les cinq premières réalisations sont des sites de démonstration pour des marques fictives. Vous pouvez les essayer sur ordinateur et mobile."
      />
      <Container>
        <ProjectGrid projects={projects} />
      </Container>
      <CTASection />
    </>
  );
}
