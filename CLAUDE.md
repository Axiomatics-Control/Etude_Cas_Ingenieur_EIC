# Règles pour modifier ce dépôt

- Dépôt et site **publics**. Jamais de donnée personnelle, de CV, ni le nom de l’entreprise visée. Ces contenus vont dans le dossier privé (`window.PERSO`, `window.CIBLE`), que l’utilisateur importe sur ses appareils depuis la page `#sauvegarde`.
- Le domaine `axiomatics-control.github.io` est **partagé avec d’autres applications**. L’`id` du manifeste reste `/Etude_Cas_Ingenieur_EIC/`. Les caches et les clés de stockage commencent par `eic-`. N’effacer que les caches `eic-`.
- Toute modification publiée passe par `python3 outils/publier.py X.Y.Z "note"…` : sans nouveau numéro, les applis installées ne voient rien. Les notes s’affichent telles quelles à l’utilisateur : phrases courtes, en français simple.
- Les réponses enregistrées sont liées à l’ordre des questions. Pour ajouter une question au milieu d’une leçon ou d’un cas, utiliser `@num+`, `@qcm+` ou `@libre+`. Ne pas changer l’ordre des questions de `entretien.js`.
- Pas d’étape de compilation : JavaScript, CSS et HTML simples, chargés dans l’ordre de `index.html`.
- Une version privée existe dans Claude (artifact « Ingénieur EIC démystifié »), avec le recruteur joué par Claude. Elle partage tous les fichiers sauf `index.html`, `polices.css`, `maj.js`, `sw.js`, `versions.js`, `version.json` et le manifeste. Reporter les changements de contenu des deux côtés.
