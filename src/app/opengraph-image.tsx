import { ogSize, renderOgImage } from "@/lib/og-image";
export const alt = "Webase — Création de sites internet et d’applications à Orléans.";
export const size = ogSize;
export const contentType = "image/png";
export default function OpenGraphImage() {
  return renderOgImage({
    label: "DÉVELOPPEUR WEB INDÉPENDANT · ORLÉANS",
    title: "Sites web et applications",
    accent: "sur mesure à Orléans.",
    footer: "Sites internet, applications web et mobiles pour indépendants, TPE et PME.",
  });
}
