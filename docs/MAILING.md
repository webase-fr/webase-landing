# Recevoir les demandes sur Gmail, sans mot de passe Gmail

## Incident reproduit le 24 décembre 2026

Avec la configuration locale initiale et le serveur de production local, le navigateur envoyait un POST à la Server Action de la page. La réponse HTTP 200 transportait un état d’erreur. Le journal serveur indiquait `RATE_LIMIT_NOT_CONFIGURED`. En production le filtre refuse les soumissions sans Redis partagé, avant tout appel à Resend. En développement le compteur mémoire permet de passer cette étape, mais `RESEND_API_KEY` est également vide. L’adresse de destination seule ne permet pas de transmettre le message.

Le DNS public interrogé répondait NXDOMAIN pour le TXT `resend._domainkey.mail.webase.fr` et les enregistrements MX et TXT de `send.mail.webase.fr`. Ces noms sont à confronter à ceux attribués dans le tableau de bord. Les paramètres et journaux de l’hébergement public n’étaient pas disponibles. Ne pas déduire leur contenu du fichier local.

## Circuit réel

Le formulaire valide la saisie dans le navigateur. La Server Action revalide les données avec Zod, vérifie le piège antispam et applique les limites, puis choisit le transport explicitement configuré. Le destinataire reste défini sur le serveur. Le succès exige un identifiant d’acceptation. Il faut encore contrôler la livraison en boîte.

- Si le transport ou le filtre de production est absent, la page annonce un mode brouillon. Le visiteur peut ouvrir son logiciel de messagerie avec un message prérempli ou copier le texte. Les demandes longues utilisent la copie, pour éviter de tronquer le message. L’application n’annonce aucun envoi et n’appelle aucun prestataire dans ce mode.
- En cas d’échec après soumission, le texte reste disponible. Avant de renvoyer une demande après une coupure, tenir compte d’une éventuelle acceptation tardive.
- Aucun repli automatique entre les prestataires. Le mot de passe personnel de Gmail n’est pas requis.

## Mise en service avec Resend, option recommandée

Le domaine public confirmé est `webase.fr`. La configuration locale utilise `SITE_URL=https://webase.fr`. L’expéditeur prévu est `Webase <projets@mail.webase.fr>`, avec réception sur `luis.doudeau@gmail.com`. Ce champ prépare l’envoi ; il ne signifie pas que Resend a vérifié le domaine.

