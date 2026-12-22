/* Deuxième cas : Belcourt, en phase offre. Même format que les cours.
Hypothèses de charge imposées pour que l'appli puisse corriger ; prix et projet inventés. */
window.CAS_TXT += String.raw`
# bel | Belcourt, en phase offre | Trois semaines pour concevoir et chiffrer le lot EIC d’une station de 100 000 EH, au milieu de contraintes de site. | 0
## bel-0 | Le dossier de consultation | 25
@pas Ton rôle
Tu es l’ingénieur **offre**. Le client remplace sa station d’épuration. Ton entreprise répond comme mandataire, avec une société de génie civil. En trois semaines, tu rends un bilan, un unifilaire, une architecture, un prix et ton chapitre du mémoire technique.

En offre, on vise environ 15 % de précision sur les quantités. On va vite, mais on **écrit ses hypothèses**. Le projet, le client et les prix sont inventés.
@pas Le site
- 100 000 EH, 20 000 m³ par jour, pointe de 2 500 m³/h par temps de pluie.
- Boues activées, deux clarificateurs, déshydratation par centrifugeuses, traitement des odeurs.
- L’ancienne station reste en service jusqu’au basculement.
- Le bas du terrain est **inondable** : les plus hautes eaux connues sont à 1,20 m au-dessus du sol.
- Le relevage d’entrée ne doit **jamais** s’arrêter.
@pas Ce que le client impose
| Article | Exigence |
| EIC-1 | Poste 20 kV à comptage HTA, court-circuit 250 MVA. Deux transformateurs : un seul doit porter P1 et P2. tan φ de 0,40 au plus |
| EIC-2 | Groupe pour toutes les charges P1, 24 h d’autonomie. Onduleur de 30 min pour le contrôle-commande |
| EIC-3 | Départs moteurs en tiroirs débrochables. THDu de 5 % au plus au TGBT. 20 % de place libre par tableau, 15 % de puissance libre par transformateur. Chute de tension : 3 % éclairage, 5 % autres |
| EIC-4 | Plancher électrique au moins 0,50 m au-dessus des plus hautes eaux. Transformateurs, TGBT et groupe dans trois locaux séparés, sous 35 °C |
| EIC-5 | Câbles sous fourreaux enterrés, puissance et courants faibles séparés. Chambre tous les 50 m et à chaque changement de direction. 30 % de fourreaux vides |
| EIC-6 | Un automate par zone, anneau en fibre, deux postes de supervision redondants, IEC 62443 |
| EIC-7 | Pièces à remettre : bilan, unifilaire, architecture, locaux, note sur le neutre, prix, mémoire |
@pas Les équipements
P1 : vital, secouru. P2 : procédé, tient si un transformateur tombe. P3 : délestable quelques heures.

| Zone | Équipement | Installés | Secours | Pn (kW) | Démarrage | Priorité |
| Relevage | Pompes de relevage | 4 | 1 | 45 | Variateur | P1 |
| Relevage | Dégrilleur grossier | 1 | 0 | 1,1 | Direct | P1 |
| Relevage | Pompes toutes eaux | 2 | 1 | 3 | Direct | P1 |
| Prétraitement | Dégrilleurs fins | 2 | 0 | 1,5 | Direct | P2 |
| Prétraitement | Compacteurs | 2 | 0 | 4 | Direct | P2 |
| Prétraitement | Surpresseurs du dessableur | 2 | 1 | 7,5 | Direct | P2 |
| Prétraitement | Pont du dessableur | 1 | 0 | 0,75 | Direct | P2 |
| Prétraitement | Pompes à sables | 2 | 1 | 5,5 | Direct | P2 |
| Prétraitement | Classificateur à sables | 1 | 0 | 1,1 | Direct | P2 |
| Prétraitement | Concentrateur à graisses | 1 | 0 | 0,55 | Direct | P2 |
| Biologie | Surpresseurs d’aération | 4 | 1 | 132 | Variateur | P2 |
| Biologie | Agitateurs | 4 | 0 | 5,5 | Direct | P2 |
| Biologie | Recirculation interne | 3 | 1 | 11 | Direct | P2 |
| Clarification | Ponts racleurs | 2 | 0 | 0,75 | Direct | P2 |
| Clarification | Recirculation des boues | 3 | 1 | 22 | Variateur | P2 |
| Clarification | Boues en excès | 2 | 1 | 5,5 | Direct | P2 |
| Clarification | Flottants | 2 | 1 | 2,2 | Direct | P2 |
| Boues | Tables d’égouttage | 2 | 0 | 1,5 | Direct | P3 |
| Boues | Centrifugeuses, moteur principal | 2 | 1 | 75 | Variateur | P3 |
| Boues | Centrifugeuses, vis | 2 | 1 | 15 | Variateur | P3 |
| Boues | Pompes gaveuses | 2 | 1 | 7,5 | Variateur | P3 |
| Boues | Préparation du polymère | 1 | 0 | 5 | Direct | P3 |
| Boues | Pompes à polymère | 2 | 1 | 1,1 | Variateur | P3 |
| Boues | Vis de convoyage | 2 | 0 | 5,5 | Direct | P3 |
| Odeurs | Ventilateurs | 2 | 1 | 45 | Démarreur | P2 |
| Odeurs | Pompes de lavage | 4 | 2 | 4 | Direct | P2 |
| Odeurs | Pompes doseuses | 4 | 0 | 0,37 | Direct | P2 |
| Utilités | Eau industrielle | 2 | 1 | 7,5 | Variateur | P2 |
| Utilités | Compresseur | 1 | 0 | 11 | Direct | P3 |
| Bâtiments | Éclairage | — | — | 25 | — | P3 |
| Bâtiments | Chauffage, ventilation | — | — | 60 | — | P3 |
| Bâtiments | Climatisation des locaux | — | — | 15 | — | P2 |
| Bâtiments | Prises, laboratoire | — | — | 20 | — | P3 |
| Bâtiments | Pont roulant | 1 | 0 | 7,5 | Direct | P3 |
| Contrôle | Automates, instruments | — | — | 15 | Onduleur | P1 |

Et 106 instruments : 16 au relevage et prétraitement, 50 en biologie et clarification, 20 aux boues, 20 aux odeurs et utilités.
@pas Ton calendrier
Questions au client à J+2, bilan à J+5, sources à J+7, unifilaire et architecture à J+10, tranchées à J+12, prix à J+14, risques à J+17, mémoire à J+19, remise à J+21.

## bel-q | Étape 0. Questions au client | 30
@pas Ce qu’on attend
Cinq questions au plus. Chacune doit pouvoir changer ton **prix** ou ta **solution**. Et pour chacune, écris l’hypothèse que tu retiens si le client ne répond pas.
@piege Le piège
Poser une question dont la réponse est déjà dans le dossier. Tous tes concurrents la liront, et le client aussi.
@qcm Laquelle est une bonne question ?
+ « La liste ne cite aucune vanne motorisée. Pouvez-vous confirmer leur nombre ? »
- « Quelle est la puissance de court-circuit du réseau ? »
- « Faut-il un groupe électrogène ? »
- « Quel régime de neutre voulez-vous ? »
why: Les vannes changent le prix, et le dossier n’en parle pas. La puissance de court-circuit et le groupe y figurent. Le régime de neutre est laissé à ton choix.
@libre Écris tes cinq questions, avec l’hypothèse de repli pour chacune.
modele: 1. Vannes motorisées : la liste n’en cite aucune. Sans réponse, je compte 30 vannes en option chiffrée. 2. Raccordement Enedis : qui paie la contribution, et la date est-elle connue ? Sans réponse, elle est exclue du prix et signalée. 3. Niveau de sécurité IEC 62443 visé, et qui fait l’analyse de risque ? Sans réponse, je prends SL 2 et j’inclus l’analyse. 4. Réseaux enterrés de l’ancienne station : un plan existe-t-il ? Sans réponse, je prévois une détection et une provision. 5. Extension future : faut-il réserver une troisième file ? Sans réponse, je m’en tiens aux réserves demandées, 20 % de place et 15 % de puissance.

## bel-1 | Étape 1. Bilan de puissance | 75
@pas Hypothèses à utiliser
Elles sont imposées ici pour que l’appli puisse te corriger. Dans une vraie offre, c’est toi qui les choisis et qui les écris.

| Équipement | η | Charge | cos φ |
| Pompes de relevage | 0,90 | 0,85 | 0,95 |
| Dégrilleur grossier | 0,80 | 0,75 | 0,78 |
| Pompes toutes eaux | 0,84 | 0,75 | 0,80 |
| Surpresseurs d’aération | 0,93 | 0,85 | 0,95 |
| Agitateurs | 0,87 | 0,80 | 0,80 |
| Recirculation interne | 0,90 | 0,80 | 0,83 |

Les autres zones sont déjà calculées, coefficient de zone compris :

| Zone | P (kW) | Q (kvar) | Priorité |
| Prétraitement | 16,2 | 12,0 | P2 |
| Clarification | 43,4 | 17,3 | P2 |
| Odeurs | 49,7 | 30,9 | P2 |
| Eau industrielle | 5,6 | 1,9 | P2 |
| Climatisation des locaux | 9,6 | 5,9 | P2 |
| Contrôle-commande | 12,0 | 5,8 | P1 |
| Boues, bâtiments, compresseur | 165,7 | 64,4 | P3 |

Coefficient de simultanéité général, appliqué au total : **0,90**.
@num Puissance de la zone relevage | kW | 131.2 | 1.5
hint: Trois pompes en service sur quatre, un dégrilleur, une pompe toutes eaux sur deux.
sol: Pompes : 3 × 45 × 0,85 ÷ 0,90 = 127,5. Dégrilleur : 1,0. Toutes eaux : 2,7. Total : 131,2 kW, et 44,7 kvar.
@num Puissance de la zone biologie | kW | 401.7 | 1.5
hint: Trois surpresseurs, quatre agitateurs, deux pompes de recirculation interne.
sol: 361,9 + 20,2 + 19,6 = 401,7 kW, et 147,3 kvar. Presque la moitié de la station à elle seule.
@num Total P1 + P2, avant simultanéité | kW | 669.5 | 1.5
hint: Relevage, contrôle-commande, puis toutes les lignes P2.
sol: 131,2 + 12,0 + 16,2 + 401,7 + 43,4 + 49,7 + 5,6 + 9,6 = 669,4 kW. Les réactifs donnent 265,8 kvar.
@num Puissance apparente P1 + P2, avec simultanéité | kVA | 648 | 2
hint: Racine de P² + Q², puis × 0,90.
sol: √(669,5² + 265,8²) = 720 kVA. × 0,90 = 648 kVA.
@num Puissance active totale à demander au réseau, avec simultanéité | kW | 751.6 | 2
hint: Ajoute les charges P3, puis × 0,90.
sol: (669,5 + 165,7) × 0,90 = 752 kW. Avec les pertes des transformateurs, on demande environ 760 kW.
@piege Les deux erreurs habituelles
Compter les machines de secours : tu ajouterais 45 + 132 + 75 kW et bien d’autres. Ou prendre une charge de 1 partout : tu vendrais un transformateur trop gros, et l’offre serait trop chère.

## bel-2 | Étape 2. Sources et locaux | 75
@pas La règle du client
Un seul transformateur porte P1 et P2, et il lui reste 15 % de puissance libre.
@num Puissance minimale de chaque transformateur | kVA | 762.7 | 1.5
hint: 648 kVA ne doivent pas dépasser 85 % du transformateur.
sol: 648,3 ÷ 0,85 = 763 kVA.
@qcm Que proposes-tu ?
+ 2 × 800 kVA, avec délestage des P3 si l’un tombe
- 2 × 630 kVA
- 2 × 1 000 kVA, par prudence
- 1 × 1 600 kVA
why: 800 kVA suffisent : 81 % de charge en secours. Sans délestage, toute la station demanderait 808 kVA, donc 101 %. Les 1 000 kVA coûtent plus cher sans que le client l’ait demandé : garde-les en option.
@qcm Les charges P1 font 152 kVA, presque toutes sur variateur. Quel groupe ?
+ 250 kVA, avec démarrage échelonné et harmoniques à valider par le fournisseur
- 160 kVA, c’est assez pour 152
- 500 kVA, pour être tranquille
- Aucun, l’onduleur suffit
why: Un petit réseau alimenté par un alternateur se déforme vite avec des variateurs. 250 kVA laisse de la marge, à 61 % de charge. 500 kVA tournerait à moins de 30 % quand une seule pompe est en marche.
@ex Les harmoniques décident du type de variateur
Avec des variateurs ordinaires partout et un seul transformateur en service, environ 726 A de courant déformé. Pour l’harmonique 5 :
= U5 = 5 × 0,33 × 726 ÷ 18 270 = 6,6 %

En ajoutant les rangs 7, 11 et 13, on arrive à environ **8,5 %**. Le client accepte 5 %. **Refusé.**

Avec des variateurs à redresseur actif sur les seuls surpresseurs, on tombe à environ **3,4 %**. Et le réactif baisse aussi : tan φ passe de 0,44 à 0,29, donc plus besoin de condensateurs.

Ce sont des ordres de grandeur, avec des spectres typiques. Le fournisseur doit les confirmer.
@num Surcoût des variateurs actifs sur les quatre surpresseurs | k€ | 36.96 | 1
hint: 190 €/kW au lieu de 120 €/kW, pour 4 × 132 kW.
sol: 70 × 528 = 36 960 €. Un filtre actif de 200 A et un de 100 A coûteraient 42 k€, sans compter la compensation.
@libre+ Défends ton régime de neutre en dix lignes, pour le client.
modele: Nous proposons le schéma TN-S. Le poste est privé, donc le choix est libre. La station compte 21 variateurs : le conducteur de protection séparé et le défaut franc leur conviennent bien. La continuité de service vient de la redondance : pompes et surpresseurs en secours, deux transformateurs, groupe pour les charges vitales. Un défaut sur une machine l’arrête, et la suivante démarre. L’IT éviterait l’arrêt au premier défaut, mais il demande une équipe capable de chercher ce défaut sans attendre, et des filtres adaptés sur les variateurs. Le TT obligerait à poser des différentiels sur tous les départs. Le TN-S est donc le meilleur équilibre entre continuité, coût et compétences de l’exploitant.
@libre+ Liste les locaux électriques, avec une surface et une contrainte pour chacun.
modele: Bâtiment principal, hors d’eau : deux cellules transformateur, environ 12 m² chacune, avec rétention et ventilation. Local TGBT et tiroirs moteurs, environ 60 m², climatisé, dégagement devant les tableaux et mur libre pour 20 % d’extension. Local groupe, environ 30 m², avec cuve, bruit et évacuation des gaz traités. Local contrôle-commande et onduleur, environ 15 m², climatisé. Local déporté près du relevage et des surpresseurs, environ 25 m², pour les variateurs : plancher à 1,70 m au moins au-dessus du sol, soit les 1,20 m de crue plus 0,50 m. Il évite des câbles moteurs blindés de plus de 200 m. Surfaces à confirmer avec les encombrements des fournisseurs.

## bel-3 | Étape 3. Unifilaire de principe | 60
@num Courant nominal d’un transformateur de 800 kVA, côté 400 V | A | 1154.7 | 1.5
hint: S ÷ (√3 × 0,4).
sol: 800 ÷ 0,693 = 1 155 A. Arrivées de 1 250 A.
@num Court-circuit au TGBT, un transformateur, c = 1,05 | kA | 19.2 | 3
hint: Réseau : 0,64 mΩ. Transformateur : 6 % × 400² ÷ 800 000.
sol: 0,64 + 12,0 = 12,64 mΩ. 420 ÷ (√3 × 0,01264) = 19,2 kA. Tenue de 25 kA, avec couplage ouvert. En parallèle, on aurait 36,5 kA.
@qcm Panne de T1. Dans quel ordre l’automatisme agit-il ?
+ Ouvrir l’arrivée T1, délester les P3, fermer le couplage
- Fermer le couplage, puis ouvrir T1
- Démarrer le groupe et attendre
- Tout arrêter et prévenir l’astreinte
why: On isole le défaut, on allège, puis on reprend. Fermer d’abord le couplage remettrait la tension sur le défaut, et T2 passerait à 101 % sans délestage.
@libre Décris ton unifilaire, en montrant comment le relevage reste alimenté.
modele: Poste de livraison 20 kV, disjoncteur général, comptage HTA, deux cellules disjoncteur vers T1 et T2 de 800 kVA. TGBT à deux jeux de barres, arrivées de 1 250 A, couplage normalement ouvert, tenue de 25 kA. Un jeu de barres secouru porte les charges P1 : relevage, dégrilleur, pompes toutes eaux, onduleur. Il est repris par un inverseur réseau / groupe de 250 kVA. Panne de T1 : ouverture de l’arrivée, délestage des P3, fermeture du couplage. Coupure Enedis : le groupe démarre, reprend la barre secourue, et les pompes repartent une par une. Verrouillages : jamais les deux arrivées et le couplage fermés ensemble, jamais le groupe en parallèle avec le réseau. Départs en tiroirs par zone, 20 % de place libre. Les machines jumelles sont réparties sur les deux barres.

## bel-4 | Étape 4. Contrôle-commande | 60
@pas Hypothèses de comptage
- Moteur direct : 3 DI, 1 DO. Variateur en réseau : 2 DI, 1 DO. Démarreur progressif : 4 DI, 1 DO.
- Instruments : un quart en contacts, trois quarts en analogique.
- On compte les machines **installées**, secours compris : le secours aussi a ses signaux.

| Automate | Variateurs | Directs | Démarreurs | Instruments |
| 1. Relevage, prétraitement | 4 | 14 | 0 | 16 |
| 2. Biologie, clarification | 7 | 13 | 0 | 50 |
| 3. Boues | 8 | 5 | 0 | 20 |
| 4. Odeurs, utilités, énergie | 2 | 9 | 2 | 20 |

Pour l’automate 2, prends 13 contacts et 37 mesures.
@num Entrées TOR de l’automate 1 | DI | 54 | 0
hint: 2 × 4 + 3 × 14 + un quart de 16.
sol: 8 + 42 + 4 = 54 DI. En sorties : 18 DO. En analogique : 12 AI.
@num Entrées TOR de l’automate 2 | DI | 66 | 0
hint: 2 × 7 + 3 × 13 + 13.
sol: 14 + 39 + 13 = 66 DI, 20 DO et 37 AI.
@num Total des E/S de la station, sans réserve | E/S | 343 | 1
hint: Automate 3 : 36 DI, 13 DO, 15 AI. Automate 4 : 44 DI, 13 DO, 15 AI.
sol: 84 + 123 + 64 + 72 = 343. Avec 20 % arrondis par automate : 242 DI, 78 DO, 96 AI, soit 416 voies.
@libre Décris l’architecture en dix lignes, pour un client qui n’est pas automaticien.
modele: Quatre automates, un par atelier. Si l’un s’arrête, les trois autres continuent. Ils sont reliés par un anneau de fibre optique : une fibre coupée ne coupe pas la communication. Deux postes de supervision redondants en salle de contrôle affichent la station et enregistrent les données. S’ils s’éteignent, les automates continuent seuls. Les alarmes partent vers l’astreinte. Le réseau de l’usine est séparé du réseau de bureau par une zone tampon entre deux pare-feu. L’accès à distance est fermé par défaut : l’exploitant l’ouvre quand il en a besoin, avec double authentification, et chaque connexion est enregistrée. Un onduleur tient automates, supervision, réseau et mesures pendant 30 minutes. Les machines livrées avec leur propre automate communiquent par une table d’échange fixée avant leur commande.

## bel-5 | Étape 5. Locaux et tranchées | 60
@pas La question
Où placer le bâtiment électrique pour raccourcir les gros câbles, tout en restant hors d’eau ? Ouvre le plan et compare les trois zones.
@sim plan | Compare les trois emplacements
@qcm Quelle zone choisis-tu ?
+ La zone A
- La zone B
- La zone C, plus près des grosses charges
- Le centre exact des puissances
why: A est hors d’eau et proche des charges. C est plus courte, mais il faudrait surélever le plancher de 1,70 m et l’accès serait sous l’eau pendant une crue. Le centre des puissances tombe vers les bassins et la zone inondable.
@num Chute de tension vers le relevage et le prétraitement : 228 A, 234 m, 4 × 95 mm², cos φ 0,93 | % | 5.88 | 4
hint: √3 × I × L × (0,023/S × cos φ + 0,00008 × sin φ), puis divise par 400.
sol: 23,5 V, soit 5,9 %. Le client accepte 5 % : refusé.
@num La même en 4 × 240 mm² | % | 2.73 | 5
hint: Seule la section change.
sol: 10,9 V, soit 2,7 %. Accepté. Il reste de la marge pour le câble entre le tableau du relevage et les moteurs. Vérifie aussi l’échauffement sous fourreau.
@num Longueur de fourreaux à poser : 700 m de tranchées, 6 fourreaux utiles en moyenne, 30 % de réserve arrondis au fourreau supérieur | m | 5600 | 0
hint: 6 × 1,30, arrondi au-dessus, puis × 700.
sol: 7,8, donc 8 fourreaux. 8 × 700 = 5 600 m. Pour les chambres : 14 pour la règle des 50 m, plus 8 changements de direction, soit 22.
@libre Que dis-tu au génie civil, et quand ?
modele: Dès J+5, je lui donne l’emplacement du bâtiment, ses surfaces et la hauteur de plancher. À J+12, je lui donne le tracé des tranchées, leur largeur, les fourreaux, les 22 chambres, et la liste des traversées de murs. Je lui demande ses réseaux de tuyauterie pour repérer les croisements, et je propose des tranchées communes quand c’est possible. Puissance et courants faibles restent dans des fourreaux séparés. Dans la partie inondable, les chambres et les entrées de câbles sont étanches. On signe ensemble qui creuse, qui pose et qui rebouche.

## bel-6 | Étape 6. Le prix | 90
@pas Tes prix de base (inventés pour l’exercice)
| Poste | Prix |
| Poste de livraison | 95 000 € |
| Cellule HTA transformateur | 18 000 € |
| Transformateur 800 kVA | 22 000 € |
| Groupe 250 kVA avec cuve | 75 000 € |
| Inverseur 630 A / onduleur 20 kVA | 9 000 € / 18 000 € |
| Colonne de TGBT | 9 000 € |
| Tiroir direct jusqu’à 11 kW / jusqu’à 55 kW | 2 200 € / 3 500 € |
| Tiroir pour variateur | 2 500 € |
| Variateur standard | 120 €/kW, 1 500 € au moins |
| Variateur à redresseur actif | 190 €/kW |
| Automate / armoire câblée | 9 000 € / 12 000 € |
| Voie TOR / voie analogique | 45 € / 120 € |
| Poste de supervision / commutateur | 25 000 € / 3 000 € |
| Instrument, prix moyen | 2 800 € |
| Câble 4 × 240 / 4 × 95 | 115 €/m / 48 €/m |
| Tranchée / fourreau / chambre | 85 €/m / 9 €/m / 1 400 € |
| Études et programmation | 90 €/h |
@num Prix de tous les variateurs, surpresseurs en redresseur actif | k€ | 160.4 | 1
hint: Installés : 4 × 45, 3 × 22, 2 × 75, 2 × 15, 2 × 7,5 (gaveuses), 2 × 1,1, 2 × 7,5 (eau), et 4 × 132 en actif. Attention au minimum de 1 500 €.
sol: Standard : 21 600 + 7 920 + 18 000 + 3 600 + 3 000 + 3 000 + 3 000 = 60 120 €. Actifs : 528 × 190 = 100 320 €. Total : 160 440 €.
@num Prix des réseaux enterrés : 700 m de tranchées, 5 600 m de fourreaux, 22 chambres | k€ | 140.7 | 0.5
hint: Trois multiplications.
sol: 59 500 + 50 400 + 30 800 = 140 700 €.
@num Programmation : 1,2 h par E/S, 343 E/S | k€ | 37.0 | 1
hint: Heures × 90 €.
sol: 412 h × 90 = 37 044 €.
@ex Le chiffrage complet de référence
| Bloc | k€ |
| Poste HTA, transformateurs, groupe, onduleur | 284,2 |
| TGBT, tiroirs, variateurs, démarreurs | 432,9 |
| Câbles et fibre | 135,3 |
| Automates, supervision, instruments | 474,7 |
| Réseaux enterrés | 140,7 |
| Montage : 35 % du matériel BT et des câbles | 198,9 |
| Programmation | 37,0 |
| Essais : 2 personnes, 6 semaines de 35 h | 37,8 |
| Études : 8 % du total | 151,4 |

Il compte 11 colonnes de TGBT et 8 tiroirs en réserve : ce sont les 20 % de place libre demandés. Tes quantités peuvent différer de 10 à 15 % sans que ce soit une erreur, si tu sais les expliquer.
@num Total du lot EIC | k€ | 1893 | 0.5
hint: Additionne les neuf blocs.
sol: 1 893 k€ environ.
@num Ratio du total par kW installé, pour 1 385 kW | €/kW | 1367 | 1.5
hint: Total en euros ÷ kW installés.
sol: 1 893 000 ÷ 1 385 = 1 367 €/kW. En offre, tu le compares aux projets passés. Un écart de 30 % doit s’expliquer.
@libre Écris les hypothèses et exclusions qui accompagnent ton prix.
modele: Hypothèses : 65 moteurs selon la liste, 106 instruments, 30 vannes motorisées chiffrées en option. Bâtiment électrique en zone A, local déporté pour les variateurs. Deux transformateurs de 800 kVA, avec délestage des charges P3 en cas de panne. Variateurs à redresseur actif sur les surpresseurs. Chantier de jour, prix valables trois mois. Exclusions : contribution au raccordement Enedis, génie civil des locaux, dévoiement de réseaux enterrés non signalés, dépollution des terres, adaptation de l’ancienne station. Options : vannes motorisées, transformateurs de 1 000 kVA, contrat de maintenance.

## bel-7 | Étape 7. Risques et opportunités | 45
@idee À quoi sert cette matrice
Elle répond à une question du chef d’offre : « combien dois-je mettre de côté ? » On multiplie chaque impact par sa probabilité, puis on additionne. Le résultat s’appelle la **provision**.
@pas Tes risques et tes opportunités
| Risque | Probabilité | Impact (k€) | Action |
| Bilan procédé qui augmente après l’offre | 30 % | 60 | Date de gel, réserve de 15 % |
| Raccordement Enedis en retard | 30 % | 50 | Demande déposée tôt, solution provisoire |
| THDu au-dessus de 5 % aux essais | 15 % | 45 | Étude d’harmoniques, garantie du fournisseur |
| Réseaux enterrés inconnus | 40 % | 35 | Détection avant travaux, exclusion au contrat |
| Crue pendant le chantier | 10 % | 120 | Phasage hors saison, assurance |
| Vannes motorisées oubliées | 60 % | 40 | Question au client, option chiffrée |
| Ancienne station à maintenir plus longtemps | 25 % | 60 | Basculement par files |
| Hausse du cuivre | 40 % | 20 | Formule de révision, achat anticipé |

| Opportunité | Probabilité | Gain (k€) |
| Tranchées communes avec le génie civil | 50 % | 30 |
| Achats groupés des tiroirs et variateurs | 40 % | 25 |
| Moins de tiroirs grâce aux unités packagées | 30 % | 20 |
@num Provision pour risques | k€ | 112.75 | 0.5
hint: Somme des probabilités × impacts.
sol: 18 + 15 + 6,75 + 14 + 12 + 24 + 15 + 8 = 112,75 k€.
@num Provision nette, opportunités déduites | k€ | 81.75 | 0.5
hint: Retire 15 + 10 + 6.
sol: 112,75 − 31 = 81,75 k€.
@num Prix de vente avec cette provision et 8 % de marge sur le prix | k€ | 2147 | 0.5
hint: (1 893 + 81,75) ÷ (1 − 0,08).
sol: 1 974,8 ÷ 0,92 = 2 147 k€.
@qcm Quel risque transfères-tu au client plutôt que de le garder ?
+ Les réseaux enterrés non signalés, par une exclusion écrite
- Le dépassement de THDu
- L’erreur de comptage des E/S
- Le retard de ton sous-traitant
why: Le client possède l’information, ou devait l’avoir. Les trois autres dépendent de ton travail : les transférer serait injuste et te ferait perdre des points.
@libre Ajoute trois risques précis de ton cru, avec cause, conséquence, montant et action.
modele: Automaticien principal indisponible au moment des FAT, faute de doublure : trois semaines de retard, 20 k€, je nomme un remplaçant dès le lancement. Table d’échange des centrifugeuses fournie trop tard : programme à reprendre sur site, 12 k€, je la rends obligatoire à la commande et je l’essaie en FAT. Encombrement des variateurs actifs plus grand que prévu : local déporté à agrandir après le béton, 25 k€, je demande les plans d’encombrement avant de transmettre les surfaces au génie civil.

## bel-8 | Étape 8. Le mémoire technique | 75
@idee Le client n’achète pas des câbles
Il achète une station qui ne déborde pas, une facture d’énergie raisonnable et un exploitant tranquille. Ton chapitre répond à ces trois envies, avec des preuves.
@pas Un plan qui marche
1. **Ce que vous y gagnez** : trois bénéfices en trois lignes.
2. **La continuité de service** : que se passe-t-il si… ?
3. **L’énergie et la qualité du courant.**
4. **L’exploitation et la maintenance.**
5. **La cybersécurité.**
6. **Le basculement** depuis l’ancienne station.
7. **Nos hypothèses** et ce que nous attendons de vous.
@piege Le piège
Recopier le cahier des charges. « Nous fournirons un groupe conforme » ne rapporte aucun point. « Le relevage redémarre moins d’une minute après une coupure, et tient 24 heures » en rapporte. N’annonce que ce que ton étude peut prouver.
@qcm Quelle phrase vaut le plus de points ?
+ « Si un transformateur tombe, toute la file eau continue ; seules les boues attendent, elles ont du stockage »
- « Notre solution est robuste et innovante »
- « Nous respecterons l’article EIC-1 »
- « Deux transformateurs de 800 kVA seront fournis »
why: Elle décrit ce que vit l’exploitant. Pense quand même à vérifier avec le procédé que le stockage des boues suffit.
@libre Écris le paragraphe « continuité de service » en 150 mots, pour un élu.
modele: Votre station ne doit jamais déborder. Nous l’avons conçue à partir de cette phrase. Si le réseau électrique tombe, un groupe démarre seul et relance les pompes d’entrée, une par une. Il peut tenir 24 heures sans ravitaillement. Pendant ces quelques secondes, les automates restent alimentés par batterie : rien n’est perdu, et l’exploitant voit tout. Si l’un des deux transformateurs tombe, l’autre porte tout le traitement de l’eau. Seul l’atelier des boues attend, car il dispose d’un stockage. Si une pompe tombe, la suivante démarre sans intervention. Enfin, tous les locaux électriques sont placés au moins cinquante centimètres au-dessus de la plus haute crue connue. L’ancienne station reste en service jusqu’à ce que la nouvelle ait fait ses preuves, file par file.

## bel-9 | Note ton offre | 10
@pas La grille du responsable
Donne-toi 0, 1 ou 2 pour chaque ligne : absent, partiel, juste et justifié.

| Étape | Ce qu’il regarde en premier |
| Questions | Chacune peut changer le prix, et a son repli |
| Bilan | Secours exclus, trois totaux cohérents |
| Sources | Règle N-1 tenue avec 15 % libres, groupe adapté aux variateurs |
| Unifilaire | Relevage alimenté dans tous les cas, verrouillages, Icc chiffré |
| Architecture | E/S justifiées, usine et bureau séparés |
| Tranchées | Locaux hors d’eau, chute de tension sous 5 %, réserves comptées |
| Prix | Neuf blocs, ratios crédibles, exclusions écrites |
| Risques | Précis, chiffrés, une action chacun |
| Mémoire | Un élu comprend en deux minutes |
@dire La phrase pour l’entretien
« En offre, je fige vite les gros choix, j’écris mes hypothèses et je chiffre mes risques. En exécution, je tiens ces hypothèses, ou j’alerte. »
`;
