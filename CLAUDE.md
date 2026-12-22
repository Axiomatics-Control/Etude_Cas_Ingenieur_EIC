# Règles pour modifier ce dépôt

- Dépôt et site **publics**. Jamais de donnée personnelle, de CV, ni le nom de l’entreprise visée. Ces contenus vont dans le dossier privé (`window.PERSO`, `window.CIBLE`), que l’utilisateur importe sur ses appareils depuis la page `#sauvegarde`.
- Le domaine `axiomatics-control.github.io` est **partagé avec d’autres applications**. L’`id` du manifeste reste `/Etude_Cas_Ingenieur_EIC/`. Les caches et les clés de stockage commencent par `eic-`. N’effacer que les caches `eic-`.
- Toute modification publiée passe par `python3 outils/publier.py X.Y.Z "note"…` : sans nouveau numéro, les applis installées ne voient rien. Les notes s’affichent telles quelles à l’utilisateur : phrases courtes, en français simple.
- Les réponses enregistrées sont liées à l’ordre des questions. Pour ajouter une question au milieu d’une leçon ou d’un cas, utiliser `@num+`, `@qcm+` ou `@libre+`. Ne pas changer l’ordre des questions de `entretien.js`.
- Pas d’étape de compilation : JavaScript, CSS et HTML simples, chargés dans l’ordre de `index.html`.
- **Deux versions vivantes, à garder au même niveau** (décision de l’utilisateur, 22 décembre 2026) : cette appli en ligne, et la version dans Claude (artifact privé « Ingénieur EIC démystifié »). Toute modification va dans les deux.
- Pour la version Claude, copier tels quels depuis ce dépôt : `app.css`, `app.js`, `moteur.js`, `scene.js`, `figures.js`, `sims.js`, `cours1.js` à `cours3.js`, `cas.js`, `belcourt.js`, `memo.js`, `entretien.js`, `recruteur.js`. Ne jamais écraser ses fichiers propres : `index.html`, `services.js` (Claude par l’abonnement, progression dans le compte), `claude-app.js` et `perso.js` (dossier privé, à ne jamais copier ici).
- Si `services.js` change ici, garder les mêmes noms dans celui de la version Claude : `lis`, `ecris`, `Claude`, `moteurClaude`, `errIA`, `voixDispo`, `dicteeDispo`, `Partage`, `MODELES`.
- L’utilisateur veut l’appli complète, Le recruteur joué par Claude marche ici : `services.js` appelle l’API Claude depuis le navigateur, avec la clé que l’utilisateur colle dans `#reglages`. `recruteur.js` est le recruteur intégré, sans clé ni connexion.
- **Jamais de clé ni de jeton dans le dépôt**, même chiffré, même pour un essai. Ils restent dans le navigateur (`eic-cle`, `eic-jeton`).
- `recruteur.js` suit l’ordre des questions de `entretien.js` : une question ajoutée à la fin demande une ligne de plus, avec autant de mots clés que de points attendus.
- La règle de sécurité (`Content-Security-Policy`) de `index.html` n’autorise que ce site, `api.anthropic.com` et `api.github.com`. Tout nouveau service doit y être ajouté.
- Modèles et prix : constante `MODELES` de `services.js`. À revérifier dans la documentation de Claude avant tout changement.
