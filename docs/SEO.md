# Stratégie SEO de Webase

## Audit du 24 décembre 2026

Le build initial a été contrôlé avant intervention. Le sitemap et les réponses HTML publiques de webase.fr ont ensuite été comparés à la nouvelle version. Les 21 URL déjà listées ont les mêmes titres, descriptions, canoniques et directives robots. Les 8 pages de services et les 4 articles d’origine restent accessibles à leur adresse. Les H1 des pages de vente ont été clarifiés, en gardant les métiers et la localisation. Le journal a maintenant son fil d’Ariane et les articles disposent d’une image spécifique. Le portfolio, auparavant vide et exclu, ajoute une URL avec 9 projets et un ItemList. Trois nouveaux guides portent le sitemap à 25 URL. Les 25 pages statiques des cinq démonstrations restent en noindex et hors sitemap. Les ancres des projets partagent cette page canonique.

Les mesures locales ne décrivent ni le trafic ni les classements. Les données Search Console, les liens entrants et les statistiques de conversion n’étaient pas disponibles. L’ancien diagnostic de désindexation ci-dessous est historique. Le robots.txt public observé le 24 décembre autorisait bien l’exploration.

## Intentions et priorités

Recherche qualitative sur les résultats français autour de « agence web Orléans », « développeur web freelance Orléans », « création site internet Orléans prix vitrine » et « refonte site artisan Loiret ». Des offres chiffrées apparaissent notamment chez [Ambroise Boutrin](https://www.ambroise-boutrin.fr/services), [Atmédia](https://www.atmedia.fr/expertises/digital/creation-site-internet-orleans/) et [Orena](https://www.orena-studio.fr/). Évaluation relative, sans volumes ni difficulté chiffrée.

| Priorité | Requêtes et intention                                                                                          | Destination et réponse                                                                                                                       |
| -------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Haute    | Webase, site web Orléans, création de site internet à Orléans                                                  | Accueil, identité, implantation, galerie et premier devis. Concurrence locale élevée hors marque.                                            |
| Haute    | Prix site vitrine artisan Orléans, devis site internet Loiret, coût site 5 pages                               | Fiche vitrine pour le métier, offres pour le coût annuel, article pour les facteurs qui modifient un devis. Demandes proches d’une décision. |
| Haute    | Développeur web freelance Orléans, agence web Orléans ou indépendant                                           | Studio, identité de Luis, méthode et zone. L’expression nationale « agence web » est trop large pour justifier une page dédiée.              |
| Haute    | Refonte site internet sans perdre le référencement, référencement local Orléans                                | Fiches refonte et SEO, article local, sujet de journal sur la migration. Problème concret sur un site déjà en ligne.                         |
| Ciblée   | Application métier sur mesure Loiret, boutique click and collect Orléans, maintenance de site internet Orléans | Fiches distinctes, fonctionnalités, limites, budget ou cadrage, liens vers le brief adapté.                                                  |

Pour la publication, comparer les 28 jours avant et après à périmètre stable, puis vérifier une période plus longue si le volume est faible. Distinguer marque, recherches locales et articles. Examiner les pages exclues, les 404, les canoniques choisies, les clics et les demandes qualifiées. Voir [le journal](JOURNAL.md).

## Guides et recherches associées

- [Agence web ou freelance à Orléans](../src/content/posts/agence-web-ou-freelance-orleans.mdx) aborde le choix du prestataire, le coût de la première année et la comparaison de deux devis. La page du studio y renvoie. Le guide relie les offres à l’exemple Travée, identifié comme une démonstration.
- [Refonte et référencement](../src/content/posts/refonte-site-referencement.mdx) détaille les choix de conservation, redirection et suppression. Il complète la page de refonte et celle du référencement local.
- [Application web ou mobile](../src/content/posts/application-web-ou-mobile.mdx) répond aux besoins des équipes terrain avec un scénario de test hors connexion. Le guide renvoie aux trois services de développement applicatif.

Les offres locales de [Guillaume Whornat](https://www.whornat.com/creation-de-site-internet-a-orleans/) et de [La Couleur du Web](https://lacouleurduweb.com/) illustrent la concurrence sur les recherches de création de sites et d’applications métier. Les choix éditoriaux suivent les recommandations de Google sur [la rédaction et les mots clés](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=fr), [les liens internes](https://developers.google.com/search/docs/crawling-indexing/links-crawlable?hl=fr) et [l’identification des auteurs](https://developers.google.com/search/docs/appearance/structured-data/article?hl=fr).

## Historique du 24 octobre 2026

- **Production désindexée.** `SITE_URL` n’était pas défini sur Vercel. Résultat : `robots.txt` en `Disallow: /`, `noindex, nofollow` sur toutes les pages, canonical `http://localhost:3000` et sitemap vide. Lighthouse SEO : 66/100. C’était le blocage principal.
- **Une version ancienne est encore dans l’index.** Google affiche d’anciens tarifs (490 € / 990 €) pour `webase.fr` : il faut demander une nouvelle exploration.
- **Une seule page couvrait tous les services.** Applications web et mobiles, SaaS, e-commerce, SEO et maintenance n’avaient pas de page qui leur soit propre.
- **H1 sans intitulé descriptif, aucune donnée structurée.** L’image de partage n’apparaissait que sur l’accueil, car l’objet `openGraph` de chaque page écrasait celui du layout.
- **Performances déjà très bonnes, à préserver.** Lighthouse production : 99 sur mobile, 100 sur desktop, CLS 0.

## Architecture

| Page                                      | Intention principale                                                 |
| ----------------------------------------- | -------------------------------------------------------------------- |
| `/`                                       | création de site internet Orléans, développeur web Orléans, marque   |
| `/services`                               | hub : services web à Orléans                                         |
| `/services/creation-site-vitrine`         | création de site vitrine (Orléans), prix d’un site vitrine           |
| `/services/creation-site-e-commerce`      | création de site e-commerce / boutique en ligne                      |
| `/services/refonte-site-internet`         | refonte de site internet, migration sans perte de SEO                |
| `/services/developpement-application-web` | application web sur mesure, logiciel métier, outils internes, API    |
| `/services/creation-application-mobile`   | application mobile iOS et Android                                    |
| `/services/developpement-saas-mvp`        | développement SaaS, création de MVP                                  |
| `/services/referencement-seo`             | référencement naturel SEO Orléans, référencement local               |
| `/services/maintenance-site-internet`     | maintenance de site, performance, sécurité                           |
| `/offres`                                 | prix d’un site internet, tarifs                                      |
| `/studio`                                 | Luis Doudeau, développeur web freelance Orléans (personne et marque) |
| `/blog/*`                                 | questions informationnelles (prix, préparation, référencement local) |
| `/contact`, `/estimation`                 | conversion                                                           |

Règles :

- **Une intention par page.** Le titre, le H1 et la description d’une page de service ne doivent pas viser la requête d’une autre page. `tests/seo.test.ts` vérifie que slugs, titres et descriptions sont uniques.
- **Aucune page par commune.** Les pages-villes au contenu similaire sont des pages satellites au sens des règles anti-spam de Google. La zone d’intervention est décrite une seule fois, sur `/studio`, avec les 22 communes d’Orléans Métropole, et dans `areaServed`.
- **Maillage interne.**
  - L’accueil renvoie vers chaque service. Le footer liste les 8 services sur toutes les pages.
  - Chaque service renvoie vers 3 services liés. Chaque article renvoie vers ses services (`services` dans le frontmatter).
  - La FAQ renvoie vers les pages utiles.
- **Ajouter un service** : une entrée dans `src/content/services.ts` avec un contenu réellement spécifique. Page, sitemap, footer, hub, JSON-LD et image de partage sont générés automatiquement.
- **Changer une URL** : ajouter une redirection permanente dans `next.config.ts`, comme `/blog/hello-world`.

## Technique

- `src/lib/metadata.ts` : origine canonique, règle d’indexation (`isIndexable`), `pageMetadata` avec l’image de partage.
- `src/lib/structured-data.ts` :
  - `LocalBusiness` et `Person` sur l’accueil et `/studio`, plus `WebSite` (avec `alternateName` : WeBase, We base) sur l’accueil seulement.
  - `Service` sur chaque service, `OfferCatalog` sur `/offres`, `BlogPosting` sur les articles, `BreadcrumbList` partout où un fil d’Ariane est visible.
  - Aucun avis, note, téléphone ni adresse de rue : rien de tout cela n’est publié par ailleurs. Webase n’accueille pas de clients dans un local.
  - Pas de `FAQPage` : Google ne l’affiche plus depuis mai 2026.
- `/realisations` est indexable. Si tous les projets sont retirés, prévoir à nouveau une directive noindex et une page vide adaptée.
- Le sitemap ne publie `lastmod` que pour les articles (champ `updated` du frontmatter). Google ignore `priority` et `changefreq`.
- `pnpm seo` (serveur lancé) parcourt le sitemap et contrôle title, description, canonical, robots, H1 unique, réponse des images de partage, liens entrants internes, présence des attributs alt et syntaxe du JSON-LD.

## Actions externes, par priorité

1. **Déployer, puis Google Search Console.**
   - Ajouter la propriété de domaine `webase.fr` (vérification DNS).
   - Soumettre `https://webase.fr/sitemap.xml`.
   - Demander l’indexation de l’accueil, de `/services` et des 8 pages de services.
   - Surveiller le rapport « Pages ».
2. **Google Business Profile.** Créer une fiche d’établissement de service :
   - Nom réel « Webase », sans mot-clé ajouté.
   - Adresse masquée, zone desservie : Orléans, Orléans Métropole, Loiret (20 zones maximum).
   - Catégorie principale : la plus proche de « Concepteur de sites Web » dans l’interface, avec le moins de catégories possible.
   - Lien vers `https://webase.fr`, description fidèle au site, photos de travaux réels.
   - Ajouter ensuite l’URL de la fiche dans `site.profiles`.
3. **Bing Webmaster Tools.** Importer la propriété depuis Search Console.
4. **Avis authentiques.** Les demander à chaque client satisfait via le lien de la fiche, et répondre à chacun. Ne jamais en acheter ni en rédiger.
5. **Profils et citations cohérents** : LinkedIn, GitHub, Malt, Codeur, PagesJaunes, La Fabrique du Net, annuaire-entreprises.data.gouv.fr. Mêmes nom, ville, site et e-mail partout. Ajouter les profils maintenus à `site.profiles`.
6. **Écosystème local** : LAB’O Village by CA, Digital Loire Valley, CCI Loiret, Initiative Loiret, réseaux d’entreprises. Ils apportent des liens et des mentions locales légitimes. Pas d’achat de liens.
7. **Études de cas** avec périmètre, rôle exact et résultats vérifiables, après accord des personnes concernées.

## Contenus à produire ensuite

Uniquement s’ils apportent une réponse utile, signés et relus :

- WordPress ou développement sur mesure ?
- Combien coûte une application mobile ou un MVP ?
- Études de cas de projets réels, avec mesures de performance avant et après.

Mettre à jour `updated` seulement lors d’une modification significative : changer la date sans changer le fond n’aide pas et peut nuire.

## Suivi

Mensuellement dans Search Console :

- impressions et clics par page ;
- requêtes « Orléans » ;
- pages non indexées ;
- Core Web Vitals (seuils : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1).

Ajuster titres et contenus à partir des requêtes réelles, pas d’hypothèses.
