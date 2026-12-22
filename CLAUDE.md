# Règles pour modifier ce dépôt

- Dépôt et site **publics**. Jamais de donnée personnelle, de CV, ni le nom de l’entreprise visée. Ces contenus vont dans le dossier privé (`window.PERSO`, `window.CIBLE`), que l’utilisateur importe sur ses appareils depuis la page `#sauvegarde`.
- Le domaine `axiomatics-control.github.io` est **partagé avec d’autres applications**. L’`id` du manifeste reste `/Etude_Cas_Ingenieur_EIC/`. Les caches et les clés de stockage commencent par `eic-`. N’effacer que les caches `eic-`.
- Toute modification publiée passe par `python3 outils/publier.py X.Y.Z "note"…` : sans nouveau numéro, les applis installées ne voient rien. Les notes s’affichent telles quelles à l’utilisateur : phrases courtes, en français simple.
- Les réponses enregistrées sont liées à l’ordre des questions. Pour ajouter une question au milieu d’une leçon ou d’un cas, utiliser `@num+`, `@qcm+` ou `@libre+`. Ne pas changer l’ordre des questions de `entretien.js`.
- Pas d’étape de compilation : JavaScript, CSS et HTML simples, chargés dans l’ordre de `index.html`.
- Cette appli en ligne est **la seule version à faire évoluer** (décision de l’utilisateur, 22 décembre 2026). L’ancienne version dans Claude (artifact « Ingénieur EIC démystifié ») n’est plus mise à jour.
- L’utilisateur veut l’appli complète, sans fonction réservée à une autre version. Le recruteur joué par Claude marche ici : `services.js` appelle l’API Claude depuis le navigateur, avec la clé que l’utilisateur colle dans `#reglages`. `recruteur.js` est le recruteur intégré, sans clé ni connexion.
- **Jamais de clé ni de jeton dans le dépôt**, même chiffré, même pour un essai. Ils restent dans le navigateur (`eic-cle`, `eic-jeton`).
- `recruteur.js` suit l’ordre des questions de `entretien.js` : une question ajoutée à la fin demande une ligne de plus, avec autant de mots clés que de points attendus.
- La règle de sécurité (`Content-Security-Policy`) de `index.html` n’autorise que ce site, `api.anthropic.com` et `api.github.com`. Tout nouveau service doit y être ajouté.
- Modèles et prix : constante `MODELES` de `services.js`. À revérifier dans la documentation de Claude avant tout changement.
