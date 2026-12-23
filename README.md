# Ingénieur EIC démystifié

Application pour se former au métier d’ingénieur électricité, instrumentation et contrôle-commande (EIC) dans le traitement de l’eau, et préparer l’entretien d’embauche.

**Ouvrir l’application : https://axiomatics-control.github.io/Etude_Cas_Ingenieur_EIC/**

Un seul chemin, de l’annonce à l’entretien, pour deux postes au choix, ou les deux :

- **Poste projet** : l’affaire est gagnée. Études, consultations, suivi des fournisseurs, essais.
- **Poste offre** : l’affaire est à gagner. Concevoir vite, chiffrer, évaluer les risques, écrire le mémoire technique.

1. **L’annonce et toi** : quel poste, ce qu’il demande, et ce que tu sais déjà.
2. **Le tronc commun**, sept étapes : le métier, le bilan de puissance, la haute tension, la protection des personnes, les câbles, les moteurs, l’automatisme.
3. **Les étapes du poste** : trois pour le projet, six pour l’offre. Puis « Convaincre en entretien ».
4. **L’épreuve finale** : examen blanc, entretien complet, projets racontés, et l’appel d’offres de Belcourt pour le poste offre.

Chaque étape suit le même déroulé : comprendre, voir faire un exemple résolu, faire soi-même, le dire en entretien, valider.

La boîte à outils garde le reste sous la main : 71 leçons, 21 simulateurs, deux études de cas corrigées, calculs illimités, cartes mémoire, lexique français-anglais, modèles de documents. Les 67 questions d’entretien ont chacune une réponse modèle, et l’entretien blanc se passe avec Claude ou avec un recruteur intégré qui marche sans connexion.

Les sites sont fictifs. Les calculs suivent des méthodes simplifiées, pour apprendre : ils ne remplacent ni un logiciel de calcul, ni les normes en vigueur.

## Installer

| Appareil | Étapes |
|---|---|
| iPhone, iPad | Ouvrir l’adresse dans Safari, toucher Partager, puis « Sur l’écran d’accueil » |
| PC Windows | Ouvrir l’adresse dans Edge ou Chrome, cliquer sur l’icône d’installation dans la barre d’adresse |
| Mac | Safari : menu Fichier, « Ajouter au Dock ». Chrome ou Edge : icône d’installation |
| Android | Ouvrir l’adresse dans Chrome, menu, « Installer l’application » |

L’application marche ensuite sans connexion.

## Mises à jour

L’application vérifie s’il existe une nouvelle version à l’ouverture, au retour au premier plan et toutes les 30 minutes. Elle s’installe toute seule : la page se recharge à l’ouverture, en changeant d’écran, ou quand l’application passe en arrière-plan, jamais pendant un exercice, un examen ou un entretien. Une fenêtre présente ensuite les nouveautés. Un bouton « Mettre à jour » apparaît seulement si l’installation automatique échoue. La progression est conservée. L’historique se trouve en touchant le numéro de version, en haut à droite.

## Claude dans l’application

Claude joue le recruteur, corrige les réponses et réexplique les leçons. Il faut une clé de [Claude Console](https://platform.claude.com/), à coller une fois dans « Claude et mes appareils ». L’usage est facturé par Anthropic sur ce compte. La clé reste dans le navigateur ; elle n’est jamais dans ce dépôt.

## Données

La progression reste sur l’appareil. Deux façons de la retrouver ailleurs :

- **Partage automatique** : un jeton GitHub limité aux gists relie les appareils. La sauvegarde est chiffrée avec ce jeton avant d’être envoyée dans un gist secret.
- **Par fichier** : page « Sauvegarde et dossier privé ».

Avec Claude activé, les réponses à corriger sont envoyées à Anthropic.

## Publier une nouvelle version

1. Modifier les fichiers.
2. `python3 outils/publier.py 2.2.0 "Première nouveauté." "Deuxième nouveauté."`
3. `git add -A && git commit -m "Version 2.2.0" && git push`

GitHub Pages met le site à jour en une à deux minutes. Sans l’étape 2, les applications installées gardent l’ancienne version.

| Fichier | Rôle |
|---|---|
| `parcours.js`, `parcours-offre.js` | Les étapes, les exemples résolus, les questions de validation |
| `reponses.js` | Une réponse modèle par question d’entretien |
| `cours1.js` à `cours4.js` | Leçons (la partie 4 est celle du poste offre) |
| `cas.js`, `belcourt.js` | Études de cas |
| `sims.js`, `sims-offre.js`, `figures.js` | Simulateurs et schémas |
| `memo.js`, `entretien.js` | Lexique, cartes, livrables, questions d’entretien |
| `moteur.js`, `app.js`, `app.css` | Fonctionnement et apparence |
| `services.js`, `recruteur.js` | Claude, voix, dictée, partage entre appareils ; recruteur intégré |
| `maj.js`, `sw.js`, `versions.js`, `version.json` | Mises à jour et mode hors ligne |

Polices Barlow et Barlow Semi Condensed, licence SIL OFL 1.1 (`fonts/OFL.txt`).
