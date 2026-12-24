# Publier dans le journal

Le journal existait déjà. Les quatre articles d’origine et leurs adresses sont conservés. Trois guides signés Webase complètent la sélection. Une publication est utile si elle répond à une question de prospect, illustre un arbitrage ou montre un projet documenté. Le journal apporte aussi des chemins vers les pages de services et inversement. Éviter les variations d’un même article pour chaque commune.

## Préparer un article

Créer un fichier dans `src/content/posts`, par exemple `refonte-conserver-adresses.mdx`. Le nom sans extension devient l’adresse après `/blog/`. Employer les lettres minuscules sans accent, les chiffres et les tirets. Partir de ce modèle, puis remplacer les champs.

```mdx
---
title: "Comment garder ses anciennes adresses lors d’une refonte ?"
description: "Comment inventorier les pages qui attirent des visiteurs, prévoir leurs redirections et contrôler les liens après la mise en ligne."
date: "2026-12-24"
author: "Luis Doudeau"
tags: ["Refonte", "Référencement"]
services: ["refonte-site-internet", "referencement-seo"]
draft: true
---

## Les pages à inventorier

Votre exemple, les étapes et un lien vers la [prestation de refonte](/services/refonte-site-internet).
```

- `draft: true` exclut le fichier de la liste, des routes publiques, des cartes de partage et du sitemap. Le dépôt ne contient pas d’espace privé de prévisualisation. Ne pas y mettre de contenu confidentiel.
- Pour lire le texte dans le site, mettre `draft: false` localement, lancer `pnpm dev`, puis ouvrir l’URL. Rétablir `true` avant tout partage du code si le texte n’est pas encore prêt.
- Le titre est le seul H1. Utiliser des niveaux 2 et 3 dans le corps. Vérifier les entrées de `services` dans `src/content/services.ts`. Le premier mot-clé figure sur le visuel de partage. Privilégier des intitulés courts.
- Les dates doivent rester entre guillemets. Ajouter `updated` lors d’une révision de fond. Une date future ne programme pas la publication.
- Pour publier, retirer `draft` ou le passer à `false`, relire le texte puis lancer `pnpm check && pnpm build` et déployer. Avec le serveur de production local lancé, `pnpm seo` vérifie le sitemap, les titres et les canoniques. La liste, les liens, le temps de lecture estimé, le visuel, les dates et les données BlogPosting suivent le fichier.
- Le MDX est réservé aux fichiers locaux de confiance. Si un article change d’adresse, conserver une redirection permanente dans `next.config.ts`.

## Sujets à tester

1. Comment comparer deux devis quand un prestataire facture un abonnement et l’autre un forfait ? Présenter le coût sur trois ans et les frais de sortie.
2. Quelles pages garder pendant une refonte ? Montrer un exemple de tableau de redirections anonymisé.
3. Agence web ou développeur indépendant à Orléans ? Expliquer les besoins de disponibilité, de production de contenus et de maintenance.
4. Comment photographier un chantier pour une galerie d’artisan ? Décrire les vues utiles et les précautions à prendre avant publication.
5. Quel premier flux automatiser dans une PME ? Partir d’un cas réel autorisé et détailler les limites de l’outil.

Après quelques semaines, examiner dans Search Console les requêtes et les clics par article. Relier les sujets aux questions effectivement reçues. La fréquence doit rester compatible avec une relecture personnelle.
