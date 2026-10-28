# Travailler à deux sur AGS

`main` reste la version stable du site. Chacun travaille sur une branche, puis ouvre une pull request. L'autre relit, la vérification automatique passe, ensuite seulement la branche est fusionnée.

## Avant de commencer

```bash
git checkout main
git pull
git checkout -b feature/sujet
```

Pour un changement de textes ou de photos : `contenu/sujet`.
Pour un changement de pages ou d'interface : `feature/sujet`.

## Pendant le travail

- Une branche = un sujet. La page d'accueil et la galerie peuvent avancer en parallèle si elles sont sur deux branches.
- Commitez souvent, avec une phrase qui dit ce que le changement apporte.
- Les fichiers `.env.local` et `data/messages.json` restent sur la machine. Le mot de passe et les messages du formulaire ne vont pas dans Git.

## Partager

```bash
git push -u origin feature/sujet
```

Ouvrez ensuite une pull request vers `main`. Décrivez ce qui change et comment le voir. Attendez que la vérification (tests, lint, build) soit verte.

Si `main` a avancé pendant votre travail :

```bash
git checkout feature/sujet
git fetch origin
git merge origin/main
```

Réglez le conflit s'il y en a un, puis poussez à nouveau la branche.

## Le fichier de contenu

Les textes et la liste des photos vivent dans `data/content.json`. Les images vivent dans `public/uploads/`. Deux modifications de ce fichier en même temps produisent un conflit au moment de fusionner. Le plus simple : une seule branche `contenu/…` ouverte à la fois, ou attendre que la pull request de l'autre soit fusionnée avant d'en ouvrir une nouvelle sur le même fichier.

## Protection de main

Dans les réglages GitHub de la branche `main`, activez :

- pull request obligatoire avant fusion ;
- vérification `Vérification` obligatoire ;
- interdiction de pousser directement sur `main`.
