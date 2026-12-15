---
trigger: model_decision
description: Règle impérative régissant toutes les opérations Git et GitHub dans le projet.
---

# Règle Absolue : Workflow Git & GitHub

## Interdiction Formelle sans Accord Utilisateur
L'agent a l'interdiction formelle de modifier l'historique ou les branches Git sans demande explicite de l'utilisateur :
- **AUCUN** `git commit`
- **AUCUN** `git push`
- **AUCUN** `git pull` / `git fetch` modifiant les branches
- **AUCUN** `git checkout` / `git switch`
- **AUCUN** `git merge` / `git rebase` / `git reset`

## Rôle de l'Agent
1. Préparer et éditer le code dans l'espace de travail.
2. Vérifier la validité du code (tests, linter, build).
3. Présenter clairement les modifications apportées et les fichiers touchés.
4. Laisser l'utilisateur relire le diff et effectuer lui-même commit/push, sauf consigne explicite.
