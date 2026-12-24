import { z } from "zod";
const asset = z.string().regex(/^\/projects\/[a-z0-9-]+\.webp$/);
const screen = z.object({
  image: asset,
  mobile: asset.optional(),
  label: z.string().optional(),
  alt: z.string().min(1),
});
export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  category: z.string().min(1),
  description: z.string().min(1),
  demo: z.boolean().optional(),
  credit: z.string().optional(),
  url: z.url({ protocol: /^https$/ }).optional(),
  screens: z.array(screen).min(1),
});
export type Project = z.infer<typeof projectSchema>;
function pages(slug: string, entries: [string, string, string][]) {
  return entries.map(([page, label, alt]) => ({
    image: `/projects/${slug}-${page}-bureau.webp`,
    mobile: `/projects/${slug}-${page}-mobile.webp`,
    label,
    alt,
  }));
}
export const projects = z.array(projectSchema).parse([
  {
    slug: "pomora",
    title: "Pomora",
    category: "Trattoria italienne",
    demo: true,
    description:
      "Avant de réserver une table, on veut savoir ce qu’on va manger. Chez Pomora, la carte se parcourt par service, des antipasti aux desserts. La réservation reste à portée de main sur téléphone.",
    screens: pages("pomora", [
      ["accueil", "Accueil", "Pomora, rigatoni sur une nappe à carreaux et lettrage rouge tomate"],
      ["carte", "La carte", "Menu de la trattoria avec filtres par famille de plats"],
      ["maison", "La trattoria", "La salle du restaurant et l’histoire de la maison"],
      ["venir", "Infos pratiques", "Horaires et accès à la trattoria à Marseille"],
      ["reserver", "Réservation", "Sélection du jour et de l’heure de réservation"],
    ]),
  },
  {
    slug: "onze",
    title: "Onze Rounds",
    category: "Club de boxe anglaise",
    demo: true,
    description:
      "Une photo en noir et blanc pour entrer dans le club, du jaune vif pour se repérer. Un débutant peut choisir un cours, vérifier les horaires de la semaine et préparer sa séance d’essai.",
    screens: pages("onze", [
      [
        "accueil",
        "Accueil",
        "Onze Rounds, portrait de boxeur en noir et blanc et accès au planning",
      ],
      ["club", "Le club", "Présentation du club de boxe et des équipements"],
      ["cours", "Les cours", "Comparaison des cours de boxe et de préparation physique"],
      ["planning", "Planning", "Créneaux d’entraînement classés par jour et par niveau"],
      ["essai", "Séance d’essai", "Formulaire pour choisir une première séance de boxe"],
    ]),
  },
  {
    slug: "orvee",
    title: "Orvée",
    category: "Maison de joaillerie",
    demo: true,
    description:
      "Un bijou se découvre d’abord porté, puis en détail. Des portraits de la collection Sillage au choix d’un rendez-vous, la mise en page laisse toute la place aux matières et aux gestes de l’atelier.",
    screens: pages("orvee", [
      ["accueil", "Accueil", "Orvée, gros plan sur une créole en or portée à l’oreille"],
      [
        "collection",
        "Collection",
        "Catalogue de la collection Sillage et filtres par type de bijou",
      ],
      ["maison", "La maison", "Photographie et récit de la maison de joaillerie"],
      ["mesure", "Sur mesure", "Présentation de la création d’un bijou sur mesure"],
      ["rendez-vous", "Rendez-vous", "Choix d’un rendez-vous avec la maison Orvée"],
    ]),
  },
  {
    slug: "pli",
    title: "Pli Sonore",
    category: "Label indépendant",
    demo: true,
    description:
      "Une pochette, un vinyle et un bouton d’écoute. Les trois extraits du catalogue se lancent directement depuis les pages du label. Le lecteur reste accessible pendant le défilement.",
    screens: pages("pli", [
      ["accueil", "Accueil", "Pli Sonore, pochette illustrée de Nappe solaire et lecteur audio"],
      ["disques", "Disques", "Catalogue des disques et pochettes illustrées"],
      ["artistes", "Artistes", "Portrait et présentation de Lio Venn"],
      ["agenda", "Agenda", "Liste des concerts par date et par artiste"],
      ["label", "Le label", "Présentation du label marseillais et de son univers musical"],
    ]),
  },
  {
    slug: "travee",
    title: "Travée",
    category: "Gros œuvre et génie civil",
    demo: true,
    description:
      "Du béton brut, des lignes franches et les ouvrages au premier plan. La visite relie chaque savoir-faire à des chantiers concrets, puis permet de décrire un projet de construction.",
    screens: pages("travee", [
      ["accueil", "Accueil", "Travée, structure en béton du Parvis à Nantes et grue de chantier"],
      ["expertises", "Expertises", "Liste dépliable des spécialités du bâtiment"],
      ["ouvrages", "Ouvrages", "Galerie des chantiers et fiche du Parvis"],
      ["entreprise", "Entreprise", "Présentation de l’entreprise et plans de chantier"],
      ["contact", "Contact", "Formulaire de demande pour un projet de construction"],
    ]),
  },
  {
    slug: "pilates-circle",
    title: "Pilates Circle",
    category: "Site vitrine · Sport",
    description:
      "La photo montre le geste et la machine en pleine largeur. Le tarif de départ et la demande de rappel restent dans le même écran, au premier plan.",
    screens: [
      {
        image: "/projects/pilates.webp",
        alt: "Pilates Circle by Cult, séance sur reformer et formulaire de rappel sur fond terre cuite",
      },
    ],
  },
  {
    slug: "midlife",
    title: "Midlife Engineering",
    category: "Interface audio",
    description:
      "Le synthétiseur occupe le centre de la page. Ses touches et ses potentiomètres reprennent les repères d’un instrument physique. La typographie passe derrière lui pour laisser les commandes au premier plan.",
    credit: "Crédit figurant sur l’interface — 1042 Studio",
    screens: [
      {
        image: "/projects/midlife.webp",
        alt: "Synthétiseur noir au-dessus du lettrage monumental Midlife Engineering",
      },
    ],
  },
  {
    slug: "acro-g",
    title: "Acro’G",
    category: "Site vitrine · Travaux en hauteur",
    description:
      "Comment montrer le métier de cordiste à quelqu’un qui cherche à faire nettoyer sa façade ? Après la vue rapprochée du matériel, une galerie permet de repérer chaque intervention en images et de demander un devis.",
    screens: [
      {
        image: "/projects/acro-g.webp",
        alt: "Accueil d’Acro’G, mousqueton de sécurité et accès à la demande de devis",
      },
      {
        image: "/projects/acro-metiers.webp",
        alt: "Galerie des interventions, de l’élagage au nettoyage de façades",
      },
      {
        image: "/projects/acro-equipe.webp",
        alt: "Présentation de l’entreprise et cordiste sur une façade",
      },
    ],
  },
  {
    slug: "voyager",
    title: "Voyager",
    category: "Magazine de voyage",
    description:
      "Un titre qui prend toute la largeur, puis deux photographies côte à côte. Le sommaire de ce magazine de voyage commence par les images, comme une double page imprimée.",
    screens: [
      {
        image: "/projects/voyager.webp",
        alt: "Voyager, titre blanc sur fond noir au-dessus d’un diptyque photographique",
      },
    ],
  },
]);
