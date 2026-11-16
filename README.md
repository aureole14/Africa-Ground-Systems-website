# AGS

Vitrine de l'entreprise AGS : présentation, domaines d'expertise, galerie et contact. Un espace interne permet de publier les textes et les photos.

Le contenu livré au départ est un point de départ. Remplacez-le depuis l'espace interne par les vrais textes d'AGS.

## Stack

| Rôle | Choix |
| --- | --- |
| Site et espace interne | [Next.js](https://nextjs.org) (App Router) + TypeScript |
| Interface | Tailwind CSS + [shadcn/ui](https://ui.shadcn.com) |
| Contrôle des formulaires | Zod |
| Contenu | `data/content.json` et images dans `public/uploads/` |
| Accès interne | Mot de passe partagé, cookie de session signé |
| Collaboration | Git, branches, pull requests, vérification automatique |

Un seul projet sert le site public et l'administration. Les formulaires s'enregistrent côté serveur. Les textes et les photos sont des fichiers du dépôt : une pull request peut donc porter une phrase ou une image, et l'autre personne la relit avant qu'elle arrive sur `main`.

Cette organisation convient à deux personnes qui démarrent. Le jour où le site est hébergé et reçoit beaucoup de médias, le disque de l'hébergeur ne conserve pas les fichiers locaux (c'est le cas sur Render). Il faudra alors une base PostgreSQL et un stockage d'objets. Le code actuel reste le bon point de départ.

## Lancer le site

Node.js 22 ou plus récent.

```bash
npm install
npm run dev
```

Le site est sur [http://127.0.0.1:3847](http://127.0.0.1:3847).

L'espace interne est sur [http://127.0.0.1:3847/admin](http://127.0.0.1:3847/admin).

Tant que `ADMIN_PASSWORD` n'est pas défini, le mot de passe local est `ags-demo`. Avant une mise en ligne, copiez `.env.example` vers `.env.local` et changez les deux valeurs :

```bash
cp .env.example .env.local
```

- `ADMIN_PASSWORD` : mot de passe de l'espace interne
- `SESSION_SECRET` : chaîne longue et aléatoire qui signe le cookie

## Commandes

```bash
npm test       # règles du contenu, session, images
npm run lint   # eslint
npm run build  # compilation de production
npm start      # sert le build. Le port vient de PORT, sinon 3000
```

En production, le serveur écoute sur `0.0.0.0` et le port `PORT`.

## Travailler avec une collaboratrice

Le détail est dans [CONTRIBUTING.md](CONTRIBUTING.md).

1. Publiez le projet sur GitHub et invitez votre collaboratrice avec le droit d'écriture.
2. Chacune crée une branche (`feature/…` pour le code, `contenu/…` pour les textes et les photos).
3. La pull request vers `main` est relue, la vérification automatique passe, puis la branche est fusionnée.

Les messages et candidatures envoyés depuis le site restent sur la machine qui fait tourner le site (voir « Pièces jointes et candidatures »). Ces fichiers sont ignorés par Git, comme le mot de passe.

## Pages

- `/` accueil
- `/a-propos` histoire, vision et méthode
- `/expertises` pôles techniques (sport, paysage & environnement, matériels & équipements)
- `/realisations` réalisations et fiches projet
- `/engagements` engagements qualité, environnement, sécurité, transmission
- `/carrieres` offres d'emploi et candidature (CV, lettre de motivation)
- `/contact` demande de projet (pièce jointe possible)
- `/admin` espace interne : messages, candidatures et pièces jointes ; anciennes rubriques de contenu

Les anciennes adresses `/entreprise` et `/galerie` redirigent vers `/a-propos` et `/realisations`.

Les pages À propos à Contact et le footer proviennent de la version réalisée avec Google AI Studio (`ags_website`), intégrée au projet. Leurs composants sont dans `components/site/` et leurs données dans `data/site/`. Depuis cette fusion, les onglets Présentation, Expertises, Valeurs et Photos de l'espace interne ne sont plus affichés sur le site public (un avertissement le rappelle dans chaque onglet).

## Pièces jointes et candidatures

Les formulaires Contact et Carrières enregistrent réellement les demandes : la confirmation ne s'affiche qu'après l'écriture de la fiche et de ses fichiers.

| Élément | Emplacement (développement) |
| --- | --- |
| Messages de contact | `data/messages.json` |
| Candidatures | `data/applications.json` |
| Pièces jointes | `data/private/` (jamais servi publiquement) |

Ces trois emplacements sont ignorés par Git. Les fichiers ne se téléchargent que depuis l'espace interne, par un administrateur connecté (`/admin/fichiers/…`), toujours en pièce jointe.

Contrôles appliqués : type réel reconnu par la signature du fichier (et non par son nom), extension cohérente, taille limitée (Contact : 25 Mo ; CV et lettre : 5 Mo chacun), nom de fichier aléatoire sur le disque. Formats : PDF, DOC, DOCX, DWG, JPG, PNG pour le contact ; PDF, DOC, DOCX pour les candidatures.

### Avant la mise en production

Le système n'est **pas prêt pour la production** tant que ces points ne sont pas réglés :

1. **Persistance.** Sur un hébergeur à disque éphémère (Render, conteneurs…), `data/*.json` et `data/private/` sont effacés à chaque redéploiement. Il faut soit un volume persistant (`PRIVATE_STORAGE_DIR` pointant dessus, `PRIVATE_STORAGE_PERSISTENT=true`, et le dossier `data/` lui aussi sur ce volume), soit une base de données et un stockage d'objets (S3, R2…). Le stockage des fichiers passe par une interface unique, `lib/private-files.ts`, où ajouter le pilote retenu.
2. **Antivirus.** Reconnaître le format ne garantit pas l'innocuité d'un fichier (macros dans un DOC, PDF ou DWG piégé). Brancher une analyse antivirus dans `scanAttachment` (`lib/uploads.ts`) avant l'ouverture au public.
3. **Données personnelles.** La durée de conservation des candidatures, la mention d'information et le libellé définitif de la case de consentement sont à fournir et valider par AGS dans `lib/privacy-config.ts`. Le libellé actuel est provisoire.

L'espace interne affiche ces points tant qu'ils ne sont pas réglés.

## Sécurité

| Protection | Fonctionnement | Configuration |
| --- | --- | --- |
| En-têtes HTTP | CSP (production), HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy ; X-Powered-By supprimé | `next.config.ts` |
| Connexion | 5 échecs par adresse IP et 30 au total par quart d'heure, pause après chaque échec, journal des connexions dans l'espace interne | `TRUSTED_PROXY_HEADER` pour l'IP réelle |
| Mot de passe | 12 caractères minimum en production, sinon l'administration reste désactivée | `ADMIN_PASSWORD` |
| Sessions | 12 heures, enregistrées côté serveur : la déconnexion les ferme vraiment ; « Partout » ferme toutes les sessions ; changer le mot de passe les invalide toutes | — |
| Double authentification | Code à 6 chiffres d'une application (Google Authenticator, etc.), facultative | `ADMIN_TOTP_SECRET` |
| Formulaires publics | Champ piège, limites par e-mail, par IP et au total, quota global des pièces jointes, CAPTCHA discret facultatif | `TURNSTILE_*`, `PRIVATE_STORAGE_MAX_MB` |
| Pièces jointes | Type réel vérifié, stockage privé, téléchargement réservé, antivirus facultatif (refus si l'antivirus est injoignable) | `CLAMAV_HOST`, `CLAMAV_PORT` |
| Données personnelles | Fichiers lisibles par le seul propriétaire (0600), suppression automatique selon la durée de conservation | `lib/privacy-config.ts` |

Générer un secret de double authentification, puis l'ajouter dans l'application d'authentification (saisie manuelle, compte « AGS ») :

```bash
node -e "const a='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';let s='';for(const b of require('crypto').randomBytes(20))s+=a[b%32];console.log(s)"
```

Limites connues : la CSP autorise les scripts en ligne (`'unsafe-inline'`), car une CSP à nonce imposerait un rendu dynamique de toutes les pages ; les compteurs de limitation sont gardés en mémoire (remis à zéro au redémarrage, non partagés entre plusieurs instances) ; les fichiers JSON ne sont pas chiffrés.

