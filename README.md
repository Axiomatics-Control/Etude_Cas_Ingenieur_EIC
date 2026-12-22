# Ingénieur EIC démystifié

Application pour se former au métier d’ingénieur électricité, instrumentation et contrôle-commande (EIC) dans le traitement de l’eau, et préparer l’entretien d’embauche.

**Ouvrir l’application : https://axiomatics-control.github.io/Etude_Cas_Ingenieur_EIC/**

- 54 leçons en 15 modules, autour d’une même station d’épuration
- 16 simulateurs : câbles, sélectivité, relevage, boucle 4-20 mA, régulation…
- Deux études de cas corrigées : phase d’exécution (Trois-Rives) et phase d’offre (Belcourt)
- Calculs illimités, examen blanc, cartes mémoire, lexique français-anglais
- 51 questions d’entretien et une simulation

Les deux stations sont fictives. Les calculs suivent des méthodes simplifiées, pour apprendre : ils ne remplacent ni un logiciel de calcul, ni les normes en vigueur.

## Installer

| Appareil | Étapes |
|---|---|
| iPhone, iPad | Ouvrir l’adresse dans Safari, toucher Partager, puis « Sur l’écran d’accueil » |
| PC Windows | Ouvrir l’adresse dans Edge ou Chrome, cliquer sur l’icône d’installation dans la barre d’adresse |
| Mac | Safari : menu Fichier, « Ajouter au Dock ». Chrome ou Edge : icône d’installation |
| Android | Ouvrir l’adresse dans Chrome, menu, « Installer l’application » |

L’application marche ensuite sans connexion.

## Mises à jour

L’application vérifie s’il existe une nouvelle version à l’ouverture, au retour au premier plan et toutes les 30 minutes. Un bandeau présente les nouveautés ; « Mettre à jour » installe la version et recharge la page. La progression est conservée. L’historique se trouve en touchant le numéro de version, en haut à droite.

## Données

La progression reste sur l’appareil, rien n’est envoyé. La page « Sauvegarde et dossier privé » permet de la passer d’un appareil à l’autre avec un fichier.

## Publier une nouvelle version

1. Modifier les fichiers.
2. `python3 outils/publier.py 1.1.0 "Première nouveauté." "Deuxième nouveauté."`
3. `git add -A && git commit -m "Version 1.1.0" && git push`

GitHub Pages met le site à jour en une à deux minutes. Sans l’étape 2, les applications installées gardent l’ancienne version.

| Fichier | Rôle |
|---|---|
| `cours1.js` à `cours3.js` | Leçons |
| `cas.js`, `belcourt.js` | Études de cas |
| `sims.js`, `figures.js`, `scene.js` | Simulateurs et schémas |
| `memo.js`, `entretien.js` | Lexique, cartes, livrables, questions d’entretien |
| `moteur.js`, `app.js`, `app.css` | Fonctionnement et apparence |
| `maj.js`, `sw.js`, `versions.js`, `version.json` | Mises à jour et mode hors ligne |

Polices Barlow et Barlow Semi Condensed, licence SIL OFL 1.1 (`fonts/OFL.txt`).
