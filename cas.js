// Le cas complet. Même format que les cours, avec @libre (réponse rédigée) et modele: (exemple de réponse)
window.CAS_TXT = String.raw`
# cas | Les Trois-Rives, en exécution | Tu prends le lot EIC d’une station de 60 000 EH : études, choix du fournisseur, budget, essais. | 0
## cas-0 | Le dossier du client | 10
@pas Ce qu’on te confie
Une station d’épuration neuve de 60 000 équivalents-habitants. Tu reçois les exigences du client et la liste des moteurs. À toi de produire les études d’exécution. La station, les offres et les prix sont inventés.
@pas Exigences du client
- Livraison en 20 kV, court-circuit du réseau : 250 MVA. Comptage en HTA.
- Distribution en 400 V. La perte d’un transformateur n’arrête aucun traitement, **réserve de 20 % comprise**.
- Un groupe électrogène reprend les équipements vitaux.
- 20 % de réserve sur les E/S.
- Supervision redondante, télémaintenance possible, cybersécurité selon l’IEC 62443.
@pas Liste des récepteurs
| Récepteur | Installés | En service | Pn (kW) | η | Charge | cos φ | Secouru |
| Relevage (var.) | 3 | 2 | 45 | 0,91 | 0,85 | 0,95 | 2 |
| Prétraitements | 1 | 1 | 30 | 0,88 | 0,75 | 0,82 | Oui |
| Surpresseurs (var.) | 4 | 3 | 160 | 0,93 | 0,85 | 0,95 | 1 |
| Agitateurs | 6 | 6 | 7,5 | 0,88 | 0,80 | 0,80 | Non |
| Recirculation (var.) | 3 | 2 | 30 | 0,90 | 0,80 | 0,95 | 1 |
| Ponts racleurs | 2 | 2 | 1,5 | 0,80 | 0,80 | 0,75 | Oui |
| Centrifugeuses (var.) | 2 | 2 | 75 | 0,91 | 0,75 | 0,95 | Non |
| Eau industrielle | 2 | 1 | 22 | 0,91 | 0,80 | 0,85 | Non |
| Ventilateurs (var.) | 2 | 2 | 55 | 0,92 | 0,80 | 0,95 | Non |
| Traitement UV | 1 | 1 | 60 | 1 | 0,90 | 0,95 | Non |
| Bâtiments | 1 | 1 | 80 | 1 | 0,60 | 0,90 | 25 % |
| Contrôle-commande | 1 | 1 | 10 | 1 | 0,80 | 0,90 | Oui |

η est le rendement du moteur et du variateur ensemble.

## cas-a | A. Bilan et sources | 45
@pas Rappel
P = en service × Pn × charge ÷ rendement. Q = P × tan φ. On additionne les P entre eux et les Q entre eux.
@num Puissance active totale de la station | kW | 994.2 | 1.5
hint: Commence par les surpresseurs : 3 × 160 × 0,85 ÷ 0,93 = 438,7 kW. Fais pareil pour les onze autres lignes.
sol: Relevage 84,1 ; prétraitements 25,6 ; surpresseurs 438,7 ; agitateurs 40,9 ; recirculation 53,3 ; ponts 3,0 ; centrifugeuses 123,6 ; eau industrielle 19,3 ; ventilateurs 95,7 ; UV 54,0 ; bâtiments 48,0 ; contrôle-commande 8,0. Total : 994,2 kW.
@num Puissance réactive totale | kvar | 369.5 | 2.5
hint: tan φ vaut 0,329 pour 0,95 ; 0,698 pour 0,82 ; 0,75 pour 0,80 ; 0,882 pour 0,75 ; 0,620 pour 0,85 ; 0,484 pour 0,90.
sol: 27,6 + 17,8 + 144,2 + 30,7 + 17,5 + 2,6 + 40,6 + 12,0 + 31,4 + 17,7 + 23,2 + 3,9 = 369,5 kvar, aux arrondis près.
@num+ Facteur de puissance de la station | — | 0.937 | 1
hint: P ÷ S.
sol: 994,2 ÷ 1 060,6 = 0,94.
@num Puissance à prévoir, avec simultanéité 0,90 et réserve 20 % | kVA | 1145.5 | 1.5
hint: S = √(P² + Q²) = 1 061 kVA, puis les deux coefficients.
sol: 1 060,6 × 0,90 × 1,20 = 1 145 kVA.
@qcm Quels transformateurs retiens-tu ?
+ 2 × 1 250 kVA
- 2 × 1 000 kVA
- 2 × 800 kVA
- 1 × 1 250 kVA
why: Un seul transformateur doit porter 1 145 kVA. 1 000 kVA suffisent aujourd’hui (95 %) mais pas avec la réserve.
@num Puissance apparente secourue, sans réserve | kVA | 326.3 | 2
hint: Relevage 2, prétraitements, 1 surpresseur, 1 recirculation, ponts, 25 % des bâtiments, contrôle-commande.
sol: P = 305,5 kW, Q = 114,6 kvar, donc S = 326 kVA. Avec 20 % : 392 kVA. On retient un groupe de 500 kVA.
@qcm+ Quel groupe électrogène retiens-tu, avec 20 % de réserve ?
+ 500 kVA
- 400 kVA
- 630 kVA
- 330 kVA
why: 326 × 1,20 = 392 kVA. Un groupe de 400 kVA n’aurait que 2 % de marge, avec une charge faite surtout de variateurs. 500 kVA tourne à 65 %.
@libre Faut-il prévoir des condensateurs ? Réponds en cinq lignes.
modele: Pas d’office. La station est à tan φ = 0,37, et avec les transformateurs on approche 0,40 à 0,42, proche du seuil de 0,4 souvent retenu pour la facturation. Les variateurs font environ 80 % de la puissance active : des condensateurs simples risquent la résonance. Je réserve la place, je mesure en service, et s’il en faut je les prends avec selfs anti-harmoniques.

## cas-b | B. Unifilaire HTA/BT | 40
@num Courant de base IB du poste | A | 72.2 | 2
hint: Deux transformateurs de 1 250 kVA en 20 kV.
sol: 2 500 ÷ (√3 × 20) = 72,2 A. Au-dessus de 45 A, et deux transformateurs : disjoncteur obligatoire.
@num Réglage maximal de la protection de phase | A | 577 | 2
hint: La plus petite valeur entre 8 × IB et 0,8 × le court-circuit biphasé minimal, ici environ 5 000 A.
sol: 8 × 72,2 = 577 A. Le défaut doit être éliminé en 0,2 s au plus. Le distributeur valide.
@num+ Temps maximal pour éliminer un défaut au poste de livraison | s | 0.2 | 0
hint: Le distributeur doit garder sa sélectivité au-dessus de toi.
sol: 0,2 s au plus, avec un réglage validé par le distributeur.
@qcm Couplage du TGBT en marche normale ?
+ Ouvert, verrouillé avec les deux arrivées
- Fermé en permanence
- Ouvert, sans verrouillage
- Pas de couplage
why: Fermé, il mettrait les transformateurs en parallèle : 54 kA au lieu de 29. Sans couplage, la perte d’un transformateur arrêterait la moitié de la station.
@sim unifilaire | Vérifie ton schéma en le manœuvrant
@libre Décris ton unifilaire en dix lignes : sources, barres, départs vitaux, verrouillages, régime de neutre.
modele: Poste 20 kV avec disjoncteur général et comptage HTA. Deux départs disjoncteur vers T1 et T2, 1 250 kVA, 20 kV / 400 V, Dyn11, 6 %. TGBT à deux jeux de barres, arrivées 2 000 A, couplage normalement ouvert. Une barre secourue, reprise par un inverseur réseau / groupe de 500 kVA. Sur la barre secourue : relevage, prétraitements, surpresseur 1, recirculation, ponts racleurs, onduleurs, un quart des bâtiments. Les machines jumelles sont réparties entre les barres A et B. Verrouillages : jamais deux arrivées et le couplage fermés ensemble, jamais le groupe en parallèle avec le réseau. Schéma TN-S : défaut coupé par les disjoncteurs, bon comportement avec les variateurs.
@libre+ Quel schéma de liaison à la terre choisis-tu, et pourquoi pas les autres ?
modele: Je commence par le cahier des charges : il ne l’impose pas, et le poste est privé, donc j’ai le choix. Je prends le TN-S : le défaut devient un court-circuit, coupé par les disjoncteurs, et le PE séparé convient aux variateurs et aux réseaux. L’IT éviterait l’arrêt au premier défaut, mais il demande un contrôleur d’isolement et une équipe capable de chercher le défaut vite. Le TT obligerait à poser des différentiels partout, délicats avec les variateurs. Ici, la continuité vient de la redondance des machines.

## cas-c | C. Départ du surpresseur | 50
@pas Données
- Variateur d’un moteur de 160 kW, câble cuivre PR, 120 m, sur chemin perforé.
- 40 °C : facteur 0,91. Quatre circuits jointifs : facteur 0,77.
- Facteur de puissance global à l’entrée du variateur, à pleine charge : 0,90.
- Iz avant correction : 120 mm² = 346 A ; 150 = 399 A ; 185 = 456 A ; 240 = 538 A.
- Cuivre : 0,023 Ω·mm²/m. PE de 95 mm². Facteur de tension : 1,05.
@num Court-circuit au TGBT, un seul transformateur | kA | 29.1 | 2.5
hint: Réseau : 0,64 mΩ. Transformateur : 0,06 × 400² ÷ 1 250 000.
sol: 0,64 + 7,68 = 8,32 mΩ. 420 ÷ (√3 × 0,00832) = 29,1 kA. On demande 36 kA.
@num+ Et avec les deux transformateurs en parallèle ? | kA | 54.1 | 2.5
hint: L’impédance des transformateurs est divisée par deux, pas celle du réseau.
sol: 0,64 + 3,84 = 4,48 mΩ. 420 ÷ (√3 × 0,00448) = 54,1 kA. D’où le couplage ouvert et verrouillé.
@num Courant d’emploi IB | A | 275.9 | 1.5
hint: P = 160 ÷ 0,93, puis divise par √3 × 400 × 0,90.
sol: 172 043 ÷ 623,5 = 276 A. Réglage Ir = 280 A.
@num Section retenue | mm² | 185 | 0
hint: Iz × 0,91 × 0,77 doit être supérieur ou égal à 280 A.
sol: 150 mm² : 279,6 A, refusé de peu. 185 mm² : 319,5 A, accepté.
@num Chute de tension en pourcentage | % | 2.05 | 6
hint: cos φ du fondamental : 0,95. Réactance : 0,08 mΩ/m.
sol: 8,2 V, soit 2,1 %.
@num Longueur maximale protégée, magnétique à 4 000 A et tolérance de 15 % | m | 109 | 3
hint: 0,8 × 230 × 185 ÷ (0,023 × (1 + 185/95) × 4 600).
sol: 109 m, alors que le câble en fait 120. Réglage refusé. À 1 400 A, on obtient 312 m.
@num+ Nouvelle longueur maximale avec un magnétique à 1 400 A | m | 312 | 2
hint: Même formule, avec 1,15 × 1 400 = 1 610 A.
sol: 312 m pour un câble de 120 m : accepté. Le constructeur du variateur confirme l’appel de courant à la mise sous tension.
@libre Le même départ passe sur groupe électrogène. Que vérifies-tu, et que décides-tu ?
modele: Le groupe de 500 kVA donne environ 2,9 kA à ses bornes, contre 29 kA sur transformateur. En bout de câble, le courant de défaut tombe vers 2,0 kA. À 6 × Ir, le déclenchement n’est garanti qu’à 1 932 A : 4 % de marge, trop peu. À 5 × Ir, soit 1 400 A, il est garanti à 1 610 A : 25 % de marge. Je garde 1 400 A, ce que permet un variateur puisqu’il n’a pas de pointe de démarrage. Je refais le calcul avec les réactances réelles de l’alternateur.

## cas-d | D. Cheminements | 20
@pas Données
Dans la galerie : 4 câbles de 58 mm, 3 de 32 mm et 6 de 16 mm, en une couche, avec 30 % de réserve.
@num Largeur minimale | mm | 551 | 1
hint: Somme des diamètres × 1,30.
sol: 424 × 1,30 = 551 mm. Chemin de 600 mm. Mesure et fibre sur un support séparé.
@num Courant admissible du 185 mm² si le facteur de groupement tombe à 0,72 | A | 298.8 | 1
hint: 456 × 0,91 × 0,72.
sol: 298,8 A, supérieur à 280 A. La section reste bonne, la marge passe de 14 à 7 %.
@libre Cite six points à contrôler dans la maquette 3D.
modele: Rayons de courbure à l’entrée des tableaux. Séparation puissance et mesure, croisements à angle droit. Conflits avec tuyaux, gaines d’air et passerelles. Accès pour tirer et remplacer un câble. Réservations, coupe-feu et étanchéité des traversées, avant coulage. Zones humides, corrosives ou ATEX : matériau, supports, presse-étoupes.

## cas-e | E. Contrôle-commande | 60
@pas Données de l’automate 1
10 variateurs en réseau (2 DI, 1 DO), 6 moteurs directs (3 DI, 1 DO), 5 vannes tout ou rien (4 DI, 2 DO), 3 vannes réglantes (1 AO, 1 AI), 8 contacts divers, 6 états de disjoncteurs, 12 mesures.
@num Nombre d’entrées TOR, sans réserve | DI | 72 | 0
hint: 20 + 18 + 20 + 8 + 6.
sol: 72 DI. Avec 20 % : 87, donc 6 cartes de 16.
@num Nombre d’entrées analogiques, avec réserve de 20 % | AI | 18 | 0
hint: 12 mesures + 3 recopies.
sol: 15 × 1,20 = 18, donc 3 cartes de 8. En sorties : 26 DO, soit 32 avec réserve, et 3 AO, soit 4.
@num+ Nombre de cartes de 16 sorties TOR, réserve comprise | cartes | 2 | 0
hint: 10 variateurs, 6 moteurs, 5 vannes à 2 sorties.
sol: 10 + 6 + 10 = 26 DO. Avec 20 % : 32 voies, donc 2 cartes, pleines.
@num Le seuil L2 est à 2,40 m, radar 0-4 m. Quelle valeur en mA ? | mA | 13.6 | 0.5
hint: 4 + 16 × mesure ÷ étendue.
sol: 4 + 16 × 0,6 = 13,6 mA.
@num+ Et l’alarme de débordement à 3,20 m ? | mA | 16.8 | 0.5
hint: Même formule.
sol: 4 + 16 × 0,8 = 16,8 mA. Les autres seuils : 6,4 mA à 0,60 m, 8,0 mA à 1,00 m, 11,2 mA à 1,80 m.
@libre Écris l’analyse fonctionnelle du relevage : modes, marche normale, permutation, défauts, radar en panne, reprise après coupure.
modele: Modes : local prioritaire au pied de la machine, manuel distant, automatique. Les sécurités câblées restent actives dans tous les modes. Marche : à L1 (1,80 m) une pompe démarre, un régulateur tient le niveau par la vitesse ; à L2 (2,40 m) la deuxième démarre, même vitesse pour les deux ; à L0 (1,00 m) arrêt. Permutation : à chaque démarrage, pompe disponible la moins utilisée. Défaut pompe : arrêt, alarme, démarrage de la suivante, réarmement volontaire. Marche à sec : LSLL coupe par câblage. Débordement : LAHH, alarme prioritaire, marche des pompes que l’alimentation permet, durée enregistrée. Radar hors plage 5 s : alarme, passage sur poires à vitesse fixe. Reprise sur groupe : redémarrage échelonné, deux pompes au plus.
@libre+ Décris l’architecture : automates, réseau, supervision, accès distant.
modele: Trois automates par zone de procédé : relevage et biologie, boues, énergie et utilités. Les unités packagées gardent leur automate, avec une table d’échange figée avant commande. Anneau en fibre optique entre les bâtiments. Deux serveurs de supervision redondants et deux postes opérateur, sur onduleur. Entre l’usine et le réseau de bureau : deux pare-feu et une DMZ, où se trouvent la passerelle de télémaintenance et la copie des historiques. Accès distant fermé par défaut, avec double authentification et journal. Chaque automate continue seul si la supervision ou un voisin tombe.
@libre Cite cinq mesures de cybersécurité pour ta spécification.
modele: Zones et conduits séparés par pare-feu, avec liste des flux. Télémaintenance fermée par défaut, à la demande, double authentification et journal. Comptes nominatifs, aucun mot de passe d’usine. Sauvegardes avec essai de restauration en FAT. Inventaire du matériel et des versions, ports inutiles désactivés.

## cas-f | F. Choisir le TGBT | 30
@pas Trois offres
Demandé : Icw d’au moins 36 kA pendant 1 s, forme 4b, 20 % de réserve, FAT incluse, 20 semaines. Une semaine de retard coûte 1,5 k€.

| Critère | Offre 1 | Offre 2 | Offre 3 |
| Prix | 148 k€ | 171 k€ | 179 k€ |
| Icw | 25 kA | 50 kA | 36 kA |
| Délai | 18 sem. | 26 sem. | 19 sem. |
| FAT | Incluse | + 4 k€ | Incluse |
@libre+ Avant de lire les offres : cite dix rubriques du dossier de consultation du TGBT.
modele: Objet et limites de fourniture. Normes et ordre de priorité des documents. Conditions de site. Unifilaire et bilan. Tenue au court-circuit et pouvoir de coupure. Forme et indice de protection. Appareillage, réglages, réserves. Communication et comptage. Essais et documents à remettre, avec les preuves selon l’IEC 61439. Délais, pénalités, pièces de rechange et bordereau de prix imposé.
@num Coût complet de l’offre 2 | k€ | 184 | 0
hint: Prix + FAT + semaines de retard.
sol: 171 + 4 + 6 × 1,5 = 184 k€.
@qcm Quelle offre recommandes-tu en l’état ?
+ L’offre 3
- L’offre 1
- L’offre 2
- Aucune, on relance
why: L’offre 1 ne tient pas 29,1 kA. L’offre 3 est conforme et coûte 5 k€ de moins que l’offre 2 en coût complet.
@libre Rédige ta recommandation au chef de projet, avec la question à poser au fournisseur 1.
modele: Je recommande l’offre 3 : conforme sur tous les points, 19 semaines, 179 k€ en coût complet contre 184 k€ pour l’offre 2. L’offre 1 est la moins chère, mais son tableau tient 25 kA alors que nous calculons 29,1 kA : elle est écartée en l’état. Avant de signer, je lui demande son prix et son délai pour 36 kA, avec les preuves de vérification selon l’IEC 61439. Elle redevient intéressante si le surcoût reste sous 31 k€. J’attends ton accord pour envoyer la question aujourd’hui.

## cas-g | G. Tenir le budget | 25
@pas Situation du lot (k€)
| Poste | Budget | Commandé | Avenants | Reste probable |
| TGBT | 180 | 179 | 0 | 0 |
| HTA et transformateurs | 165 | 158 | 6,5 | 0 |
| Groupe | 110 | 0 | 0 | 118 |
| Câbles et pose | 165 | 152 | 4 | 11 |

Le lot câbles est facturé à 60 % de la commande. Tu constates 45 % d’avancement réel.
@num Coût final prévisible | k€ | 628.5 | 0.1
hint: Commandé + avenants + reste, pour chaque ligne.
sol: 179 + 164,5 + 118 + 167 = 628,5 k€, soit 8,5 k€ au-dessus du budget de 620 k€.
@num+ Écart au budget de 620 k€ | k€ | 8.5 | 0
hint: Coût final moins budget.
sol: 628,5 − 620 = 8,5 k€, soit 1,4 % de dépassement.
@num Avance de facturation du lot câbles | k€ | 22.8 | 1
hint: 60 % − 45 % de la commande.
sol: 15 % × 152 = 22,8 k€.
@libre Écris l’alerte au chef de projet en cinq lignes.
modele: Le lot électricité finira à 628,5 k€ pour 620 k€ de budget. La cause principale est le groupe électrogène, estimé à 118 k€ pour 110 k€ prévus, et pas encore commandé. Je propose de relancer deux fournisseurs et de revoir les options avant commande. Le lot câbles est facturé 15 points au-dessus de l’avancement : je bloque la prochaine situation. J’ai besoin de ton accord avant vendredi.

## cas-h | H. FAT et mail en anglais | 30
@pas Trois constats en FAT
- Le basculement vers le groupe prend 14 s. La spécification dit 10 s au plus.
- Deux fils inversés sur un bornier de signalisation, corrigés sur place.
- Le certificat de tenue au court-circuit manque.
@qcm Autorises-tu l’expédition ?
+ Non : deux points sont bloquants
- Oui, avec trois réserves
- Oui, le fournisseur enverra le certificat
- Non, tout est bloquant
why: Le temps de basculement et la preuve de tenue sont bloquants. Les fils inversés, corrigés et retestés, sont une réserve mineure.
@libre+ Cite huit contrôles d’une FAT de TGBT.
modele: Conformité au schéma, repérage, serrage au couple, continuité du PE, isolement et essai diélectrique, réglages des protections, verrouillages essayés pour les faire échouer, basculement chronométré, signaux vers l’automate et communication. Les essais sous tension sont faits par des personnes habilitées.
@libre Write to the supplier, in English, under 120 words, to announce your decision.
modele: Dear Mark, Thank you for hosting us today. The team was well prepared, and most tests passed. Two points must be closed before we can release the switchboard. First, the transfer to the genset took 14 s, while the specification allows 10 s: please correct the sequence and repeat the full test. Second, the short-circuit withstand certificate is missing: please send it with the as-built file. The two swapped wires were corrected on the spot. Could you confirm a retest date by Thursday? We can attend remotely to save time. Best regards,
`;
// Générateur de calculs : chaque fonction tire des données et renvoie un exercice corrigé
{
const S3 = Math.sqrt(3), pk = a => a[Math.floor(Math.random() * a.length)], n = (x, d = 1) => x.toLocaleString('fr-FR', { maximumFractionDigits: d });
window.TIRAGES = [
 ['Puissance absorbée', 'm3-1', () => { const P = pk([11, 18.5, 22, 37, 55, 75, 90, 132]), k = pk([1, 2, 3]), e = pk([.88, .9, .92, .94]), c = pk([.7, .75, .8, .85]), r = k * P * c / e; return [`${k} moteur${k > 1 ? 's' : ''} de ${n(P)} kW en service, rendement ${n(e, 2)}, charge ${n(c, 2)}. Puissance électrique absorbée ?`, 'kW', r, 2, 'Nombre × Pn × charge ÷ rendement', `${k} × ${n(P)} × ${n(c, 2)} ÷ ${n(e, 2)} = ${n(r)} kW.`]; }],
 ['Puissance apparente', 'm3-2', () => { const P = pk([240, 380, 520, 760, 910]), Q = pk([90, 140, 210, 330]), r = Math.hypot(P, Q); return [`Un tableau absorbe ${P} kW et ${Q} kvar. Puissance apparente ?`, 'kVA', r, 1.5, 'Racine de P² + Q²', `√(${P}² + ${Q}²) = ${n(r)} kVA.`]; }],
 ['Courant BT', 'm3-1', () => { const S = pk([160, 250, 400, 630, 800, 1000]), r = S / (S3 * .4); return [`Quel courant en 400 V pour ${S} kVA ?`, 'A', r, 1.5, 'S ÷ (√3 × 0,4)', `${S} ÷ 0,693 = ${n(r, 0)} A.`]; }],
 ['Réglage HTA', 'm4-4', () => { const S = pk([630, 800, 1000, 1250, 1600]), k = pk([1, 2, 3]), U = pk([15, 20]), r = 8 * k * S / (S3 * U); return [`Poste ${U} kV, ${k} transformateur${k > 1 ? 's' : ''} de ${S} kVA. Que vaut 8 × IB ?`, 'A', r, 2, 'IB additionne tous les transformateurs', `IB = ${n(k * S / (S3 * U))} A. × 8 = ${n(r, 0)} A.`]; }],
 ['Court-circuit', 'm7-3', () => { const S = pk([400, 630, 800, 1000, 1600]), u = S <= 630 ? 4 : 6, r = CALC.icc(S, u); return [`Transformateur de ${S} kVA, ucc ${u} %, réseau amont 250 MVA, 400 V, c = 1,05. Icc triphasé ?`, 'kA', r, 3, 'Réseau : 0,64 mΩ. Transformateur : ucc × 400² ÷ Sn', `Z = 0,64 + ${n(u / 100 * 160000 / S, 2)} mΩ. Icc = ${n(r)} kA.`]; }],
 ['Choix de section', 'm7-1', () => { const Ir = pk([63, 80, 100, 125, 160, 200, 250]), T = pk([30, 35, 40, 45]), G = pk([1, 2, 3, 4, 6, 9]), k = CALC.kt[T] * CALC.kg[G], s = CALC.secs.find(x => CALC.iz[x] * k >= Ir), i = CALC.secs.indexOf(s), l = CALC.secs.slice(Math.max(0, i - 2), i + 3); return [`Ir = ${Ir} A, facteur de température ${n(CALC.kt[T], 2)}, facteur de groupement ${n(CALC.kg[G], 2)}. Tableau : ${l.map(x => `${n(x)} mm² = ${CALC.iz[x]} A`).join(' ; ')}. Quelle section ?`, 'mm²', s, 0, 'Divise Ir par les deux facteurs, puis lis le tableau', `Iz minimal = ${Ir} ÷ ${n(k, 3)} = ${n(Ir / k)} A, donc ${n(s)} mm² (${CALC.iz[s]} A).`]; }],
 ['Chute de tension', 'm7-2', () => { const I = pk([40, 63, 90, 130, 180]), L = pk([60, 90, 140, 200, 260]), s = I <= 63 ? 25 : I <= 90 ? 50 : 95, r = CALC.du(I, L, s, .85) / 4; return [`${I} A, ${L} m, cuivre ${s} mm², cos φ 0,85, triphasé 400 V. Chute de tension ?`, '%', r, 6, '√3 × I × L × (0,023/S × 0,85 + 0,00008 × 0,527) ÷ 400', `ΔU = ${n(r * 4)} V, soit ${n(r, 2)} %.`]; }],
 ['Longueur protégée', 'm7-4', () => { const s = pk([35, 50, 70, 95, 120]), pe = CALC.pe(s), Im = pk([800, 1000, 1250, 1600, 2000]), r = CALC.lmax(s, pe, Im); return [`TN, phase ${s} mm², PE ${pe} mm², seuil magnétique ${n(Im)} A tolérance comprise. Longueur maximale ?`, 'm', r, 3, '0,8 × 230 × S ÷ (0,023 × (1 + S/PE) × Im)', `Lmax = ${n(r, 0)} m.`]; }],
 ['Boucle 4-20 mA', 'm9-1', () => { const M = pk([5, 10, 250, 400, 1200]), u = M <= 10 ? 'm' : 'm³/h', x = pk([.15, .3, .45, .6, .85]), I = 4 + 16 * x; return [`Capteur 0 à ${n(M)} ${u}. L’automate reçoit ${n(I, 2)} mA. Quelle mesure ?`, u, M * x, 1, '(I − 4) ÷ 16 × étendue', `(${n(I, 2)} − 4) ÷ 16 × ${n(M)} = ${n(M * x, 2)} ${u}.`]; }],
 ['Cartes d’automate', 'm9-3', () => { const d = pk([41, 58, 77, 96, 113]), r = pk([15, 20, 25]), v = Math.ceil(d * (1 + r / 100) - 1e-9); return [`${d} entrées TOR, réserve ${r} %, cartes de 16. Combien de cartes ?`, 'cartes', Math.ceil(v / 16), 0, 'Réserve d’abord, arrondi au-dessus à chaque fois', `${v} voies, donc ${Math.ceil(v / 16)} cartes.`]; }],
 ['Résonance', 'm8-3', () => { const S = pk([12000, 16000, 20000, 29000]), Q = pk([150, 250, 400, 600]), r = Math.sqrt(S / Q); return [`Scc = ${n(S)} kVA, condensateurs de ${Q} kvar. Rang de résonance ?`, '—', r, 3, 'Racine de Scc ÷ Qc', `√(${n(S)} ÷ ${Q}) = ${n(r)}. ${[5, 7, 11, 13].some(h => Math.abs(h - r) < .5) ? 'Dangereux : harmonique présente.' : 'Pas d’harmonique forte à ce rang.'}`]; }],
 ['Budget', 'm13-1', () => { const B = pk([300, 420, 560, 700]), E = Math.round(B * pk([.6, .7, .8])), R = Math.round(B * pk([.18, .25, .33, .42])), r = E + R - B; return [`Budget ${B} k€, engagé ${E} k€, reste à engager ${R} k€. Écart au budget ? (négatif si économie)`, 'k€', r, 0, 'Engagé + reste − budget', `${E} + ${R} − ${B} = ${r} k€.`]; }],
 ['Prix de vente', 'm13-4', () => { const C = pk([240, 380, 540, 820]), m = pk([8, 10, 12, 15]), r = C / (1 - m / 100); return [`Coût ${C} k€, marge voulue ${m} % du prix de vente. Prix ?`, 'k€', r, .6, 'Coût ÷ (1 − marge)', `${C} ÷ ${n(1 - m / 100, 2)} = ${n(r)} k€.`]; }],
 ['Note du prix', 'm21-1', () => { const B = pk([1200, 1650, 1950, 2400]), e = pk([3, 5, 8, 12]), P = Math.round(B * (1 + e / 100)), k = pk([30, 40, 50]), r = k * B / P; return [`Le prix vaut ${k} points. Le moins-disant est à ${n(B)} k€, toi à ${n(P)} k€. Ta note ?`, 'points', r, .8, 'Points × prix le plus bas ÷ ton prix', `${k} × ${n(B)} ÷ ${n(P)} = ${n(r)} points.`]; }],
 ['Provision', 'm20-1', () => { const a = pk([20, 30, 40, 50]), A = pk([20, 35, 60, 80]), b = pk([10, 15, 25]), B = pk([40, 90, 120]), r = a * A / 100 + b * B / 100; return [`Deux risques : ${a} % de chances de perdre ${A} k€, et ${b} % de perdre ${B} k€. Provision totale ?`, 'k€', r, .5, 'Probabilité × coût, puis on additionne', `${n(a * A / 100)} + ${n(b * B / 100, 2)} = ${n(r, 2)} k€.`]; }],
 ['Ventilation', 'm18-2', () => { const P = pk([4.5, 8, 12, 18, 24]), d = pk([6, 8, 10, 12]), r = P * 1000 / .34 / d; return [`Un local reçoit ${n(P)} kW de chaleur. L’air peut se réchauffer de ${d} °C. Débit nécessaire ?`, 'm³/h', r, 1.5, 'Watts ÷ (0,34 × écart)', `${n(P * 1000)} ÷ (0,34 × ${d}) = ${n(r, 0)} m³/h.`]; }],
 ['Remise', 'm19-3', () => { const P = pk([800, 1000, 1500, 2200]), m = pk([6, 8, 10]), k = pk([2, 3, 4, 5]), r = P * (m - k) / 100; return [`Prix ${n(P)} k€, marge ${m} % du prix. On accorde ${k} % de remise. Combien reste-t-il de marge ?`, 'k€', r, .5, 'La remise se prend entièrement sur la marge', `${n(P * m / 100)} − ${n(P * k / 100)} = ${n(r)} k€.`]; }]
];
}
