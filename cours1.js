// Cours, partie 1 : modules 1 à 5. Format décrit en tête de moteur.js
(window.COURS = window.COURS || []).push(String.raw`
# m1 | Le métier | Ce qu’on attend de toi, du premier jour à la réception du chantier | 150
## m1-1 | Que fait un ingénieur EIC ? | 6
@sit Lundi matin, 9 h
Le chef de projet t’appelle : le client veut une quatrième pompe de relevage. Le mécanicien a déjà choisi la pompe. Le génie civil coule la dalle vendredi.

Personne d’autre que toi ne va voir que cette pompe ajoute 45 kW au bilan, un départ au TGBT, un câble dans la galerie, six signaux à l’automate et un chapitre à l’analyse fonctionnelle.
@idee Tu es le traducteur entre le procédé et les fournisseurs
**EIC** veut dire électricité, instrumentation et contrôle-commande. Le procédé dit ce que l’usine doit faire. Toi, tu le traduis en puissance, en câbles, en signaux et en règles de marche.

Tu ne fabriques presque rien toi-même. Tu **conçois**, tu **écris ce que tu veux**, tu **choisis** qui le fait et tu **vérifies** que c’est bien fait.
@fig metier | Tes cinq gestes, dans l’ordre
Chaque geste produit un document. C’est ce document qui engage ton entreprise, pas ta parole en réunion.
@pas Avec qui tu parles chaque semaine
- **Procédé** : il te donne la liste des équipements et le P&ID.
- **Mécanique** : elle te donne les puissances des moteurs.
- **Génie civil** : tu lui donnes tes réservations, tes locaux et tes charges au sol.
- **Achats** : ils négocient, tu juges la technique.
- **Fournisseurs** : tu lis et vises leurs documents.
- **Chantier et mise en service** : ils te posent des questions quand la réalité ne colle pas au plan.
@dire La phrase qui montre que tu as compris le poste
« Mon rôle est de sécuriser la partie électricité et automatisme du projet : je produis les études, je consulte, je choisis avec les achats, puis je vérifie jusqu’aux essais. Je tiens la technique, le délai et le budget de mon lot. »
@qcm Le mécanicien change un moteur de 30 à 45 kW. Quel est ton premier réflexe ?
+ Lister tout ce que ça touche : bilan, départ, câble, variateur, E/S, budget
- Changer la section du câble et passer à autre chose
- Attendre la prochaine revue de projet
- Demander au fournisseur du TGBT de se débrouiller
why: Une modification se traite par ses conséquences. Un changement non propagé devient une erreur de chantier, là où elle coûte le plus cher.

## m1-2 | La vie d’un projet, de l’offre à la réception | 7
@sit Deux métiers dans la même maison
Dans ces équipes, on croise deux profils : l’ingénieur **offre**, qui conçoit et chiffre en quelques semaines pour gagner le marché, et l’ingénieur **exécution**, qui construit vraiment ce qui a été vendu.

Le poste visé est en **exécution**, avec un renfort possible en phase offre selon la charge.
@fig phases | Les phases, et ce que tu y fais
Plus on avance, plus une erreur coûte cher à corriger. Un départ oublié coûte une ligne de tableau en étude, et plusieurs semaines sur le chantier.
@pas Les phases en une ligne chacune
1. **Appel d’offres** : solution, quantités, prix, délai.
2. **Études de base** : on fige les grands choix (tension, puissance, architecture).
3. **Études d’exécution** : notes de calcul, plans, spécifications, listes.
4. **Achats** : consultation, comparaison, commande, suivi.
5. **Fabrication et FAT** : les essais en usine, avant expédition.
6. **Montage** : pose, câblage, contrôles.
7. **Mise en service et SAT** : essais à vide, en eau claire, puis en conditions réelles.
8. **Réception** : transfert au client, levée des réserves, garantie.
@idee Le mot à retenir : données d’entrée
Tu commences toujours avec des informations incomplètes. Le bon ingénieur n’attend pas. Il écrit une **hypothèse**, il la rend visible, il note **qui** doit la confirmer et **quand**.
@piege L’erreur classique
Commander le TGBT trop tôt, avec un bilan provisoire, puis découvrir dix moteurs de plus. On se protège avec une réserve chiffrée et une date de gel du bilan.
@qcm À quel moment une erreur de puissance coûte-t-elle le moins cher ?
+ Pendant les études, avant la commande du TGBT
- Pendant la FAT
- Pendant le montage
- Après la mise en service
why: Avant commande, on corrige un tableau. Après, on modifie une armoire, on retarde une livraison et on paie un avenant.

## m1-3 | Tes documents, leurs versions et leurs visas | 7
@sit Deux plans, deux vérités
Sur le chantier, l’électricien a tiré le câble du plan indice B. L’indice C est sorti il y a trois semaines. Personne ne le lui a dit.

La gestion documentaire paraît ennuyeuse. C’est pourtant elle qui évite ce genre de reprise.
@idee Un document vit
Il naît, il est relu, il est approuvé, il est construit, puis il est corrigé pour montrer ce qui existe vraiment. Chaque étape a un **indice** (A, B, C…) et un **statut**.
@pas Les statuts à connaître
| Statut | Ce qu’il autorise |
| Préliminaire | Discuter, rien construire |
| Pour approbation | Le client ou le maître d’œuvre donne son avis |
| Bon pour exécution (BPE) | Construire |
| Tel que construit (TQC, as-built) | Exploiter et maintenir |
@pas Les visas que tu donnes sur les plans d’un fournisseur
- **VSO** : visé sans observation. Il peut fabriquer.
- **VAO** : visé avec observations. Il corrige et avance.
- **Refusé** : il corrige et te renvoie avant de continuer.

Les sigles changent d’une société à l’autre. Le principe reste le même.
@idee Pourquoi l’ordre des documents compte
La liste des équipements nourrit le bilan. Le bilan nourrit l’unifilaire. L’unifilaire nourrit les notes de calcul, puis la liste des câbles, puis les cheminements. Si tu changes l’amont, tu rouvres tout l’aval.
@dire Une question que tu peux poser au recruteur
« Quel est votre circuit de validation des documents, et qui arbitre quand le procédé change après le bon pour exécution ? »
@qcm Un fournisseur t’envoie un schéma avec une erreur de repérage sans effet sur la sécurité. Quel visa donnes-tu ?
+ Visé avec observations : il corrige et continue
- Visé sans observation : ce n’est pas grave
- Refusé : on bloque la fabrication
- Aucun visa, tu l’appelles
why: Bloquer pour un détail fait perdre du temps. Laisser passer sans l’écrire fait perdre la trace. Le visa avec observations règle les deux.

# m2 | Le procédé | Comprendre l’eau et les déchets pour savoir quoi alimenter et quoi secourir | 430
## m2-1 | Une station d’épuration, étape par étape | 8
@sit Tu visites la station des Trois-Rives
C’est notre station fil rouge : 60 000 équivalents-habitants. Elle est fictive, mais tous les calculs de l’appli s’appuient sur elle.

Suis l’eau. À chaque étape, demande-toi : quel moteur ? quelle mesure ? que se passe-t-il s’il s’arrête ?
@fig file | Le chemin de l’eau et celui des boues
L’eau va de gauche à droite. Les boues repartent en arrière ou vont à la déshydratation.
@pas Étape par étape
| Étape | Rôle | Moteurs typiques | Si ça s’arrête |
| Relevage | Remonter l’eau brute | Pompes sur variateur | Débordement rapide |
| Prétraitement | Retirer déchets, sable, graisses | Dégrilleur, vis, ponts | Bouchage en aval |
| Bassin biologique | Des bactéries mangent la pollution | Surpresseurs, agitateurs | Bactéries en danger après quelques heures |
| Clarificateur | Laisser tomber les boues | Pont racleur | Boues qui remontent |
| Traitement UV | Désinfecter | Lampes | Rejet non désinfecté |
| Déshydratation | Retirer l’eau des boues | Centrifugeuse, polymère | On stocke, ça peut attendre |
@idee L’aération, le gros consommateur
Les bactéries respirent. Il faut leur souffler de l’air. C’est souvent **plus de la moitié** de la facture électrique d’une station à boues activées.

Voilà pourquoi on met des variateurs sur les surpresseurs et une mesure d’oxygène dans le bassin : on souffle juste ce qu’il faut.
@qcm Coupure du réseau. Le groupe électrogène ne peut pas tout reprendre. Que gardes-tu en premier ?
+ Le relevage et le contrôle-commande
- Les centrifugeuses de déshydratation
- La climatisation des bureaux
- Tous les surpresseurs à pleine vitesse
why: Sans relevage, l’eau déborde. Sans contrôle-commande, on ne pilote plus rien. Les boues, elles, peuvent attendre.

## m2-2 | Eau potable et dessalement | 7
@sit Même métier, autres machines
Le poste couvre aussi l’eau potable et le dessalement. Les moteurs changent de taille et la priorité change de nature : ici, on protège la **santé du consommateur**.
@idee L’eau potable
On retire les particules (coagulation, floculation, décantation, filtration), puis on désinfecte (ozone, UV, chlore), puis on pompe vers les réservoirs.

- La production d’**ozone** demande une alimentation électrique spéciale à haute tension et une détection de fuite dans le local.
- Le **chlore** gazeux impose détection, ventilation et procédures.
- La **traçabilité** des mesures compte autant que la mesure : turbidité, chlore, pH.
@idee Le dessalement par osmose inverse
On pousse l’eau de mer à travers une membrane, à une pression de l’ordre de 55 à 70 bar. Les **pompes haute pression** sont énormes : souvent plusieurs centaines de kilowatts, parfois plus d’un mégawatt.

Conséquence pour toi : ces moteurs sont souvent alimentés en **moyenne tension**, pas en 400 V. Un échangeur récupère la pression du rejet et réduit beaucoup la consommation.
@pas Ce qui change pour l’électricien
- Des moteurs et des variateurs moyenne tension.
- Une atmosphère saline : corrosion, choix des inox et des indices de protection.
- Une consommation de l’ordre de 3 kWh par mètre cube produit. Le rendement devient un critère d’achat.
- Des démarrages à étudier : un gros moteur fait chuter la tension.
@num Une usine produit 100 000 m³ par jour à 3 kWh/m³. Quelle est la puissance moyenne absorbée ? | MW | 12.5 | 3
hint: Énergie par jour en kWh, puis divise par 24 heures.
sol: 100 000 × 3 = 300 000 kWh par jour. Divisé par 24 h : 12 500 kW, soit 12,5 MW. À cette échelle, on est loin d’un simple poste 1 250 kVA.

## m2-3 | Les sites de déchets | 6
@sit L’offre parle aussi de déchets
Centres de tri, unités de valorisation énergétique : l’annonce les cite. Prépare deux ou trois idées claires, cela suffit pour montrer ta curiosité.
@idee Le centre de tri
C’est une usine de **convoyeurs** : cribles, tris optiques, aimants, presses à balles. Côté EIC : beaucoup de petits moteurs, un gros travail sur les **arrêts d’urgence** et les asservissements amont-aval, de la poussière et un risque d’incendie élevé.
@idee L’unité de valorisation énergétique
On brûle les déchets, on produit de la vapeur, on fait tourner une turbine et on vend de l’électricité et de la chaleur. Côté EIC : un **alternateur** couplé au réseau, un système de conduite plus proche d’une centrale (DCS), des sécurités de chaudière avec un niveau SIL, une surveillance continue des fumées.
@pas Les différences à citer en entretien
| | Station d’eau | Centre de tri | Valorisation énergétique |
| Moteurs | Pompes, surpresseurs | Convoyeurs | Ventilateurs, pompes, turbine |
| Risque dominant | Débordement, gaz | Mécanique, incendie | Vapeur, pression, combustion |
| Conduite | Automates + SCADA | Automates + sécurité machine | DCS + sécurité SIL |
@qcm Sur un convoyeur aval arrêté par un bourrage, que doit faire l’automatisme ?
+ Arrêter les convoyeurs amont, dans l’ordre
- Continuer l’amont pour ne pas perdre de production
- Couper toute l’usine
- Accélérer l’aval
why: C’est l’asservissement amont-aval. Si l’amont continue, la matière s’accumule, déborde et peut prendre feu.

## m2-4 | Lire un P&ID sans se perdre | 8
@sit On te pose un P&ID sous les yeux
C’est un test courant en entretien. On ne te demande pas de tout connaître. On regarde si tu sais **suivre un fluide** et **trouver les signaux**.
@idee P&ID : le plan de métro de l’usine
Il ne montre pas les distances. Il montre **ce qui est relié à quoi** : tuyaux, vannes, pompes, et chaque instrument dans un petit cercle.
@pas Le code des lettres (ISA-5.1)
La **première lettre** dit ce qu’on mesure. Les **suivantes** disent ce qu’on en fait.

| 1re lettre | Mesure | Lettre suivante | Fonction |
| L | Niveau | T | Transmet |
| F | Débit | I | Indique |
| P | Pression | C | Régule |
| T | Température | S | Contact, seuil |
| A | Analyse (pH, O₂…) | A | Alarme |
| S | Vitesse | V | Vanne |

**H** et **L** ajoutent haut et bas. **HH** et **LL**, très haut et très bas.
@ex On décode ensemble
**LIC-101** : niveau (L), indiqué (I), régulé (C), boucle 101.

**PSHH-204** : pression (P), contact (S), très haut (HH). C’est une sécurité, probablement câblée.

**FIT-310** : débit (F), indiqué sur place (I), transmis (T).
@pas Ma méthode en quatre passages
1. Je suis le fluide principal, de l’entrée à la sortie.
2. Je note chaque moteur : ce sera un départ électrique.
3. Je note chaque instrument : ce sera un ou plusieurs signaux.
4. Je cherche les sécurités (HH, LL, soupapes, arrêts) : ce seront des asservissements.
@sim tags | Entraîne-toi à décoder
@qcm Que signifie LSLL-101 ?
+ Contact de niveau très bas
- Transmetteur de niveau local
- Vanne de niveau
- Alarme de débit très bas
why: L = niveau, S = contact, LL = très bas. Sur une pompe, c’est la protection contre la marche à sec.

# m3 | Le bilan de puissance | Le calcul qui commande tous les autres | 505
## m3-1 | P, Q et S sans les mélanger | 7
@sit Pourquoi un moteur de 45 kW ne demande pas 45 kVA
Ton transformateur est vendu en kVA. Ton moteur est vendu en kW. Si tu additionnes les uns avec les autres, ton bilan est faux dès la première ligne.
@idee Le cheval et la péniche
Un cheval tire une péniche depuis le chemin de halage. La corde est en biais. Une partie de l’effort fait avancer le bateau, l’autre le tire vers la berge.

- **P**, en kW : ce qui fait avancer. Le travail utile.
- **Q**, en kvar : ce qui tire sur le côté. Il ne travaille pas, mais il magnétise les moteurs.
- **S**, en kVA : la tension totale dans la corde. C’est elle qui dimensionne câbles et transformateurs.
@fig triangle | Le triangle des puissances
Quand l’angle φ diminue, S se rapproche de P : le même travail avec moins de courant.
@pas Les formules utiles
= S = √(P² + Q²)
= cos φ = P ÷ S
= Q = P × tan φ
= I = S ÷ (√3 × U)
En 400 V triphasé, un repère rapide : **1 kVA ≈ 1,44 A**.
@piege Pn n’est pas la puissance consommée
La plaque d’un moteur donne la puissance **mécanique** à l’arbre. Pour avoir la puissance électrique, il faut diviser par le rendement.

Et le moteur ne tourne presque jamais à pleine charge : on multiplie par un facteur de charge.
@num Un moteur de 45 kW, rendement 0,91, chargé à 85 %. Quelle puissance électrique absorbe-t-il ? | kW | 42.03 | 2
hint: P absorbée = Pn × charge ÷ rendement.
sol: 45 × 0,85 ÷ 0,91 = 42,0 kW.

## m3-2 | Construire le bilan ligne par ligne | 9
@sit La liste des moteurs est sur ton bureau
Douze lignes, des pompes en secours, des variateurs, un chauffage. Le chef de projet veut savoir ce soir quel transformateur réserver.
@idee Installé n’est pas appelé
Il y a trois pompes de relevage, mais deux tournent. La troisième attend une panne. Tu comptes ses kilowatts en puissance **installée**, pas en puissance **appelée**.
@pas La méthode, toujours la même
1. Pour chaque ligne : nombre **en service** × Pn × charge ÷ rendement = P.
2. Pour chaque ligne : Q = P × tan φ.
3. On additionne tous les P. On additionne tous les Q.
4. S = √(P² + Q²).
5. On applique le **coefficient de simultanéité** : tout ne tourne pas à fond en même temps.
6. On ajoute la **réserve** demandée par le client.
@ex Les surpresseurs des Trois-Rives
Quatre machines installées, trois en service, 160 kW, charge 0,85, rendement 0,93, cos φ 0,95.

= P = 3 × 160 × 0,85 ÷ 0,93 = 438,7 kW
= tan φ = 0,329
= Q = 438,7 × 0,329 = 144,2 kvar
@piege Trois erreurs qui se voient tout de suite
- Additionner les S au lieu des P et des Q.
- Compter les machines de secours.
- Appliquer la réserve deux fois : une fois par ligne et une fois au total.
@sim bilan | Construis le bilan de la station
@num La station absorbe 994 kW et 369 kvar. Avec une simultanéité de 0,90 et 20 % de réserve, quelle puissance retiens-tu ? | kVA | 1145 | 1.5
hint: D’abord S, puis × 0,90, puis × 1,20.
sol: S = √(994² + 369²) = 1 060 kVA. × 0,90 = 954. × 1,20 = 1 145 kVA.

## m3-3 | Choisir transformateurs et groupe | 8
@sit « Deux fois 1 000 kVA, ça passe ? »
Ton collègue propose deux transformateurs de 1 000 kVA. Total : 2 000 kVA pour 1 145 kVA de besoin. Sur le papier, c’est large.

Mais le cahier des charges ajoute une phrase : « la perte d’un transformateur ne doit arrêter aucun traitement ».
@idee La règle N-1
On enlève l’équipement le plus gros et on regarde si le reste suffit. Un seul transformateur doit donc porter **toute** la station.
@ex Le calcul qui décide
| | 2 × 1 000 kVA | 2 × 1 250 kVA |
| Aujourd’hui, un seul transfo (955 kVA) | 95 % | 76 % |
| Avec la réserve (1 146 kVA) | **115 %, refusé** | 92 %, accepté |

On retient **2 × 1 250 kVA**.
@pas Dimensionner le groupe électrogène
1. Liste les équipements **vitaux** avec le procédé, jamais seul.
2. Additionne leurs P et leurs Q, puis calcule S.
3. Ajoute la réserve.
4. Regarde le plus gros **démarrage** : la tension ne doit pas s’effondrer.
5. Regarde la part de **variateurs** : ils déforment la tension d’un petit réseau.
6. Prévois un redémarrage **échelonné**.
@ex Aux Trois-Rives
Vitaux : 306 kW et 115 kvar, soit 326 kVA. Avec 20 % : 392 kVA. Un groupe de 400 kVA n’aurait que 2 % de marge. On prend **500 kVA**, chargé à 65 %.
@piege Un groupe trop gros est aussi un problème
Un moteur diesel qui tourne longtemps à très faible charge s’encrasse. En dessous de 30 % environ, le constructeur te demandera d’agir. La bonne taille n’est pas la plus grande.
@dire En entretien
« Je ne choisis pas un transformateur sur la puissance totale, mais sur le cas dégradé : un transformateur en panne et la réserve comprise. »
@qcm Besoin : 1 300 kVA réserve comprise, règle N-1. Que choisis-tu ?
+ 2 × 1 600 kVA
- 2 × 800 kVA
- 2 × 1 000 kVA
- 1 × 1 600 kVA
why: Un seul transformateur doit porter 1 300 kVA. 2 × 800 fait bien 1 600 au total, mais plus rien ne marche si l’un tombe. Un seul de 1 600 ne respecte pas N-1.

# m4 | La haute tension HTA | Du réseau public au transformateur, sans mystère | 60
## m4-1 | Pourquoi du 20 000 volts ? | 6
@sit Une question simple qui piège
« Pourquoi ne pas livrer la station directement en 400 V ? » Si tu réponds seulement « parce que c’est la règle », tu rates l’occasion de montrer que tu as compris.
@idee Moins de courant, moins de pertes
À puissance égale, si la tension est 50 fois plus haute, le courant est 50 fois plus petit. Or les pertes dans un câble dépendent du **carré** du courant : 2 500 fois moins de pertes.
@ex Notre station : 1 250 kVA
= En 400 V : I = 1 250 ÷ (√3 × 0,4) = 1 804 A
= En 20 kV : I = 1 250 ÷ (√3 × 20) = 36 A

1 804 A demandent des barres de cuivre. 36 A passent dans un câble que tu tiens à la main.
@pas Le vocabulaire des tensions
| Domaine | En alternatif | Exemple |
| TBT | jusqu’à 50 V | Commande 24 V |
| BT | de 50 V à 1 000 V | 400 V |
| HTA | de 1 kV à 50 kV | 20 kV, 5,5 kV |
| HTB | au-dessus de 50 kV | 63 kV, 225 kV |

Les Anglais disent **LV** pour la BT et **MV** pour la HTA.
@num Un transformateur de 1 000 kVA en 20 kV. Quel est son courant primaire ? | A | 28.87 | 2
hint: I = S ÷ (√3 × U), avec S en kVA et U en kV.
sol: 1 000 ÷ (1,732 × 20) = 28,9 A.

## m4-2 | Le poste de livraison, cellule par cellule | 9
@sit Tu ouvres la porte du poste
Une rangée d’armoires métalliques identiques, avec des volants et des schémas gravés. Chaque armoire s’appelle une **cellule** et fait un seul travail.
@fig poste | Lire le poste de gauche à droite
D’abord les arrivées du distributeur, puis la protection générale, le comptage, et enfin les départs vers les transformateurs.
@pas Le rôle de chaque cellule
- **Arrivée interrupteur** : relie ou sépare le réseau public.
- **Disjoncteur général** : coupe un court-circuit, commandé par un relais.
- **Transformateurs de tension (TT) et de courant (TC)** : donnent aux relais et au compteur une image réduite et sûre.
- **Comptage** : mesure ce que le client paie.
- **Départ transformateur** : interrupteur-fusibles ou disjoncteur.
- **Sectionneur de terre** : relie à la terre le tronçon isolé, pour travailler sans danger.
@pas Comment le poste se raccorde au réseau
| Raccordement | Image | Continuité |
| Simple dérivation (antenne) | Une impasse | Faible |
| Coupure d’artère | Une rue avec deux entrées | Bonne, la plus courante en souterrain |
| Double dérivation | Deux rues, une seule utilisée | Très bonne |
@idee Fusibles ou disjoncteur en tête ?
Le guide du distributeur donne la règle : si le courant de base IB dépasse **45 A**, ou si le poste a **plusieurs transformateurs**, c’est un **disjoncteur**. Sinon, les deux sont possibles.
@piege Les textes qui se partagent le poste
- **NF C 13-100** : le poste de livraison, jusqu’à la protection générale. Le distributeur l’approuve.
- **NF C 13-200** : tout le reste de la HTA privée.
- **NF C 15-100** : à partir des bornes BT.
@qcm Le poste alimente deux transformateurs de 1 250 kVA en 20 kV. Quelle protection générale ?
+ Un disjoncteur avec relais
- Des fusibles HTA
- Un simple interrupteur
- Rien, le distributeur protège
why: Deux raisons : il y a plusieurs transformateurs, et IB = 2 500 ÷ (√3 × 20) = 72 A dépasse 45 A.

## m4-3 | Le transformateur, ce qu’il faut spécifier | 7
@sit Le fournisseur te demande : « lequel ? »
Répondre « un 1 250 kVA » ne suffit pas. Il te faut une dizaine de choix, et une raison pour chacun.
@pas Ta fiche de choix
| Donnée | Exemple | Pourquoi |
| Puissance | 1 250 kVA | Bilan et N-1 |
| Tensions | 20 kV / 410 V à vide | Compense la chute en charge |
| Couplage | Dyn11 | Donne un neutre, bloque les harmoniques 3 |
| Tension de court-circuit | 6 % | Fixe le courant de court-circuit |
| Technologie | Immergé ou sec | Feu, pollution, lieu |
| Pertes | Conformes à l’écoconception | Facture sur 30 ans |
| Réglage | Prises ± 2,5 % et ± 5 % | S’adapter au réseau réel |
@idee Ucc : la « raideur » du transformateur
Mets le secondaire en court-circuit et monte doucement la tension au primaire. Quand le courant nominal passe, tu lis la tension : 6 % de 20 kV. C’est l’**ucc**.

Plus ucc est faible, plus le courant de court-circuit est fort. Plus il est élevé, plus la tension chute en charge.
@pas Ses protections
- **Interne** : pour un immergé, un relais qui surveille gaz, pression et température (DGPT2). Pour un sec, des sondes de température.
- **Court-circuit** : fusibles ou disjoncteur HTA.
- **Surcharge** : déclencheur du disjoncteur BT général.
- **Échauffement** : ventilation du local. Les pertes chauffent la pièce jour et nuit.
@piege Le bac de rétention
Un transformateur immergé contient des centaines de litres de liquide. Il lui faut une rétention et des dispositions contre l’incendie. À signaler **tôt** au génie civil : après la dalle, c’est trop tard.
@num ucc = 6 %, puissance 1 250 kVA, 400 V. En négligeant le réseau amont et le facteur de tension, quel est le courant de court-circuit ? | kA | 30.1 | 3
hint: Icc ≈ In ÷ ucc. In = 1 250 ÷ (√3 × 0,4).
sol: In = 1 804 A. Icc ≈ 1 804 ÷ 0,06 = 30 070 A, soit 30,1 kA. Le réseau amont le réduit un peu, le facteur de tension l’augmente : on retrouve 29,1 kA au calcul complet.

## m4-4 | Régler la protection HTA et tenir la sélectivité | 10
@sit Un défaut chez toi éteint le quartier
Si ta protection générale est trop lente, c’est celle du distributeur qui coupe. Toute la ligne tombe : l’hôpital, l’école, le voisin. Voilà pourquoi le distributeur contrôle tes réglages.
@idee La sélectivité, c’est la hiérarchie
Quand une ampoule grille, on ne coupe pas la ville. Le défaut doit être éliminé par le **disjoncteur juste au-dessus**, et lui seul.

Trois moyens de l’obtenir : par le **courant** (l’amont est réglé plus haut), par le **temps** (l’amont attend un peu), par la **logique** (l’aval prévient l’amont : « je m’en occupe »).
@pas Les codes ANSI à reconnaître
| Code | Protection |
| 50 / 51 | Maximum de courant de phase, instantané / temporisé |
| 50N / 51N | Maximum de courant de terre |
| 67N | Terre directionnelle |
| 27 / 59 | Minimum / maximum de tension |
| 49 | Image thermique |
| 87T | Différentielle transformateur |
| 63 | Pression, gaz (Buchholz, DGPT2) |
@ex Le réglage du poste des Trois-Rives
= IB = 2 × 1 250 ÷ (√3 × 20) = 72,2 A
La protection de phase se règle à la **plus petite** de ces deux valeurs :
= 8 × IB = 577 A
= 0,8 × courant de court-circuit biphasé minimal ≈ 5 000 A
On retient **577 A au plus**, avec un défaut éliminé en **0,2 s au plus**. Le distributeur valide.
@idee L’appel de courant du transformateur
À la mise sous tension, un transformateur appelle un courant très fort pendant une fraction de seconde : de l’ordre de 8 à 12 fois son courant nominal. La protection ne doit pas le confondre avec un défaut.

Avec deux transformateurs, on les enclenche **l’un après l’autre**.
@sim hta | Règle la protection toi-même
@num Deux transformateurs de 1 000 kVA en 20 kV. Quel est le réglage maximal 8 × IB ? | A | 461.9 | 2
hint: IB additionne les deux transformateurs.
sol: IB = 2 000 ÷ (√3 × 20) = 57,7 A. × 8 = 462 A.

# m5 | La distribution BT | L’unifilaire, le TGBT et les sources de secours | 565
## m5-1 | Lire et dessiner un unifilaire | 8
@sit « Expliquez-moi ce schéma »
On te tend un unifilaire et on se tait. Beaucoup de candidats commencent par un détail au milieu de la page. Toi, tu suis l’énergie.
@idee Un seul trait pour trois phases
L’unifilaire montre **qui alimente qui** et **qui protège quoi**. Il ne montre ni les bornes ni les fils. C’est le plan de ta distribution, comme un arbre : le tronc, les branches, les feuilles.
@pas Ma lecture en cinq passages
1. **Les sources** : réseau, transformateurs, groupe, onduleurs.
2. **Les jeux de barres** : combien, et comment ils se couplent.
3. **Les protections** : calibre, pouvoir de coupure, réglage.
4. **Les départs vitaux** : sur quelle barre, avec quel secours.
5. **Le cas de panne** : si cette source tombe, que reste-t-il ?
@pas Ce que tu écris sur chaque départ
- Repère et nom du récepteur.
- Puissance et courant d’emploi.
- Calibre et réglages du disjoncteur, pouvoir de coupure.
- Câble : type, section, longueur.
- Chute de tension et courant de court-circuit au bout.
@sim unifilaire | Manœuvre le poste des Trois-Rives
@dire En entretien, devant un schéma
« Je pars des sources, je repère les jeux de barres et le couplage, puis je regarde ce qui se passe si une source tombe. Ensuite seulement, je vérifie les protections départ par départ. »
@qcm Sur l’unifilaire, le couplage entre deux jeux de barres est marqué « NO ». Que signifie-t-il ?
+ Normalement ouvert : il se ferme en secours
- Non opérationnel
- Neutre ouvert
- Numéro d’ordre
why: NO = normalement ouvert. En marche normale, chaque transformateur alimente sa barre. On ferme le couplage si l’un des deux tombe.

## m5-2 | L’architecture : couplé ou séparé ? | 7
@sit Le choix qui change le prix du tableau
Deux transformateurs. Tu peux les faire travailler **ensemble** sur la même barre, ou **chacun de son côté**. Sur le papier, la différence tient en un interrupteur. Sur la facture, elle vaut des dizaines de milliers d’euros.
@idee Deux robinets dans le même seau
Si les deux transformateurs alimentent la même barre, leurs courants de court-circuit **s’additionnent**. Le tableau doit résister au total.

= Un transformateur : 29,1 kA
= Deux en parallèle : 54,1 kA
@pas Séparé, avec couplage ouvert
- Le court-circuit reste celui d’un seul transformateur.
- Un défaut sur une barre laisse l’autre en marche.
- En panne d’un transformateur, on ferme le couplage.
- Il faut des **verrouillages** : jamais les deux arrivées **et** le couplage fermés ensemble.
@pas Répartir les départs
Mets les machines jumelles sur des barres **différentes**. Si les deux centrifugeuses sont sur la barre A et que la barre A tombe, ta redondance n’a servi à rien.

Équilibre aussi la charge : environ la moitié chacun.
@qcm Où places-tu les surpresseurs 1 et 2, qui se secourent l’un l’autre ?
+ Sur deux jeux de barres différents
- Sur le même, pour simplifier le câblage
- Sur le jeu de barres le moins chargé, ensemble
- Peu importe
why: Une redondance n’existe que si les deux machines n’ont pas de point commun : ni barre, ni câble, ni carte automate.

## m5-3 | Choisir le TGBT : Icw, formes, IP | 8
@sit Trois offres, trois prix
Le TGBT est l’un des plus gros achats de ton lot. Pour comparer, il faut parler la langue des tableaux.
@pas Les cinq mots qui comptent
| Mot | Ce que ça veut dire | Aux Trois-Rives |
| **In** | Courant que le tableau supporte en continu | 2 000 A |
| **Icw** | Courant de court-circuit supporté pendant 1 s | 36 kA au moins |
| **Icu / Ics** | Ce que le disjoncteur sait couper, une fois / en service | 36 kA au moins |
| **Forme** | Niveau de cloisonnement intérieur, de 1 à 4b | 4b |
| **IP / IK** | Protection contre poussière et eau / contre les chocs | IP31 dans un local propre |
@idee Les formes, comme les pièces d’une maison
**Forme 1** : un grand studio, tout est ouvert. **Forme 4b** : chaque départ a sa pièce, et ses bornes aussi. On intervient sur un départ sans être exposé aux voisins. C’est plus cher, plus volumineux, plus sûr pour la maintenance.
@idee La norme du tableau
La série **NF EN IEC 61439** demande que la conception soit **vérifiée** : échauffement, tenue au court-circuit, isolement. Tu dois réclamer les preuves. Une simple phrase dans l’offre ne suffit pas.
@pas Dans une station d’eau, pense aussi à
- L’**H₂S**, un gaz des eaux usées qui attaque le cuivre et l’argent des contacts. Local électrique à l’écart, ventilé en air sain, cartes vernies.
- L’humidité et la température du local.
- La place pour ajouter des départs : 20 % de réserve **équipée** ou seulement **de place** ? Écris-le.
@num Icc calculé au TGBT : 29,1 kA. Gammes de tenue : 25, 36, 50, 65 kA. Laquelle demandes-tu au minimum ? | kA | 36 | 0
hint: La première valeur au-dessus du calcul.
sol: 25 kA est insuffisant. 36 kA est la première valeur normalisée qui couvre 29,1 kA.

## m5-4 | Secours : groupe et onduleur | 8
@sit Le réseau tombe à 3 h du matin
Que se passe-t-il, seconde par seconde ? Si tu sais raconter ces trente secondes, tu sais concevoir un secours.
@fig secours | Les trente premières secondes
L’onduleur tient sans coupure. Le groupe arrive après une dizaine de secondes. Les moteurs reviennent un par un.
@idee Deux outils, deux métiers
L’**onduleur** (ASI, UPS) ne laisse aucune coupure, mais sa batterie se vide en quelques dizaines de minutes. Il porte les automates, la supervision, le réseau, les relais.

Le **groupe** met environ 10 secondes à arriver, mais il tient des heures. Il porte les pompes.
@pas L’inverseur de sources
- Il choisit le réseau **ou** le groupe, jamais les deux.
- Verrouillage **mécanique** et **électrique** : double sécurité.
- Un automatisme attend quelques secondes avant de démarrer le groupe, pour ignorer les microcoupures.
- Au retour du réseau, il attend que la tension soit stable avant de rebasculer.
@piege Le court-circuit derrière un groupe
Un transformateur de 1 250 kVA donne 29 kA. Un groupe de 500 kVA donne moins de 3 kA. Un disjoncteur réglé pour le réseau peut **ne pas voir** le défaut sur groupe.

Règle à garder : on vérifie la protection des personnes avec la source la plus **faible**, et le pouvoir de coupure avec la source la plus **forte**.
@num Groupe de 500 kVA, 400 V, réactance transitoire 25 %. Quel courant de court-circuit à ses bornes ? | kA | 2.89 | 3
hint: In = 500 ÷ (√3 × 0,4), puis divise par 0,25.
sol: In = 722 A. 722 ÷ 0,25 = 2 887 A, soit 2,9 kA. Dix fois moins que le transformateur.
`);
