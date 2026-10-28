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

Les messages envoyés par le formulaire de contact restent dans `data/messages.json` sur la machine qui fait tourner le site. Ce fichier est ignoré par Git, comme le mot de passe.

## Pages

- `/` accueil
- `/entreprise` présentation, mission, vision, valeurs
- `/expertises` domaines
- `/galerie` photos
- `/contact` formulaire
- `/admin` publication des textes, domaines, valeurs, photos et lecture des messages
