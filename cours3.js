// Cours, partie 3 : modules 11 à 15
(window.COURS = window.COURS || []).push(String.raw`
# m11 | L’analyse fonctionnelle | Écrire ce que l’usine doit faire, sans laisser de trou | 255
## m11-1 | À quoi elle sert vraiment | 6
@sit « Le programme fait ce que vous avez écrit »
C’est la réponse du programmeur quand la pompe ne redémarre pas après une coupure. Il a raison. Tu n’avais pas écrit ce cas.
@idee Une recette de cuisine pour quelqu’un qui ne connaît pas le plat
L’analyse fonctionnelle décrit **ce que l’installation doit faire** dans toutes les situations. Le programmeur la transforme en code. L’exploitant y retrouve son métier. Et toi, tu t’en sers pour **tester**.

Si une phrase ne peut pas devenir un essai, elle est mal écrite.
@pas Bien écrire une exigence
| Flou | Testable |
| La pompe démarre quand le niveau est haut | La pompe démarre quand LT-101 dépasse 1,80 m pendant 5 s |
| En cas de problème, alarme | Si le retour de marche est absent 3 s après l’ordre, alarme A-012 et arrêt |
| Le débit est régulé | Le régulateur tient FT-310 à la consigne, réglable de 200 à 1 200 m³/h |
@pas Le plan type
1. Description du procédé et repères
2. Modes de marche
3. Séquences : démarrage, marche, arrêt
4. Régulations
5. Sécurités et asservissements
6. Alarmes
7. Marches dégradées et reprise après coupure
8. Vues de supervision, consignes, droits
9. Échanges avec les autres systèmes
@qcm Quelle phrase est la mieux écrite ?
+ « Si LSLL-101 s’ouvre, les trois pompes s’arrêtent en moins de 1 s, dans tous les modes »
- « Les pompes sont protégées contre la marche à sec »
- « Le niveau très bas est pris en compte »
- « L’automate gère le niveau »
why: Elle dit quoi, quand, en combien de temps et dans quels modes. On peut en faire un essai.

## m11-2 | Les modes et la marche normale | 8
@sit Le bâton de l’opérateur
Un opérateur est au pied de la pompe, la main près de l’accouplement. En salle, un collègue clique sur « Marche ». Si ton analyse n’a pas prévu ça, quelqu’un peut se blesser.
@pas Les modes, et qui gagne
| Mode | Qui commande | Ce qui reste actif |
| **Local** | L’opérateur au pied de la machine | Les sécurités câblées |
| **Manuel distant** | L’opérateur en salle | Toutes les sécurités |
| **Automatique** | L’automate | Toutes les sécurités |
| **Hors service** | Personne | Machine consignée |

Le **local gagne toujours**. Et passer d’un mode à l’autre ne doit provoquer aucun à-coup.
@ex Le relevage des Trois-Rives
- À **L1** (1,80 m) : une pompe démarre.
- Un régulateur tient le niveau en jouant sur la vitesse.
- À **L2** (2,40 m) : la deuxième démarre, puis les deux tournent à la même vitesse.
- À **L0** (1,00 m) : arrêt.
- À chaque démarrage, on choisit la pompe disponible qui a **le moins d’heures**.
@idee L’écart entre marche et arrêt
Si on démarre et qu’on arrête au même niveau, la pompe va battre comme un cœur affolé. Il faut un écart : c’est l’**hystérésis**. On limite aussi le nombre de démarrages par heure, selon le constructeur du moteur.
@sim relevage | Pilote la bâche en direct
@qcm L’opérateur est en local. La supervision envoie un ordre de marche. Que se passe-t-il ?
+ Rien : le local est prioritaire
- La pompe démarre
- Une alarme arrête l’usine
- Le mode passe en automatique
why: Celui qui est devant la machine doit garder la main. C’est une question de sécurité des personnes.

## m11-3 | Le jour où ça va mal | 9
@sit La moitié du travail est ici
En marche normale, tout le monde sait écrire. Ce qui distingue un bon ingénieur, c’est le chapitre des **défauts**.
@pas Les sept questions à poser sur chaque équipement
1. Et si le **capteur** tombe en panne ?
2. Et si le **moteur** ne démarre pas ?
3. Et si l’équipement de **secours** est déjà en panne ?
4. Et si l’**automate** redémarre ?
5. Et si le **réseau** électrique tombe, puis revient ?
6. Et si la **communication** est coupée ?
7. Et si l’**opérateur** se trompe ?
@ex Réponses pour le relevage
| Situation | Réaction écrite |
| Radar en défaut | Signal hors plage 5 s : alarme, passage sur les poires, vitesse fixe |
| Pompe en défaut | Arrêt, alarme, démarrage de la suivante, réarmement volontaire |
| Niveau très bas | Coupure **câblée**, sans passer par l’automate |
| Débordement | Alarme prioritaire, marche des pompes que l’alimentation permet, durée enregistrée |
| Reprise sur groupe | Redémarrage échelonné, nombre de pompes limité |
@pas Des alarmes utiles
Une alarme doit demander une **action** à l’opérateur. Sinon, c’est un message. Pour chacune : seuil, temporisation, priorité, cause probable, action attendue.

Si cent alarmes sonnent en même temps, personne n’en lit une seule.
@idee La matrice cause-effet
Un tableau : les causes en lignes, les effets en colonnes, une croix quand la cause déclenche l’effet. Le client la comprend, le programmeur aussi, et elle devient ta feuille d’essai.
@dire En entretien
« Dans mes analyses, je consacre autant de place aux marches dégradées qu’à la marche normale. C’est ce que je teste en premier en FAT, parce que c’est là que je trouve les défauts. »
@qcm Pourquoi la protection contre la marche à sec est-elle câblée ?
+ Pour fonctionner même si l’automate est en panne
- Parce que c’est moins cher
- Parce que l’automate est trop lent
- Pour économiser une entrée
why: Une sécurité ne doit pas dépendre de l’élément qu’elle surveille. L’automate reçoit aussi l’information, mais seulement pour l’afficher.

# m12 | Consulter et choisir un fournisseur | Dire ce qu’on veut, comparer sans se faire avoir, suivre jusqu’au bout | 955
## m12-1 | Écrire une spécification | 8
@sit « Conforme à votre demande »
Le fournisseur livre un tableau sans réserve de place. Tu protestes. Il te montre ta spécification : elle n’en parle pas. L’avenant est pour toi.
@idee Tu achètes ce que tu as écrit
Pas ce que tu avais en tête. Pas ce que tu as dit au téléphone. Une bonne spécification dit **quoi**, **dans quelles limites**, **avec quelles preuves**.
@pas Le dossier de consultation
1. **Objet et limites de fourniture** : où commence et où finit son travail.
2. Documents joints et ordre de priorité entre eux.
3. Normes et exigences du client.
4. Conditions de site : température, humidité, gaz, altitude, inondation.
5. Données techniques : unifilaire, bilan, listes.
6. Exigences de construction et marques acceptées.
7. Essais et documents à remettre, avec leurs dates.
8. Planning, jalons, pénalités.
9. Pièces de rechange, garantie, formation.
10. **Bordereau de prix** imposé, pour pouvoir comparer.
@idee Les limites de fourniture, le nid à litiges
Qui fournit le presse-étoupe ? Qui raccorde le câble côté moteur ? Qui programme l’échange réseau ? Fais un tableau « fournit, pose, raccorde, essaie » pour chaque interface. C’est la page la plus rentable du dossier.
@qcm Quelle est la meilleure manière de recevoir des prix comparables ?
+ Imposer un bordereau de prix détaillé et une liste d’options
- Demander un prix global
- Laisser chacun présenter comme il veut
- Ne consulter qu’un fournisseur
why: Sans cadre commun, tu compares des périmètres différents. Le moins cher est souvent celui qui a oublié quelque chose.

## m12-2 | Comparer des offres | 8
@sit 148, 171 et 179 000 euros
Trois offres pour le TGBT. Le chef de projet regarde la première ligne et sourit. À toi de lui montrer ce que cache le prix.
@pas L’ordre à respecter
1. **Conformité** : ce qui est obligatoire est-il tenu ? Sinon, question écrite ou élimination.
2. **Mise à niveau** : on ajoute à chacun ce qui manque.
3. **Coût complet** : prix + options + retard + énergie + maintenance.
4. **Risque** : références, délai, solidité, service après-vente.
5. **Recommandation** écrite, avec les raisons.
@ex Le TGBT des Trois-Rives
Demandé : 36 kA, 20 semaines, FAT incluse. Une semaine de retard coûte 1,5 k€.

| | Offre 1 | Offre 2 | Offre 3 |
| Icw | **25 kA** | 50 kA | 36 kA |
| Prix | 148 k€ | 171 k€ | 179 k€ |
| FAT | Incluse | + 4 k€ | Incluse |
| Délai | 18 sem. | 26 sem. | 19 sem. |
| Retard | 0 | 6 × 1,5 = 9 k€ | 0 |
| Coût complet | Non comparable | **184 k€** | **179 k€** |

L’offre 1 ne tient pas le court-circuit calculé à 29,1 kA. Elle est **dangereuse**, pas seulement moins chère.
@idee Poser la bonne question avant d’éliminer
« Quel est votre prix et votre délai pour 36 kA, avec les preuves de vérification ? » Si le surcoût reste sous 31 k€, il redevient intéressant. Une erreur de lecture se corrige. Une tenue au court-circuit ne se négocie pas.
@piege Rester juste
Même question, mêmes informations, même délai pour tous. Ne donne jamais le prix d’un concurrent. En marché public, c’est une obligation. Partout, c’est ta réputation.
@num Offre A : 200 k€, FAT à 5 k€, 4 semaines de retard à 3 k€. Quel est son coût complet ? | k€ | 217 | 0
hint: Tout ce que le projet paiera à cause de ce choix.
sol: 200 + 5 + 4 × 3 = 217 k€.

## m12-3 | Suivre après la commande | 7
@sit « Tout va bien », semaine 14
Le fournisseur te rassure au téléphone. En semaine 18, tu apprends que le jeu de barres n’est pas arrivé. Personne n’a menti : personne n’a demandé de **preuve**.
@pas Les rendez-vous qui comptent
1. **Réunion de lancement** : on relit la commande ensemble.
2. **Documents** : premiers plans, tes visas, dates de retour.
3. **Points d’avancement** : photos, commandes des composants longs, planning à jour.
4. **Visite en usine** si l’enjeu le justifie.
5. **FAT**, puis autorisation d’expédier.
6. **Réception sur site**, montage, SAT.
7. Dossier final et solde.
@idee Payer selon des faits
Lie chaque paiement à quelque chose de visible : plans validés, matériel arrivé, FAT réussie, dossier final remis. Garde assez au bout pour que le dernier document arrive vraiment.
@pas Un retard est annoncé : ta réaction
1. Est-ce sur le **chemin critique** ?
2. Quelle est la **cause** réelle, avec preuve ?
3. Quelles solutions : livraison partielle, équipe en plus, solution provisoire ?
4. Un plan **écrit**, daté, avec un responsable.
5. J’alerte le chef de projet **le jour même**.
6. Je rappelle le contrat par écrit, sans agressivité.
@qcm Pourquoi alerter le chef de projet dès le premier signe de retard ?
+ Plus on sait tôt, plus il reste de solutions
- Pour se couvrir
- Pour appliquer les pénalités tout de suite
- Parce que c’est la procédure
why: Un retard connu dix semaines avant se rattrape. Connu la veille, il se subit.

# m13 | Budget, planning, risques, chiffrage | Parler la langue du chef de projet | 1030
## m13-1 | Le coût final prévisible | 8
@sit « Tu es dans ton budget ? »
Tu as commandé 489 k€ sur 620. Tu réponds « oui, il reste de la marge ». Trois mois plus tard, tu dépasses. Tu avais oublié ce qui n’était **pas encore commandé**.
@idee Ne regarde pas dans le rétroviseur
Ce qui est dépensé ne dit rien de l’arrivée. La seule question utile : **combien cela coûtera-t-il à la fin ?**
@pas Les quatre mots du budget
| Mot | Sens |
| **Budget** | Ce qui était prévu |
| **Engagé** | Ce qui est commandé, avenants acceptés compris |
| **Facturé** | Ce que le fournisseur a demandé |
| **Reste à engager** | Ce qu’il faudra encore commander, estimé aujourd’hui |
= Coût final = engagé + reste à engager
@ex Le lot électricité des Trois-Rives (k€)
| Lot | Budget | Engagé | Reste | Final | Écart |
| TGBT | 180 | 179 | 0 | 179 | −1 |
| HTA | 165 | 164,5 | 0 | 164,5 | −0,5 |
| Groupe | 110 | 0 | 118 | 118 | **+8** |
| Câbles | 165 | 156 | 11 | 167 | +2 |
| **Total** | 620 | 499,5 | 129 | **628,5** | **+8,5** |
@pas Une alerte utile tient en quatre lignes
Le constat chiffré, la cause, ce que tu proposes, la décision que tu attends et pour quand.
@num Engagé : 340 k€. Reste à engager : 95 k€. Budget : 420 k€. Quel est l’écart ? | k€ | 15 | 0
hint: Coût final moins budget.
sol: 340 + 95 = 435 k€. 435 − 420 = +15 k€ de dépassement.

## m13-2 | Le planning et le chemin critique | 8
@sit Qui commande la date de fin ?
Tu as douze tâches. Tu peux en retarder neuf sans conséquence. Les trois autres décident de tout. Il faut savoir lesquelles.
@idee La chaîne la plus longue
Le **chemin critique** est la suite de tâches qui s’enchaînent sans aucun jour de marge. Un jour perdu dessus, c’est un jour perdu à la fin.
@pas Les longues attentes de ton lot
- **Transformateurs, cellules HTA, TGBT, groupe** : des mois. À commander en premier.
- **Raccordement au réseau public** : long, et le distributeur ne t’attend pas.
- **Validation des documents** par le client : compte les allers-retours.
- **Local électrique** hors d’eau, hors poussière, fermé : sans lui, pas de montage.
@pas Tes jalons à surveiller
Gel du bilan, commande des équipements longs, réservations transmises, locaux livrés, **mise sous tension**, FAT automatisme, début des essais.
@sim planning | Trouve le chemin critique
@qcm Une tâche hors du chemin critique prend trois jours de retard. Que fais-tu ?
+ Je vérifie qu’il reste de la marge, puis je surveille
- J’alerte tout le monde en urgence
- J’applique des pénalités
- Rien, elle ne compte pas
why: Une tâche peut devenir critique quand sa marge est consommée. On surveille, sans dramatiser.

## m13-3 | Les risques, avant qu’ils n’arrivent | 6
@sit Le tableau que personne ne relit
Beaucoup de projets ont un registre des risques rempli au départ, puis oublié. Le tien doit t’aider à dormir.
@pas La méthode simple
1. **Nommer** : cause, événement, conséquence.
2. **Noter** : probabilité et gravité, de 1 à 5.
3. **Agir** : éviter, réduire, transférer ou accepter.
4. **Donner un responsable et une date.**
5. **Relire** tous les mois.
@ex Trois risques de ton lot
| Risque | Action |
| Le bilan augmente après commande du TGBT | Réserve de 20 %, date de gel signée |
| Le raccordement HTA arrive en retard | Demande déposée tôt, solution provisoire chiffrée |
| L’unité packagée ne dialogue pas avec l’automate | Table d’échange au contrat, essai en FAT |
@idee Et les opportunités
L’offre parle de « créer des opportunités de marges ». Exemples honnêtes : regrouper des achats, rapprocher un tableau pour économiser du câble, standardiser les départs, proposer au client une option qui réduit sa facture d’énergie.
@qcm Quel énoncé de risque est le plus utile ?
+ « Le poste HTA peut arriver 4 semaines en retard à cause du fournisseur de relais, ce qui décale la mise sous tension »
- « Risque de retard »
- « Problèmes fournisseurs »
- « Risque électrique »
why: Cause, événement, conséquence. On sait quoi surveiller et quoi faire.

## m13-4 | Chiffrer en phase offre | 9
@sit Trois semaines pour un prix
La charge monte en appel d’offres : on te demande un renfort. Tu n’as pas de plan, seulement un cahier des charges et une liste d’équipements. Il faut un prix qui gagne **et** qui ne ruine pas.
@pas La démarche
1. **Lire** et lister : exigences, contradictions, questions au client.
2. **Dessiner juste assez** : unifilaire, architecture, implantation des locaux.
3. **Compter** : puissances, départs, mètres de câble, E/S, instruments.
4. **Consulter** pour les gros équipements, **ratios** pour le reste.
5. **Ajouter les études**, essais, déplacements, encadrement.
6. **Aléas** : une somme pour chaque risque identifié.
7. **Écrire les hypothèses et les exclusions.**
@idee Les ratios, un garde-fou
Coût par kW installé, par point d’E/S, par mètre de câble. Ils ne remplacent pas le calcul. Ils te disent si ton prix est fou.
@piege Marge et coefficient, ce n’est pas pareil
Tu veux 10 % de **marge sur le prix de vente**. Coût : 900 k€.
= Prix = 900 ÷ (1 − 0,10) = 1 000 k€
Si tu multiplies par 1,10, tu obtiens 990 k€ et ta marge n’est que de 9,1 %.
@num Coût complet de 680 k€. Tu veux 15 % de marge sur le prix de vente. Quel prix ? | k€ | 800 | 0.5
hint: Divise par (1 − 0,15).
sol: 680 ÷ 0,85 = 800 k€.

# m14 | Essais, sécurité, réception | Prouver que ça marche, sans blesser personne | 1100
## m14-1 | La FAT : essayer en usine | 8
@sit La dernière chance pas chère
Un défaut trouvé en usine se corrige avec un tournevis. Le même, trouvé sur le chantier, demande un déplacement, un arrêt et des excuses.
@pas Avant
- Un **programme d’essai** approuvé, avec les résultats attendus.
- Les documents à jour. Les appareils de mesure étalonnés.
- Une règle claire : ce qui est bloquant et ce qui ne l’est pas.
@pas Pendant : FAT d’un TGBT
1. Conformité au schéma, repérage, étiquettes
2. Serrage au couple
3. Continuité du PE
4. Isolement et essai diélectrique
5. Réglages des protections
6. Verrouillages, essayés **pour les faire échouer**
7. Basculement des sources, chronométré
8. Signaux vers l’automate
@pas Pendant : FAT d’un automatisme
Entrées simulées une par une, séquences, défauts provoqués, vues, alarmes, coupure et reprise, sauvegarde **restaurée**, charge du processeur, échanges avec les autres systèmes.
@pas Classer un constat
| Classe | Critère | Suite |
| **Bloquant** | Sécurité, performance ou preuve manquante | Pas d’expédition |
| **Réserve** | À corriger, sans danger, avec une date | Expédition possible |
| **Observation** | Amélioration | À discuter |
@sim fat | Mène la FAT
@qcm Le certificat de tenue au court-circuit manque le jour de la FAT. Que fais-tu ?
+ Bloquant : pas d’expédition sans la preuve
- Réserve : il l’enverra plus tard
- Je fais confiance à la marque
- Je demande un essai de court-circuit sur place
why: Sans preuve, tu ne sais pas si le tableau résiste. Et après paiement, le document devient très difficile à obtenir.

## m14-2 | Du montage à la réception | 8
@sit Le jour où l’eau arrive
Des mois de papier, et enfin un bouton. Mais on n’appuie pas tout de suite. La mise en service est un escalier : on ne saute pas de marche.
@fig miseenservice | L’escalier de la mise en service
On ne monte d’une marche que lorsque la précédente est signée.
@pas Le détail des marches
1. **Fin de montage** : contrôles visuels, listes de réserves.
2. **Contrôles hors tension** : continuité, isolement, serrages, terres.
3. **Mise sous tension** : par des personnes habilitées, avec une procédure.
4. **Essais fil à fil** : chaque signal, du capteur à l’écran.
5. **Essais à vide** : sens de rotation, intensités, arrêts d’urgence.
6. **Essais en eau claire** : séquences, régulations.
7. **Essais en charge** : l’eau réelle, les performances garanties.
8. **Période d’observation**, puis **réception**.
@idee SAT : la FAT dans la vraie vie
La FAT prouve que l’équipement est bon. La SAT prouve qu’il est bon **ici**, avec les vrais câbles, les vrais capteurs et les vrais voisins.
@pas Ton rôle depuis le bureau d’études
Répondre vite aux questions, corriger les documents, analyser les défauts, mettre à jour les plans **tels que construits**, participer à la formation de l’exploitant.
@qcm Au premier essai, une pompe tourne à l’envers. Que fait-on ?
+ On consigne, on inverse deux phases, on refait l’essai et on met à jour le schéma
- On inverse la consigne dans l’automate
- On laisse, le débit est suffisant
- On change la pompe
why: Inverser deux phases inverse le champ tournant. La consignation vient avant l’intervention, et la trace vient après.

## m14-3 | Travailler sans danger | 7
@sit « C’est coupé »
Trois mots qui ont tué. Quelqu’un a coupé un autre départ. Quelqu’un d’autre a remis le courant. On ne croit pas : on **vérifie**.
@pas La consignation, dans l’ordre (NF C 18-510)
1. **Séparer** l’ouvrage de toutes ses sources.
2. **Condamner** : cadenas et pancarte.
3. **Identifier** l’ouvrage sur le lieu de travail.
4. **Vérifier l’absence de tension**, au plus près.
5. **Mettre à la terre et en court-circuit** : obligatoire en HTA, et en BT selon les cas.
@piege Les sources qu’on oublie
Le groupe électrogène qui démarre seul. L’onduleur. Les condensateurs d’un variateur, encore chargés plusieurs minutes. Un circuit de commande qui vient d’une autre armoire.
@pas Lire une habilitation
| Symbole | Sens |
| B / H | Basse tension / haute tension |
| 0 | Travaux non électriques |
| 1 / 2 | Exécutant / chargé de travaux |
| C | Chargé de consignation |
| R | Intervention BT générale |
| V | Travail au voisinage |
| E | Opérations spécifiques : essai, mesurage, vérification, manœuvre |

L’habilitation est délivrée par l’**employeur**, pour des tâches précises. Une formation seule ne suffit pas.
@qcm Quelle étape prouve que tu peux travailler ?
+ La vérification d’absence de tension, au plus près du travail
- L’ouverture du disjoncteur
- Le voyant éteint
- La parole du collègue
why: Un voyant peut être grillé, un repère peut être faux. Seule la mesure, avec un appareil vérifié avant et après, fait foi.

## m14-4 | ATEX, machines et textes récents | 7
@sit L’odeur d’œuf pourri
Dans les eaux usées, il peut y avoir du **méthane**, qui explose, et de l’**H₂S**, qui empoisonne. Au-delà d’une certaine concentration, on ne sent même plus l’H₂S : il endort l’odorat.
@pas Les zones ATEX pour les gaz
| Zone | Présence du mélange explosif |
| 0 | En permanence ou longtemps |
| 1 | De temps en temps, en marche normale |
| 2 | Rarement et peu de temps |

Pour les poussières, on parle de zones 20, 21 et 22. L’**exploitant** définit les zones, dans une étude. Toi, tu choisis un matériel marqué pour la zone, le gaz et la température.
@idee La meilleure solution ATEX
Sortir le matériel de la zone. Une armoire à trois mètres, hors zone, coûte moins cher que la même armoire certifiée.
@pas Les textes machines
- **NF EN 60204-1** : l’équipement électrique des machines.
- **Règlement (UE) 2023/1230** : il remplace la directive machines 2006/42/CE le **20 janvier 2027**, sans période où les deux coexistent. Il ajoute des exigences de cybersécurité. À citer si on te parle des unités packagées.
@pas Arrêt d’urgence : les catégories
- **Catégorie 0** : coupure immédiate de l’énergie.
- **Catégorie 1** : arrêt contrôlé, **puis** coupure. Utile pour une centrifugeuse lancée.
@dire En entretien
« Avant de choisir le matériel, je demande l’étude de zonage. Et ma première question est toujours : peut-on installer cet équipement hors zone ? »
@qcm Quelle zone correspond à un gaz présent de temps en temps en marche normale ?
+ Zone 1
- Zone 0
- Zone 2
- Zone 22
why: Zone 0 : en permanence. Zone 1 : occasionnel. Zone 2 : rare et court. Zone 22 : poussières.

# m15 | Réussir l’entretien | Raconter, raisonner, négocier | 1165
## m15-1 | Ce qu’on cherche vraiment à savoir | 6
@sit Derrière chaque question
Le recruteur ne remplit pas un questionnaire. Il se demande : « Est-ce que je lui confie mon projet lundi ? »
@pas Les quatre inquiétudes à lever
| Son inquiétude | Ta preuve |
| Sait-il **concevoir** ? | Un calcul raconté avec ses chiffres |
| Sait-il **piloter** ? | Un fournisseur difficile, un budget tenu |
| Est-il **fiable** ? | Une erreur reconnue et corrigée |
| Va-t-il **s’intégrer** ? | Des questions sur l’équipe et la méthode |
@idee La structure d’une bonne réponse technique
**Principe** en une phrase. **Méthode** en trois étapes. **Chiffre** ou exemple vécu. **Limite** ou vérification.

« Je dimensionne sur le cas dégradé. D’abord le bilan, ensuite N-1, enfin la réserve. Sur tel projet, cela nous a fait passer de 1 000 à 1 250 kVA. Je valide toujours avec le procédé avant commande. »
@pas Avant le jour J
- Relis l’offre et souligne les verbes. Prépare un exemple par verbe.
- Prépare deux projets, avec puissances, nombre d’E/S, budget et **ton** rôle exact.
- Relis la page « La veille ».
- Prépare quatre questions à poser.
@qcm On te demande ton rôle sur un grand projet mené en équipe. Que dis-tu ?
+ « L’équipe a livré l’usine. Moi, j’ai fait les notes de calcul et la FAT »
- « Nous avons tout fait ensemble »
- « J’ai fait l’usine »
- « C’est confidentiel »
why: Le « nous » cache ton travail, le « je » exagéré se démonte en deux questions. Dis précisément ta part.

## m15-2 | Raconter un projet en deux minutes | 7
@sit « Parlez-moi d’un projet »
Tu as deux minutes. Si tu commences par l’historique de l’entreprise, tu n’arriveras jamais à ton travail.
@pas La méthode STAR, version ingénieur
1. **Situation** (15 s) : quoi, où, pour qui, quelle taille.
2. **Tâche** (15 s) : ce dont tu étais responsable.
3. **Actions** (70 s) : trois choses que **toi** tu as faites, avec un choix technique et sa raison.
4. **Résultat** (20 s) : un chiffre, une date, une leçon.
@ex Avant, après
**Avant** : « J’ai travaillé sur une usine d’eau potable, il y avait beaucoup de choses à faire, on a fait l’automatisme et ça s’est bien passé. »

**Après** : « Usine d’eau potable, rénovation du contrôle-commande. J’avais le descriptif fonctionnel, les programmes et la supervision. Je suis parti du CCTP et des P&ID. En FAT, j’ai provoqué les défauts un par un, et nous avons corrigé avant l’expédition. »
@piege Dis ce que tu n’as pas fait
« Je n’étais pas sur le site, mon rôle s’est arrêté à la FAT en atelier. » Cette phrase te rend **crédible** pour tout le reste.
@qcm Quelle partie doit prendre le plus de temps ?
+ Tes actions
- La situation
- L’historique du client
- Le résultat
why: On recrute ce que tu sais faire. La situation donne juste le décor.

## m15-3 | La question dont tu ignores la réponse | 6
@sit Le blanc
« Comment réglez-vous une protection wattmétrique homopolaire ? » Silence. Tu ne sais pas. Ce moment peut te faire gagner le poste.
@pas La réponse en trois temps
1. **Je dis où je m’arrête** : « Je n’ai pas réglé moi-même ce type de protection. »
2. **Je montre ce que je sais autour** : « Je sais qu’elle détecte un défaut à la terre sur un réseau à neutre compensé. »
3. **Je dis comment je ferais** : « Je partirais des prescriptions du distributeur et je ferais valider le réglage. »
@idee Pourquoi ça marche
Un ingénieur qui invente est dangereux. Un ingénieur qui connaît ses limites et sa méthode est rassurant. Le recruteur teste souvent **cela**, pas la réponse.
@piege Les trois mauvaises réactions
Inventer. Se taire. S’excuser longuement.
@qcm On te demande si tu maîtrises un logiciel que tu n’as jamais ouvert. Que réponds-tu ?
+ « Non, pas celui-là. J’utilise tel autre, je connais la méthode, et voici comment je m’y mettrais »
- « Oui, un peu »
- « Oui, sans problème »
- « Non »
why: Un « oui » faux se découvre la première semaine. Un « non » sec ferme la porte. La vérité plus une passerelle, c’est la bonne réponse.

## m15-4 | L’entretien en anglais | 7
@sit “Could you walk me through your last project?”
L’offre demande un anglais opérationnel. La conversation peut basculer sans prévenir. L’accent ne compte pas. La clarté, si.
@pas Ton kit de survie
| Moment | Phrase |
| Gagner du temps | “That’s a good question. Let me think for a second.” |
| Faire répéter | “Sorry, could you rephrase that, please?” |
| Contourner un mot | “I don’t have the exact word, but it’s the device that…” |
| Structurer | “There are three points. First… Second… Finally…” |
| Nuancer | “In that case, I would first check…” |
@ex Ta présentation en anglais, à adapter
“I’m an electrical and automation engineer with ten years of experience. I design low-voltage systems and control architectures, I write specifications, and I follow suppliers up to the FAT and SAT. I’d like to join your team because the job combines design and project follow-up, in the water sector.”
@pas Les faux amis du métier
- **Earthing** (britannique) et **grounding** (américain) : mise à la terre.
- **Breaker** : disjoncteur. **Switch** : interrupteur, ou commutateur réseau.
- **Actual** veut dire réel, pas actuel. **Eventually** veut dire finalement, pas éventuellement.
- **Commissioning** : mise en service. **Commission** : ce n’est pas la même chose.
@qcm Comment dit-on « réserve de fin de travaux » ?
+ Punch list item
- Reserve
- Booking
- Spare part
why: La liste des réserves s’appelle punch list, ou snag list en anglais britannique.

## m15-5 | Salaire, questions, fin d’entretien | 6
@sit « Quelles sont vos prétentions ? »
Répondre trop vite, c’est se limiter. Refuser de répondre, c’est agaçant. Il faut une fourchette préparée, et une raison.
@pas Se préparer
1. Fixe ton **minimum**, en dessous duquel tu refuses. Garde-le pour toi.
2. Fixe ta **cible**.
3. Annonce une **fourchette** dont le bas est au-dessus de ton minimum.
4. Raisonne en **ensemble** : fixe, variable, intéressement, télétravail, déplacements, congés, formation.
@dire La formule
« Au vu du périmètre, études, consultations et suivi jusqu’aux essais, je me situe entre X et Y brut annuel. Je regarde aussi l’ensemble : variable, télétravail et déplacements. Quelle est votre enveloppe ? »
@pas Des questions qui te font remarquer
- « Combien de projets suit un ingénieur de l’équipe en même temps ? »
- « Où s’arrête votre ingénierie, et où commence celle du sous-traitant ? »
- « Quels sont vos standards internes pour les TGBT et les automates ? »
- « Qu’est-ce qui ferait dire, dans un an, que ce recrutement est réussi ? »
@pas Les cinq dernières minutes
Résume en deux phrases pourquoi le poste te correspond. Demande la suite et le délai. Le soir même, envoie un court message de remerciement avec un point précis de la conversation.
@qcm Quelle question évites-tu au premier entretien ?
+ « Que fait votre entreprise, exactement ? »
- « Comment l’équipe est-elle organisée ? »
- « Quel est le premier projet prévu ? »
- « Quelle est la part de déplacements ? »
why: Elle montre que tu n’as rien préparé. Les trois autres montrent que tu te projettes.
`);
