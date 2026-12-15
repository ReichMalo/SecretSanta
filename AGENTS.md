# AGENTS.md — SecretSanta

Projet de design web SecretSanta (SPA Pass & Play) basé sur React, Vite, TypeScript, Tailwind CSS et Motion.

## Stack Technique

| Couche | Technologie |
|---|---|
| Framework | React 19 + Vite |
| Langage | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Motion (`motion/react`) |
| Tests | Vitest |
| CI/CD | GitHub Actions (`ci.yml` sur `main`) |

## Carte du code

```text
.github/
  linters/zizmor.yaml      # Politique de sécurité GitHub Actions
  workflows/ci.yml         # Pipeline CI (lint, tsc, tests unitaires, build)
.agents/
  rules/                   # Règles agentiques (git, sécurité, documentation)
src/
  assets/layers/           # 4 calques pixel art du décor
  components/              # Écrans, parallaxe, neige pixel art et composants UI (ui/)
  types/                   # Types TypeScript (Participant, DrawPair, Screen)
  utils/                   # Tirage au sort, validation, persistance localStorage & tests
```

## Commandes essentielles

```bash
npm ci
npm run lint
npx tsc --noEmit
npm run test:unit --if-present
NODE_ENV=production npm run build
```

## Règles Critiques & Workflow Git

- **INTERDICTION STRICTE DE TOUCHER À GIT SANS AUTORISATION** : Ne jamais exécuter `git commit`, `git push`, `git checkout`, `git merge`, `git rebase` ou `git reset` sans accord explicite de l'utilisateur.
- **Aucune donnée fictive silencieuse** : Ne jamais afficher de données mockées en fallback d'une erreur API ou d'une liste vide.
- **Secrets** : Aucun secret en dur dans le code ; utiliser `.env.local` (git-ignoré).
- **Validation avant livraison** : Exécuter les tests et linters du périmètre modifié.
- **Typographie & UI sans fioritures** : Aucun `//` dans les textes visibles, aucun émoji, et aucun tiret cadratin/demi-cadratin (`—`, `–`) dans l'interface, les titres ou la rédaction.

## Navigation & Ressources

- Règles ciblées : `.agents/rules/`
- Documentation projet : `docs/` (si présent)
