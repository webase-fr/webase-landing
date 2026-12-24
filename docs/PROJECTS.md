# Réalisations

Les neuf projets suivent l’ordre de `src/content/projects.ts`. Cette liste alimente la sélection de l’accueil, le portfolio et les données structurées ItemList. Les ancres permettent de partager chaque projet, par exemple `/realisations#pomora`.

## Démonstrations interactives

Les cinq premières entrées suivent l’ordre du manifeste fourni dans `Webase-Captures/projets.json`. Chaque projet présente cinq pages, avec pour chacune une vue ordinateur et une vue mobile. Le bouton de changement de format conserve la page affichée. Les flèches du clavier changent de capture et Échap ferme la visionneuse.

| Projet      | Dossier | Interaction à essayer                   |
| ----------- | ------- | --------------------------------------- |
| Pomora      | pomora  | Filtrer la carte et choisir une table   |
| Onze Rounds | onze    | Trouver un créneau d’entraînement       |
| Orvée       | orvee   | Explorer la collection de bijoux        |
| Pli Sonore  | pli     | Écouter les trois extraits du catalogue |
| Travée      | travee  | Parcourir le carrousel de chantiers     |

Les sites fournis dans `Webase-Sites` sont autonomes. Le lien « Essayer la démo » ouvre `/demos/<slug>/index.html`. Conserver les fichiers de licence, les crédits des images et le balisage `noindex,nofollow` de chaque page de démonstration. Les marques sont fictives et les formulaires simulent la saisie sans envoi. Les démos restent en dehors du sitemap. Le portfolio est indexable.

## Autres projets

Les quatre projets suivants utilisent six captures du dossier Img. Le crédit 1042 Studio de Midlife Engineering est repris dans sa légende. Les descriptions se limitent aux interfaces visibles.

| Fichier du 21 janvier        | Usage                              |
| ---------------------------- | ---------------------------------- |
| 19.02.55                     | Pilates Circle                     |
| 19.00.14                     | Midlife Engineering                |
| 19.07.29, 19.07.52, 19.07.40 | Acro’G, accueil, métiers et équipe |
| 19.11.57                     | Voyager                            |

## Ajouter une entrée

1. Vérifier les droits et les données visibles. Placer les WebP dans `public/projects`, avec des noms minuscules séparés par des tirets.
2. Ajouter un objet dans `src/content/projects.ts`. Renseigner un `slug` unique et stable, `title`, `category`, `description` et `screens` contenant au moins un objet avec `image` et `alt`. Les champs `credit` et `url` HTTPS sont facultatifs. Le premier écran sert d’aperçu.
3. Pour une démonstration locale, ajouter `demo: true`, les fichiers dans `public/demos/<slug>` et utiliser la fonction `pages` pour associer les vues `<slug>-<page>-bureau.webp` et `<slug>-<page>-mobile.webp`. Adapter le texte d’introduction si le nombre de démos change.
4. Vérifier les aperçus, les ancres, le clavier et les liens vers les démos. Mettre à jour le contrôle de l’ordre dans `tests/e2e/site.spec.ts`, puis lancer les tests.