1. Créer un compte [Resend](https://resend.com/), puis ajouter le sous-domaine d’envoi `mail.webase.fr`.
2. Ajouter chez le registrar les enregistrements DNS fournis par Resend et attendre le statut « verified ». Utiliser les valeurs affichées par le fournisseur, pas des valeurs copiées d’un exemple.
3. Créer une clé limitée à l’envoi sur ce domaine. La placer dans `RESEND_API_KEY`, jamais dans le code ni dans une variable NEXT_PUBLIC.
4. Définir `MAIL_FROM="Webase <projets@mail.webase.fr>"` et `MAIL_TO=luis.doudeau@gmail.com`. L’expéditeur doit appartenir au domaine vérifié. Le destinataire peut rester Gmail. Le Reply-To contient l’e-mail du client.
5. Créer une base Redis Upstash pour les compteurs d’abus, idéalement dans l’UE. Copier `UPSTASH_REDIS_REST_URL` et `UPSTASH_REDIS_REST_TOKEN`.
6. Renseigner les autres paramètres de `.env.example` dans `.env.local`, puis dans l’environnement de l’hébergeur. Les modifier dans la plateforme impose un redéploiement.
7. Exécuter `pnpm preflight`. Ce contrôle vérifie les formats et la présence de configuration sans afficher les secrets et sans envoyer de mail.
8. Depuis chaque parcours, envoyer une demande de test clairement nommée, vérifier sa livraison dans Resend et sa réception dans Gmail, puis utiliser « Répondre » pour confirmer le Reply-To. Les tests unitaires simulent les prestataires. La recette SMTP locale est distincte.

Resend documente [la configuration de domaine](https://resend.com/docs/dashboard/domains/introduction), [l’intégration Next.js](https://resend.com/docs/send-with-nextjs) et [l’idempotence](https://resend.com/docs/dashboard/emails/idempotency-keys). Redis utilise [l’API REST officielle Upstash](https://upstash.com/docs/redis/features/restapi).

## Variante SMTP et recette locale

Pour un compte SMTP déjà autorisé, choisir `MAIL_TRANSPORT=smtp`, renseigner `SMTP_HOST`, `SMTP_PORT` (587 STARTTLS ou 465 TLS direct), `SMTP_USER` et `SMTP_PASSWORD`. Conserver `MAIL_FROM`, `MAIL_TO` et les deux paramètres Redis. La clé Resend est alors inutile. Vérifier que le fournisseur autorise le domaine et mettre à jour la notice de confidentialité avec le nom du prestataire retenu. `pnpm preflight` vérifie la présence et les formats, sans authentification ni envoi.

Pour un test isolé, lancer une boîte de capture SMTP locale sur 127.0.0.1, par exemple Mailpit sur son port SMTP 1025. Utiliser des données fictives et un destinataire de test.

```sh
MAIL_TRANSPORT=smtp SMTP_HOST=127.0.0.1 SMTP_PORT=1025 MAIL_TO=studio@example.test pnpm dev --hostname 127.0.0.1
```

Tester contact, express et complet. Vérifier dans la boîte les trois références WB, Reply-To, le texte et le HTML. La capture sans authentification est réservée au développement sur boucle locale et présente un statut de test distinct. SMTP ne garantit pas la déduplication, même avec un Message-ID stable.

## Protection et confidentialité

- Champs bornés, validation client et serveur, URL http(s) contrôlées, consentement d’information vérifié.
- Texte brut et HTML échappé pour toutes les réponses ; ni pièces jointes arbitraires, ni accès à des fichiers ou URL fournis par le visiteur.
- Destinataire fixé côté serveur : le client ne peut pas utiliser l’application pour expédier à d’autres personnes.
- Piège antispam sans faux message de réussite.
- Limites atomiques : 5 tentatives par e-mail et par heure, 20 par IP de confiance si disponible, 100 globalement. Ces limites portent sur les tentatives validées, même si le fournisseur mail échoue ensuite.
- Compteurs identifiés par empreinte SHA-256 ; aucun contenu de demande dans Redis. Expiration après une heure.
- Limiteur mémoire uniquement hors production ; en production, l’absence ou la panne de Redis bloque l’envoi avec une erreur explicite.
- Ne configurer `TRUSTED_IP_HEADER` que si le proxy écrase la valeur fournie par le visiteur. Pour Vercel, utiliser `x-vercel-forwarded-for`. Les limites e-mail et globale restent actives sans IP.
- Avec Resend, clé d’idempotence fondée sur l’identifiant d’envoi et le contenu normalisé. Une nouvelle tentative identique sur la même page réutilise la clé ; Resend la conserve 24 h.
- Les journaux applicatifs ne contiennent que le code d’erreur. La journalisation automatique des arguments des Server Functions a été désactivée en développement.
- Pas de confirmation automatique envoyée à une adresse client non vérifiée.
- La mémoire de la page conserve les réponses pendant une erreur. Une fermeture ou un rechargement de page les efface.
- Nettoyer les échanges sans suite de la boîte du studio à 12 mois, conformément à la politique affichée. Configurer aussi les durées de conservation des prestataires.

## Diagnostic

| Code dans les journaux         | Action                                                       |
| ------------------------------ | ------------------------------------------------------------ |
| MAIL_NOT_CONFIGURED            | Renseigner la clé Resend et l’expéditeur                     |
| MAIL_CONFIG_INVALID            | Corriger le format des adresses                              |
| MAIL_PROVIDER_401 / 403        | Vérifier la clé, ses droits et le domaine                    |
| MAIL_PROVIDER_429              | Vérifier le quota ou la limitation du fournisseur            |
| MAIL_CONNECTION_FAILED         | Vérifier la connectivité et la disponibilité Resend          |
| MAIL_PROVIDER_INVALID_RESPONSE | Examiner le statut fournisseur, ne pas déclarer de livraison |
| RATE_LIMIT_NOT_CONFIGURED      | Configurer Redis en production                               |
| RATE_LIMIT_UNAVAILABLE         | Vérifier Redis ; aucun repli silencieux en mémoire           |

`MAIL_SMTP_FAILED` indique une panne de connexion ou un refus SMTP. Vérifier le port, TLS, les identifiants, les restrictions de sortie et les autorisations de l’expéditeur. Contrôler les événements du fournisseur puis la boîte de réception.
