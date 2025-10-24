# Déploiement rapide (fonctionne tout de suite)

1) Uploade **tout le contenu** de ce dossier à la racine d’un dépôt GitHub.
2) Sur Vercel → Import Project → ce dépôt.
3) Ajoute la variable d’environnement `USE_MOCK = 1` (Production + Preview) → **Deploy**.

Tu auras un site opérationnel avec des données factices.

Quand tu seras prêt à brancher les vraies APIs, mets `USE_MOCK = 0` et configure les identifiants.
