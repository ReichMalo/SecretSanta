---
trigger: model_decision
description: Règles de sécurité obligatoires pour tout contrôleur, endpoint API, Server Action, formulaire ou upload.
---

# Sécurité & Autorisations

## Contrôle d'accès
- Vérifier explicitement les droits et l'identité de l'appelant côté serveur (vérification de session dans chaque Route Handler ou Server Action Next.js).
- Ne jamais exposer de données sensibles dans les réponses API ou logs.

## Validation & Protection
- Valider toutes les entrées utilisateur côté serveur (Zod / schéma TypeScript).
- Protéger les formulaires et mutations contre les attaques CSRF/XSS.

## Uploads (si applicable)
- Validation stricte des types MIME et de la taille maximale.
- Suppression des métadonnées EXIF pour les images publiques.

## Secrets & Environnement
- Aucun mot de passe, clé d'API, token ou secret en dur dans le code ou les fichiers versionnés.
- Utiliser exclusivement `.env.local` (git-ignoré) ou les variables injectées en production.
