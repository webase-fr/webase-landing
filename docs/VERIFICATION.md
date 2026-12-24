# Vérification du 24 décembre 2026

Ce compte rendu décrit les contrôles du build de production local avant publication. Le domaine webase.fr a été consulté pour la comparaison SEO. Ces tests ne nécessitent aucune modification DNS ni aucun envoi à une adresse externe.

## Code et parcours

- `pnpm check` réussit avec ESLint, TypeScript strict et 67 tests dans 9 fichiers. `pnpm build` termine sans erreur. `pnpm audit --prod` ne signale aucune vulnérabilité connue à la date du contrôle.
- `pnpm smoke` valide 25 routes ou variantes et 78 liens internes. `pnpm seo` vérifie les 25 URL du sitemap et les 16 images de partage. La [comparaison avec les 21 pages publiques](SEO.md) porte sur les réponses HTML, sans accès à Search Console.
- `pnpm test:e2e` passe les 46 tests sur Chromium et Firefox. La suite couvre le menu, la galerie au clavier, le retour du focus, les FAQ, les choix d’offres, le coût de première année, la saisie et la navigation des briefs, l’hydratation et le défilement. Les contrôles de largeur sur 12 pages passent à 320, 390, 768, 1 024 et 1 440 px.
- Axe ne relève aucune violation pour les règles WCAG 2 A/AA et 2.1 AA sélectionnées sur 12 vues à 390 px dans les deux navigateurs. La légende de galerie conserve son contraste pendant la transition. Une vérification au lecteur d’écran, sur Safari et sur appareils physiques reste utile.
- Captures Chromium pendant les itérations sur les URL du sitemap, les deux briefs et la 404 à 390, 768, 1 280 et 1 680 px. Nouvelle passe sur 16 pages dont les huit services à 375, 390, 768 et 1 280 px. Contrôles complémentaires à 375 px du détail des coûts, de la galerie agrandie et du brouillon. Les captures locales sont dans `.cache/revue/` et les captures Playwright dans `.cache/visual-review/`, hors Git.

## Premier écran, navigation et tarifs

La nouvelle composition a été contrôlée sur 15 formats de 320 × 568 à 1 920 × 1 080 px. Les captures dans `.cache/revue/art/` couvrent le déplacement de la lumière dans Firefox, la scène fixe dans Chromium avec réduction des animations et les cartes tarifaires à cinq largeurs. Les contrôles automatisés vérifient le centrage, la position des réalisations sous le premier écran, la largeur constante de la navigation, son arrondi au défilement et l’alignement des boutons des offres.

Lors de la dernière passe, les captures Firefox à 1 440 px montrent les plis et le reflet à trois positions de défilement sans intervention de la souris. Sur Chromium avec écran tactile simulé, le décor se déplace au défilement et reste fixe lorsque la réduction des animations est demandée.

Le contrôle de netteté comprend des captures à densité simple et double dans Firefox, à densité double dans Chromium et à densité triple sur téléphone simulé. À 1 440 × 900 px et densité double, le canevas WebGL passe de 2 200 × 1 268 à 2 880 × 1 660 px. Sur Firefox, le compteur de dessins reste stable au repos après les déplacements du pointeur et le défilement. Les comparaisons locales se trouvent dans `.cache/revue/quality/`.

Les trois fiches d’offre de l’accueil sont vérifiées dans les deux navigateurs avec ouverture, lecture des montants, fermeture au clavier, retour du focus et passage au devis prérempli. Le lien direct de chaque carte est testé au toucher dans Chromium. Axe ne relève aucune violation des règles sélectionnées dans les trois fiches ouvertes. Les tests parcourent aussi les huit liens de l’annuaire et contrôlent l’accès au budget et la destination du bouton de contact. Les captures des vues de service, de l’annuaire et des offres couvrent 320, 390, 768 et 1 440 px.

Les 56 captures du portfolio ont été décodées par le navigateur lors de l’intégration des projets. Le choix de L’évolutif ouvre le brief express avec la bonne offre.

Les 25 pages des cinq sites de démonstration ont été ouvertes à 390 et 1 440 px. Vérification du noindex, des menus mobiles, des filtres, du changement de piste du lecteur et des messages de simulation des formulaires. Aucun envoi externe.

## Accueil dans Lighthouse

Mesures de laboratoire sur le serveur local en mode production, dernière passe dans Chrome.

| Profil     | Performance | Accessibilité | Bonnes pratiques | SEO |   LCP | CLS | Temps de blocage total |
| ---------- | ----------: | ------------: | ---------------: | --: | ----: | --: | ---------------------: |
| Mobile     |          95 |           100 |              100 | 100 | 3,0 s |   0 |                  10 ms |
| Ordinateur |         100 |           100 |              100 | 100 | 0,7 s |   0 |                   0 ms |

Le LCP mobile est associé au décor de la première section. Son fichier AVIF de 32 Ko est préchargé en priorité haute jusqu’à 900 px de large. La dernière mesure à 3,0 s dépasse encore l’objectif de 2,5 s. Les polices sont locales et préchargées. Vérifier la compression, le cache et le chargement à froid sur l’hébergement retenu. Après publication, suivre le LCP, l’INP et le CLS réels au 75e centile. Ces mesures locales ne permettent pas de conclure sur l’expérience en production ou le classement.

## Réception des demandes

L’incident d’origine a été reproduit sur le serveur de production local avant refonte. Le POST renvoyait HTTP 200 avec un échec métier `RATE_LIMIT_NOT_CONFIGURED`. Le serveur bloquait avant l’appel à Resend. En développement, la clé Resend manquait également. L’origine d’une panne sur l’hébergement public reste à confirmer dans ses journaux.

Deux passages des trois formulaires depuis Chromium ont donné six messages reçus par un serveur SMTP local de capture en développement. Vérification du destinataire de test, de la référence, du Reply-To, du texte et du HTML. En production locale sans configuration, le brief express a produit un lien de messagerie prérempli et un texte copiable avec zéro POST. Aucune livraison externe n’a été simulée dans l’interface.

**Le contrôle de mise en service `pnpm preflight` échoue encore avec l’environnement local.** En simulant Vercel, il manque `RESEND_API_KEY`, `UPSTASH_REDIS_REST_URL` et `UPSTASH_REDIS_REST_TOKEN`. Sur cette plateforme les coordonnées par défaut viennent de [Vercel](https://vercel.com/legal/privacy-notice). Sur un autre hébergement, définir aussi `HOSTING_NAME`, `HOSTING_ADDRESS` et `HOSTING_CONTACT`. Suivre [le guide de réception](MAILING.md) pour vérifier le domaine, renseigner l’environnement, déployer et contrôler les trois parcours jusque dans Gmail. La livraison réelle et le fonctionnement du compteur Redis distant restent à vérifier.
