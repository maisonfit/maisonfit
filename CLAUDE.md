# Règles de travail sur MaisonFit

Ces règles s'appliquent à chaque modification du projet, par un humain ou par une IA.

## Process
- Jamais de modification directe sur `main` : une branche par changement, puis une pull request.
- Le CI doit être entièrement vert avant de proposer une fusion. S'il est rouge, lire l'erreur, corriger et renvoyer jusqu'à ce qu'il soit vert.
- Ne jamais désactiver, contourner ou affaiblir un contrôle du CI pour le faire passer. Corriger le code à la place.
- Quand le CI est vert, fusionner dans `main` sans demander, puis envoyer à Cléa un résumé très court.
- Demander l'accord de Cléa seulement pour : ce qui coûte de l'argent, ce qui devient public (publication sur les stores, visibilité du dépôt, envoi aux utilisateurs), la suppression de données ou de fonctionnalités, et les changements de concept, de marque ou de prix.
- Réponses à Cléa : courtes, en puces, sans explication technique inutile.

## Sécurité (OWASP)
Le projet suit l'OWASP Top 10 pour la partie web et l'OWASP MASVS pour l'appli mobile. Détail et checklist dans `docs/SECURITE.md`.

1. **Aucun secret dans le code** : pas de clé d'API, mot de passe, token ou fichier `.env` commité. Les secrets vont dans les secrets GitHub ou côté serveur.
2. **Toute donnée venant de l'utilisateur ou d'une API est du texte, jamais du HTML** : l'échapper avec `esc()` avant de l'insérer, ou utiliser `textContent`. Jamais de `eval`, `new Function`, `document.write` ni de `innerHTML` sur une donnée non échappée.
3. **HTTPS uniquement** pour tous les appels réseau. Toute nouvelle adresse externe doit être ajoutée à la Content-Security-Policy de `index.html`, et seulement si elle est nécessaire.
4. **Moins de données possible (RGPD)** : ne collecter que ce qui sert à l'appli, permettre de tout supprimer, ne jamais envoyer de photos ou de données personnelles à un tiers sans le dire.
5. **Dépendances** : n'ajouter une bibliothèque que si elle est maintenue et utile. `npm audit` ne doit signaler aucune faille critique.
6. **Comptes et paiements** (à venir) : mots de passe jamais stockés en clair, sessions qui expirent, vérification des abonnements côté serveur, jamais uniquement dans l'appli.
7. **Mobile** (à venir) : rien de sensible dans le stockage local non chiffré, pas de logs contenant des données personnelles en production.
