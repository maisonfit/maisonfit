# Sécurité de MaisonFit

MaisonFit suit les recommandations de l'OWASP (Open Worldwide Application Security Project) :
- **OWASP Top 10 (2021)** pour l'appli web
- **OWASP MASVS** pour les futures applis iPhone et Android

## Ce que le CI vérifie automatiquement

| Contrôle | Outil | Ce qui bloque la fusion |
| --- | --- | --- |
| Secrets oubliés dans le code | Gitleaks | Toute clé, token ou mot de passe trouvé |
| Failles dans le code (règles OWASP Top 10) | Semgrep | Toute alerte de niveau erreur |
| Failles dans les bibliothèques | npm audit | Toute faille critique |
| Test de l'appli lancée (en-têtes, failles visibles) | OWASP ZAP (baseline) | Toute alerte de niveau FAIL |
| Politique de sécurité du contenu | Test `tests/securite.test.js` | CSP absente ou trop permissive |

## Checklist OWASP Top 10

| Risque OWASP | Où en est MaisonFit |
| --- | --- |
| A01 Contrôle d'accès | À faire avec les comptes : chaque utilisateur ne voit que ses vêtements et ses messages privés |
| A02 Chiffrement | HTTPS partout. À faire : mots de passe hachés, données sensibles chiffrées |
| A03 Injection (XSS) | Toutes les données affichées passent par `esc()`. CSP stricte en place |
| A04 Conception non sécurisée | Données minimales collectées, pas de données de paiement dans l'appli |
| A05 Mauvaise configuration | CSP, `object-src 'none'`, `base-uri 'none'`, vérifiés par ZAP |
| A06 Composants vulnérables | `npm audit` à chaque envoi |
| A07 Authentification | À faire : connexion sécurisée (Apple, Google, mail avec lien magique) |
| A08 Intégrité | Actions GitHub épinglées en versions majeures, build reproductible |
| A09 Journalisation | À faire : journaux côté serveur sans données personnelles |
| A10 SSRF | Pas de serveur pour l'instant. À vérifier lors de l'ajout d'une API |

## Checklist OWASP MASVS (applis mobiles, à venir)

- **Stockage** : pas de données sensibles en clair sur le téléphone
- **Réseau** : HTTPS uniquement, pas d'exception
- **Plateforme** : permissions minimales (appareil photo seulement pour ajouter un vêtement, localisation seulement pour la météo)
- **Code** : pas de logs de debug en production
- **Vie privée** : politique de confidentialité claire, suppression du compte et des données depuis l'appli (obligatoire sur l'App Store)
