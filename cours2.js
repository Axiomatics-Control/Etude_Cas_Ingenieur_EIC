// Cours, partie 2 : modules 6 à 10
(window.COURS = window.COURS || []).push(String.raw`
# m6 | La protection des personnes | TT, TN, IT : comprendre avant de choisir | 640
## m6-1 | Ce qui tue, et ce qui protège | 6
@sit Une main sur une pompe
Un isolant s’use à l’intérieur du moteur. La phase touche la carcasse métallique. Rien ne se voit. Quelqu’un pose la main dessus.

Toute la question des régimes de neutre tient là : **en combien de temps** l’alimentation est-elle coupée, et **quelle tension** a cette carcasse en attendant ?
@idee La carcasse, la main et le fil vert-jaune
Le courant de défaut cherche à revenir à sa source. Si on lui offre un chemin en cuivre, le **PE** (vert-jaune), il passe presque entièrement par là. La personne n’est plus le seul chemin.

Et comme ce courant devient grand, une protection le voit et coupe.
@pas Les deux types de contact
- **Contact direct** : toucher une pièce sous tension. On s’en protège par l’isolation, les capots, les enveloppes.
- **Contact indirect** : toucher une masse devenue dangereuse. On s’en protège par la mise à la terre **et** la coupure automatique.
@pas Deux chiffres à connaître
- **50 V** : tension de contact limite usuelle en alternatif.
- **0,4 s** en TN et **0,2 s** en TT : temps de coupure usuels en 230/400 V pour les circuits terminaux. Les circuits de distribution ont droit à plus.

Ce sont des valeurs usuelles : vérifie-les dans l’édition de la NF C 15-100 applicable à ton projet.
@qcm À quoi sert le conducteur PE ?
+ À donner au courant de défaut un chemin facile, pour que la protection coupe
- À transporter le courant normal de retour
- À empêcher la foudre d’entrer
- À équilibrer les phases
why: Le PE ne sert qu’en cas de défaut. Le courant normal revient par les phases et le neutre.

## m6-2 | TT, TN, IT : trois façons de revenir à la source | 10
@sit Même défaut, trois histoires
Prends exactement la même pompe et le même défaut. Selon le régime de neutre, le courant sera de 20 A, de 4 000 A ou de presque zéro. Le schéma change tout.
@idee Les deux lettres
La **première** dit comment le neutre du transformateur est relié à la terre : T (relié), I (isolé ou par une impédance).
La **seconde** dit où sont reliées les carcasses : T (à une terre), N (au neutre).
@pas TT : le défaut passe par la terre du jardin
Le courant traverse deux prises de terre. Leur résistance le limite à quelques ampères ou dizaines d’ampères : trop peu pour un disjoncteur classique. Il faut un **différentiel**.

Condition : = RA × IΔn ≤ 50 V
@pas TN : le défaut passe par un câble
La carcasse est reliée au neutre par le PE. Le défaut devient un vrai **court-circuit**, de plusieurs milliers d’ampères. Le disjoncteur le voit et coupe.

Condition : le courant de défaut doit dépasser le réglage magnétique. D’où une **longueur maximale** de câble.

- **TN-C** : neutre et PE dans le même conducteur (PEN). Économique, mais mauvais pour l’électronique et interdit en petite section.
- **TN-S** : neutre et PE séparés. Le bon choix avec des variateurs et des automates.
@pas IT : le premier défaut ne fait presque rien
Le neutre est isolé. Au premier défaut, le courant n’a pas de chemin de retour : quelques milliampères. L’usine continue. Un **contrôleur permanent d’isolement** (CPI) sonne.

Au **deuxième** défaut, sur une autre phase, c’est un court-circuit : il faut couper.
@sim slt | Compare les trois en direct
@qcm En IT, l’alarme d’isolement sonne. Que faut-il faire ?
+ Chercher et réparer le premier défaut sans attendre
- Rien, l’installation est conçue pour ça
- Couper toute l’usine immédiatement
- Augmenter le seuil du CPI
why: L’IT offre du temps, pas l’immunité. Si on laisse le premier défaut, le deuxième provoquera l’arrêt qu’on voulait éviter.

## m6-3 | Choisir et défendre son choix | 7
@sit « Pourquoi TN-S et pas IT ? »
Question quasi certaine. Il n’y a pas une seule bonne réponse. Il y a un bon raisonnement.
@pas Le tableau de décision
| Critère | TT | TN-S | IT |
| Continuité au 1er défaut | Coupure | Coupure | **Pas de coupure** |
| Courant de défaut | Faible | Fort | Très faible, puis fort |
| Variateurs et filtres | Différentiels à choisir avec soin | Bien adapté | Filtres à adapter |
| Compétence d’exploitation | Simple | Moyenne | **Équipe capable de chercher un défaut** |
| Modifier l’installation | Facile | Recalculer les longueurs | Recalculer aussi |
@ex Le raisonnement pour les Trois-Rives
Poste privé, donc on peut choisir. Beaucoup de variateurs. Redondance **par les machines** : si un surpresseur s’arrête, l’autre prend le relais. L’exploitant n’a pas d’électricien de nuit.

Choix : **TN-S**. La continuité vient de la redondance, pas du régime de neutre.
@piege Le cahier des charges passe avant ton goût
Beaucoup de clients imposent le régime. Commence toujours ta réponse par : « Je regarde d’abord ce que demande le client. »
@dire Ta réponse en trente secondes
« Je vérifie d’abord le cahier des charges. S’il me laisse le choix, avec un poste privé et beaucoup de variateurs, je pars sur du TN-S : défaut franc, coupure par les disjoncteurs, bon comportement électromagnétique. Je passe en IT si le premier défaut ne doit rien arrêter et que l’exploitant sait le chercher. »
@num En TT, la prise de terre des masses vaut 30 Ω. Quelle sensibilité maximale de différentiel ? (limite 50 V) | A | 1.667 | 3
hint: IΔn ≤ 50 ÷ RA.
sol: 50 ÷ 30 = 1,67 A. En pratique, on prend la valeur normalisée en dessous : 1 A.

# m7 | Les câbles | Choisir une section, prouver qu’elle est bonne, trouver son chemin | 715
## m7-1 | Le courant admissible | 9
@sit Un câble a chaud
Une section trop petite ne casse pas tout de suite. Elle chauffe, vieillit, puis l’isolant craque. Dimensionner un câble, c’est d’abord un problème de **température**.
@idee Le câble et sa couverture
Seul à l’air libre, il se refroidit bien. Serré contre dix autres, dans une galerie à 40 °C, il étouffe. Le même cuivre ne transporte plus le même courant.

C’est le rôle des **facteurs de correction**.
@pas La méthode
1. Calcule le courant d’emploi **IB**.
2. Choisis le réglage du disjoncteur : **Ir ≥ IB**.
3. Trouve les facteurs : température, nombre de circuits voisins, mode de pose.
4. Multiplie-les : c’est **k**.
5. Cherche dans le tableau une section dont **Iz × k ≥ Ir**.
= IB ≤ Ir ≤ Iz × k
@ex Le départ du surpresseur de 160 kW
= P = 160 ÷ 0,93 = 172 kW
= IB = 172 000 ÷ (√3 × 400 × 0,90) = 276 A, donc Ir = 280 A
= k = 0,91 (40 °C) × 0,77 (4 circuits) = 0,70

| Section | Iz du tableau | × 0,7007 | Verdict |
| 120 mm² | 346 A | 242 A | Refusé |
| 150 mm² | 399 A | **279,6 A** | Refusé, de peu |
| 185 mm² | 456 A | 319,5 A | **Accepté** |
@piege Le piège des 0,4 ampère
279,6 contre 280 : la tentation est grande de dire « ça passe ». Mais ton calcul doit être défendable. Soit tu prends la section au-dessus, soit tu changes une hypothèse et tu l’écris : câbles espacés, galerie ventilée.
@num IB = 180 A, Ir = 200 A, k = 0,80. Quel Iz minimal cherches-tu dans le tableau ? | A | 250 | 1
hint: Iz × k ≥ Ir.
sol: 200 ÷ 0,80 = 250 A. On part de Ir, pas de IB : c’est le disjoncteur qui protège le câble.

## m7-2 | La chute de tension | 7
@sit Le moteur qui démarre mal au bout du site
La section est bonne pour l’échauffement. Pourtant, au bout de 300 mètres, le moteur peine. Le câble a « mangé » une partie de la tension.
@idee Le tuyau d’arrosage
Plus il est long et fin, moins il reste de pression au bout. En électricité : plus le câble est long et fin, plus la tension baisse.
@pas La formule en triphasé
= ΔU = √3 × IB × L × (ρ/S × cos φ + λ × sin φ)
- ρ = 0,023 Ω·mm²/m pour le cuivre chaud, valeur usuelle des guides.
- λ = 0,08 mΩ/m, la réactance du câble.
- L en mètres, S en mm².
@ex Suite du surpresseur : 120 m, 185 mm²
= ΔU = √3 × 276 × 120 × (0,023/185 × 0,95 + 0,00008 × 0,31) = 8,2 V
= 8,2 ÷ 400 = 2,1 %
@pas Les limites usuelles
| | Branchement public | Poste privé |
| Éclairage | 3 % | 6 % |
| Autres usages | 5 % | 8 % |

Vérifie-les dans l’édition applicable et dans le cahier des charges, souvent plus strict. Pense aussi au **démarrage** : là, le courant est bien plus fort.
@num Câble cuivre 50 mm², 200 m, 80 A, cos φ = 0,85. Chute de tension en triphasé 400 V ? | % | 3.0 | 6
hint: Partie résistive : 0,023 ÷ 50 × 0,85. Partie réactive : 0,00008 × 0,527.
sol: √3 × 80 × 200 × (0,000391 + 0,0000421) = 12,0 V. 12,0 ÷ 400 = 3,0 %.

## m7-3 | Court-circuit : le plus fort et le plus faible | 8
@sit Deux questions opposées
« Mon disjoncteur saura-t-il **couper** ? » regarde le court-circuit **maximal**, au départ du câble.
« Mon disjoncteur va-t-il **voir** le défaut ? » regarde le courant **minimal**, tout au bout.
@pas Le court-circuit maximal, par les impédances
1. Réseau : Z = U² ÷ Ssc
2. Transformateur : Z = ucc × U² ÷ Sn
3. Câble : R = ρ × L ÷ S, X = λ × L
4. On additionne les R entre eux, les X entre eux.
5. Icc = c × U ÷ (√3 × Z), avec c = 1,05
@ex Au TGBT
= Réseau : 400² ÷ 250 000 000 = 0,64 mΩ
= Transformateur : 0,06 × 400² ÷ 1 250 000 = 7,68 mΩ
= Icc = 420 ÷ (√3 × 0,00832) = 29 145 A, soit 29,1 kA
@idee Le câble freine le court-circuit
Au bout de 120 m de 185 mm², il ne reste que 11 kA. C’est pour cela que les disjoncteurs des tableaux divisionnaires peuvent avoir un pouvoir de coupure plus faible.
@pas Le câble doit survivre au défaut
Le temps que le disjoncteur coupe, le câble encaisse :
= S ≥ Icc × √t ÷ K
avec K = 143 pour du cuivre isolé PR. Pour 29,1 kA pendant 0,1 s : S ≥ 64 mm². Nos 185 mm² tiennent.
@num Transformateur 630 kVA, ucc 4 %, 400 V, réseau amont négligé, c = 1,05. Quel Icc triphasé ? | kA | 23.9 | 3
hint: Z = 0,04 × 400² ÷ 630 000.
sol: Z = 10,16 mΩ. Icc = 420 ÷ (1,732 × 0,01016) = 23 870 A, soit 23,9 kA.

## m7-4 | La longueur maximale protégée | 8
@sit Le calcul que tout le monde oublie
Ton câble ne chauffe pas. Sa chute de tension est correcte. Et pourtant il est **dangereux** : s’il y a un défaut au bout, le disjoncteur ne déclenche pas assez vite.
@idee Crier dans un couloir
Plus le couloir est long, moins on t’entend au bout. Le disjoncteur a un seuil d’écoute : son réglage magnétique. Si le défaut « crie » moins fort que ce seuil, personne ne vient.
@pas La méthode conventionnelle, en TN
= Lmax = 0,8 × V × Sph ÷ (ρ × (1 + m) × Im)
- V = 230 V, tension simple.
- m = section de phase ÷ section du PE.
- Im = réglage magnétique, augmenté de sa tolérance (15 à 20 %).
@ex Le surpresseur, encore lui
Avec un magnétique à 4 000 A et un PE de 95 mm² :
= Lmax = 0,8 × 230 × 185 ÷ (0,023 × 2,95 × 1,15 × 4 000) = 109 m

Le câble fait 120 m. **Refusé.**
@pas Les cinq solutions, de la moins chère à la plus chère
1. Baisser le réglage magnétique, si le démarrage le permet.
2. Grossir le PE.
3. Grossir le câble.
4. Ajouter un différentiel de moyenne sensibilité.
5. Rapprocher le tableau de la charge.

Ici, un variateur n’a pas de pointe de démarrage : on règle à **1 400 A** et Lmax passe à 312 m.
@sim cable | Joue avec les quatre vérifications
@dire La phrase qui fait mouche
« Un câble doit réussir quatre examens : l’échauffement, la chute de tension, la tenue au court-circuit et la protection des personnes en bout de ligne. Je les fais tous les quatre, et je refais le dernier avec le groupe électrogène. »
@qcm Ton câble de 200 m échoue au calcul de longueur maximale. Première solution à étudier ?
+ Baisser le réglage magnétique, si le démarrage du moteur le permet
- Doubler la section de tous les câbles
- Supprimer le PE
- Augmenter le réglage du disjoncteur
why: C’est gratuit et souvent suffisant, surtout avec un variateur ou un démarreur. Augmenter le réglage aggraverait le problème.

## m7-5 | Cheminements, perturbations et maquette 3D | 8
@sit Le câble a besoin d’une route
L’offre parle de « définir les cheminements de câbles et sécuriser la partie électricité de la maquette 3D ». En clair : si la tuyauterie prend ta place avant toi, tu perdras.
@pas Choisir le chemin
- **Séparer** : puissance d’un côté, mesure et réseaux de l’autre. Croiser à angle droit.
- **Dimensionner** : somme des diamètres en une couche, plus 30 % de réserve.
- **Prévoir le tirage** : rayons de courbure, chambres, accès pour l’équipe.
- **Choisir la matière** : dans une station d’eau, l’acier galvanisé simple souffre. On regarde inox, composite ou revêtement selon la zone.
- **Traverser les murs** : réservations, coupe-feu, étanchéité.
@idee CEM : ne pas faire chanter les voisins
Un câble de variateur rayonne, comme une radio. Un câble de mesure écoute tout. On les éloigne, on blinde, et on raccorde le blindage **sur tout son tour**, pas avec un petit fil torsadé.
@pas Les six contrôles en maquette
1. Conflits avec tuyaux, gaines d’air, passerelles.
2. Portes d’armoires qui s’ouvrent en entier, passage libre devant.
3. Rayon de courbure à l’entrée des tableaux.
4. Accès pour remplacer un câble dans dix ans.
5. Réservations dans le béton, **avant** le coulage.
6. Instruments accessibles pour la maintenance et l’étalonnage.
@piege Rouvrir la note de calcul
Ajouter des câbles sur le même support change le facteur de groupement, donc la section. Un cheminement modifié sans recalcul est une erreur silencieuse.
@sim chemin | Remplis un chemin de câbles
@num 4 câbles de 58 mm, 3 de 32 mm et 6 de 16 mm, en une couche, avec 30 % de réserve. Quelle largeur minimale ? | mm | 551 | 1
hint: Somme des diamètres, puis × 1,30.
sol: 232 + 96 + 96 = 424 mm. × 1,30 = 551 mm. On prend un chemin de 600 mm.

# m8 | Moteurs et variateurs | Démarrer, régler, et ne pas polluer le réseau | 185
## m8-1 | Démarrer un moteur | 7
@sit La lumière baisse quand la pompe démarre
Un moteur branché en direct appelle 5 à 8 fois son courant nominal pendant quelques secondes. Tout le tableau le sent.
@pas Quatre façons de démarrer
| Méthode | Courant | Usage typique |
| Direct | 5 à 8 × In | Petits moteurs |
| Étoile-triangle | Divisé par 3, couple aussi | De moins en moins utilisé |
| Démarreur progressif | 2 à 4 × In | Pompe à vitesse fixe, évite les coups de bélier |
| Variateur | Environ In | Débit variable, gros moteurs |
@idee Le coup de bélier
Si une pompe s’arrête net, la colonne d’eau continue, puis revient frapper comme un marteau. Une rampe d’arrêt en douceur protège les tuyaux. Le choix du démarreur est donc aussi une question **hydraulique**.
@pas Le départ moteur complet
- **Sectionner** : pour travailler en sécurité.
- **Protéger contre le court-circuit** : disjoncteur.
- **Protéger contre la surcharge** : relais thermique ou électronique, réglé au courant de plaque.
- **Commander** : contacteur ou variateur.
- **Surveiller** : sondes de température, détecteur d’humidité dans les pompes immergées.
@num Moteur de 30 kW, 400 V, cos φ 0,85, rendement 0,92. Quel est son courant nominal ? | A | 55.4 | 3
hint: I = P ÷ (√3 × U × cos φ × η).
sol: 30 000 ÷ (1,732 × 400 × 0,85 × 0,92) = 55,4 A.

## m8-2 | Le variateur, comment ça marche | 7
@sit Une boîte entre le réseau et le moteur
Le variateur est partout dans une station. On te demandera pourquoi, et ce qu’il coûte en contraintes.
@fig pwm | Trois étages dans la boîte
Il redresse, il stocke, il redécoupe. Le moteur reçoit des impulsions rapides dont la moyenne ressemble à une onde lente ou rapide.
@idee Pourquoi c’est rentable sur une pompe ou un ventilateur
Sur ces machines, la puissance suit à peu près le **cube** de la vitesse. À 80 % de vitesse : 0,8³ = 0,51. Moitié moins d’énergie pour 20 % de débit en moins.

Avec une forte hauteur statique à vaincre, le gain est plus faible. Dis-le, cela montre que tu connais les pompes.
@pas Ce qu’un variateur t’oblige à prévoir
- Câble moteur **blindé**, le plus court possible.
- Filtre de sortie si le câble est long, selon le constructeur.
- Ventilation du local : il perd 2 à 3 % de sa puissance en chaleur.
- Différentiel compatible s’il y en a un.
- Refroidissement du moteur à basse vitesse.
- En zone ATEX : ensemble moteur et variateur adapté.
@num Un ventilateur tourne à 70 % de sa vitesse. Quelle part de sa puissance nominale absorbe-t-il, en théorie ? | % | 34.3 | 3
hint: La puissance suit le cube de la vitesse.
sol: 0,7³ = 0,343, soit 34 %.

## m8-3 | Harmoniques et compensation | 9
@sit Des condensateurs qui gonflent
Sur un site plein de variateurs, on installe une batterie de condensateurs pour améliorer le cos φ. Trois mois plus tard, ils sont morts. Que s’est-il passé ?
@idee La balançoire
Un variateur ne tire pas un courant lisse, mais des bosses. Ces bosses contiennent des fréquences multiples de 50 Hz : 250 Hz (rang 5), 350 Hz (rang 7), 550 Hz (rang 11)…

Le transformateur et les condensateurs forment une **balançoire** électrique, avec sa fréquence propre. Si une harmonique pousse exactement à ce rythme, l’oscillation grandit jusqu’à la casse. C’est la **résonance**.
@pas Trouver la fréquence dangereuse
= rang de résonance = √(Scc ÷ Qc)
Scc : puissance de court-circuit au tableau. Qc : puissance des condensateurs.
@ex Aux Trois-Rives
= Scc = √3 × 400 × 29 145 = 20,2 MVA
= Avec 400 kvar : √(20 200 ÷ 400) = 7,1

Rang 7 : en plein sur une harmonique des variateurs. **Interdit sans précaution.**
@pas Les remèdes
- Ne pas compenser si ce n’est pas nécessaire : un variateur a déjà un bon cos φ.
- Mettre des **selfs anti-harmoniques** en série avec les condensateurs.
- Demander des variateurs **à faible taux d’harmoniques** pour les grosses puissances.
- Installer un filtre actif si le mal est fait.
@sim harmoniques | Provoque la résonance
@dire En entretien
« Avant de poser des condensateurs, je regarde la part des variateurs. Au-delà d’une certaine proportion, je calcule le rang de résonance et je passe à des batteries avec selfs, ou je traite à la source. »
@num Scc = 20 200 kVA et Qc = 800 kvar. Quel est le rang de résonance ? | — | 5.02 | 3
hint: Racine carrée du rapport.
sol: √(20 200 ÷ 800) = 5,0. Rang 5 : la pire harmonique des variateurs.

# m9 | Instrumentation et entrées-sorties | Mesurer juste, câbler juste, compter juste | 790
## m9-1 | Le signal 4-20 mA | 7
@sit Zéro ou panne ?
Un capteur de niveau envoie 0 mA. La cuve est-elle vide, ou le fil est-il coupé ? Avec une boucle 0-20 mA, impossible de le savoir.
@idee Le zéro vivant
On a choisi de commencer à **4 mA**. La cuve vide envoie 4 mA. Un fil coupé envoie 0. L’automate fait la différence.

Autre avantage : le courant est le même partout dans la boucle. La longueur du câble ne fausse pas la mesure.
@pas La conversion
= I = 4 + 16 × (mesure − min) ÷ (max − min)
= mesure = min + (I − 4) ÷ 16 × (max − min)
@ex Le radar de la bâche, de 0 à 4 m
Démarrage de la première pompe à 1,80 m :
= I = 4 + 16 × 1,80 ÷ 4 = 11,2 mA
@pas Ce que l’automate doit surveiller
- En dessous de 3,6 mA environ ou au-dessus de 21 mA environ : **capteur en défaut**.
- Une mesure figée depuis trop longtemps : suspecte.
- Une variation impossible physiquement : suspecte aussi.
@sim boucle | Fais varier le niveau, coupe le fil
@num Un débitmètre 0-1 200 m³/h envoie 14,4 mA. Quel débit ? | m³/h | 780 | 1
hint: (I − 4) ÷ 16, puis × 1 200.
sol: (14,4 − 4) ÷ 16 = 0,65. × 1 200 = 780 m³/h.

## m9-2 | Choisir le bon capteur | 8
@sit Le radar qui voyait la mousse
À la mise en service, le niveau saute de 1 m à 3 m sans raison. Le capteur à ultrasons mesure la mousse, pas l’eau. Le bon capteur au mauvais endroit reste un mauvais choix.
@pas Les mesures courantes d’une station
| Mesure | Technologies | Attention à |
| Niveau | Radar, ultrasons, sonde hydrostatique, poires | Mousse, vapeur, encrassement |
| Débit en charge | Électromagnétique | Tuyau **plein**, longueurs droites, liquide conducteur |
| Débit canal ouvert | Venturi ou déversoir + niveau | Écoulement calme |
| Oxygène dissous | Sonde optique | Nettoyage, étalonnage |
| pH, redox | Électrode | Durée de vie courte |
| Turbidité, MES | Optique | Bulles, encrassement |
| Gaz (H₂S, CH₄) | Cellule, infrarouge | Hauteur de pose, étalonnage |
@pas Six questions avant de choisir
1. Quel fluide, quelle température, quelle pression ?
2. Quelle plage normale, et quelle plage extrême ?
3. Quelle précision est vraiment utile ?
4. Qui l’étalonne, comment y accède-t-il ?
5. Zone ATEX ? Zone inondable ?
6. Mesure pour **régler** ou pour **protéger** ? Si elle protège, elle doit être indépendante.
@piege Une seule mesure pour tout
Le radar règle la vitesse des pompes. S’il ment, il ne peut pas aussi donner l’alarme de débordement. Les **poires** de sécurité sont séparées, simples et bêtes. C’est leur qualité.
@qcm Où places-tu un débitmètre électromagnétique ?
+ Sur une portion toujours pleine, avec des longueurs droites
- Au point le plus haut du tuyau
- Juste après un coude et une pompe
- N’importe où, il s’étalonne tout seul
why: Un tuyau partiellement plein fausse la mesure. Un coude ou une pompe juste avant crée des tourbillons.

## m9-3 | Bâtir la liste d’entrées-sorties | 8
@sit Combien de cartes commander ?
La liste d’E/S est le contrat entre l’électricité et l’automatisme. Une ligne oubliée, et il manque un fil le jour de la mise en service.
@pas Les quatre familles
| Type | Sens | Exemple |
| **DI** / TOR entrée | Vers l’automate | Moteur en marche, défaut |
| **DO** / TOR sortie | Vers le terrain | Ordre de marche |
| **AI** / ANA entrée | Vers l’automate | Niveau 4-20 mA |
| **AO** / ANA sortie | Vers le terrain | Consigne de vanne |
@pas Des modèles par équipement
- **Moteur direct** : 3 DI (disponible, marche, défaut) et 1 DO (ordre).
- **Variateur en réseau** : 2 DI et 1 DO câblés pour la sécurité, le reste par le réseau.
- **Vanne motorisée** : 4 DI (ouverte, fermée, distance, défaut) et 2 DO.
- **Mesure** : 1 AI.

On fige ces modèles avec le client **avant** de compter. Ensuite, la liste se remplit toute seule.
@pas Les colonnes d’une bonne liste
Repère, désignation, type, signal, plage et unité, seuils d’alarme, état de sécurité, folio de schéma, armoire, carte et voie, commentaire.
@idee L’état de sécurité
Un fil coupé doit conduire à la situation la plus sûre. Un arrêt d’urgence est câblé **fermé au repos** : s’il s’ouvre, ou si le fil casse, on s’arrête. On parle de sécurité positive.
@sim es | Compte les E/S et choisis les cartes
@num 72 DI, réserve de 20 %, cartes de 16 voies. Combien de cartes ? | cartes | 6 | 0
hint: Applique la réserve, puis divise et arrondis au-dessus.
sol: 72 × 1,20 = 86,4, donc 87 voies. 87 ÷ 16 = 5,4 : il faut 6 cartes.

# m10 | Contrôle-commande et cybersécurité | L’architecture qui tient debout, même un jour de panne | 880
## m10-1 | Dessiner l’architecture | 8
@sit Un seul automate pour tout ?
C’est moins cher. C’est aussi une seule panne pour tout arrêter. Entre un automate unique et vingt petits, il faut trouver le bon découpage.
@fig purdue | Les étages d’une architecture
En bas, le terrain. En haut, l’informatique de gestion. Plus on descend, plus ça doit répondre vite et marcher seul.
@pas Découper par fonction de procédé
- Un automate par **file** ou par **atelier** : relevage et biologie, boues, énergie.
- Chaque atelier doit pouvoir continuer si le voisin tombe.
- Les **unités packagées** (centrifugeuse, ozone, UV) arrivent avec leur propre automate. On fige la table d’échange **avant** la commande.
- La supervision ne doit jamais être indispensable : si elle s’éteint, les automates continuent.
@pas Ce que contient ta spécification
Étendue, découpage, matériel accepté, réseau, redondance, supervision, alarmes, historisation, télémaintenance, cybersécurité, essais, documents, code source et droits, formation, pièces de rechange.
@piege Le code source
Écris noir sur blanc que le programme est livré **commenté, sans mot de passe**, avec ses droits d’usage. Sinon, le client dépendra de l’intégrateur pendant vingt ans.
@qcm La supervision tombe en panne. Que doit faire la station ?
+ Continuer toute seule, pilotée par ses automates
- S’arrêter par sécurité
- Passer en manuel partout
- Attendre un redémarrage à distance
why: Les automatismes sont dans les automates. La supervision sert à voir et à donner des consignes.

## m10-2 | Réseaux et redondance | 8
@sit Un coup de pelleteuse
Un engin coupe la fibre entre deux bâtiments. Avec une ligne droite, la moitié du site devient muette. Avec un **anneau**, le message repart dans l’autre sens.
@pas Les réseaux que tu croiseras
| Réseau | Où | À savoir |
| Profinet, EtherNet/IP | Variateurs, E/S déportées | Temps réel sur Ethernet |
| Modbus TCP | Compteurs, équipements variés | Simple, universel, sans sécurité |
| Profibus DP / PA | Installations existantes | Fréquent en rénovation |
| HART | Sur la boucle 4-20 mA | Réglage et diagnostic du capteur |
| OPC UA | Automates vers supervision | Sécurisable, données structurées |
| IEC 61850 | Relais de protection HTA | Le langage des postes électriques |
@idee Cuivre ou fibre
Ethernet en cuivre s’arrête à **100 m**. Entre bâtiments, on prend la fibre : plus loin, insensible aux perturbations et à la foudre, et sans liaison électrique entre deux terres différentes.
@pas Où mettre de la redondance
Pose la question : « si cet élément meurt, que perd-on, et pendant combien de temps ? »

- **Alimentations** : presque toujours, c’est peu cher.
- **Réseau** : anneau.
- **Serveurs de supervision** : souvent.
- **Automates** : seulement là où l’arrêt est inacceptable. C’est cher et plus complexe.
- **Machines** : deux pompes au lieu d’une valent souvent mieux qu’un automate redondant.
@qcm Deux bâtiments distants de 250 m. Quel support pour le réseau ?
+ Fibre optique
- Câble cuivre Ethernet ordinaire
- Deux câbles cuivre en parallèle
- Un prolongateur au milieu de la tranchée
why: Le cuivre est limité à 100 m, et il relierait électriquement deux terres différentes.

## m10-3 | La cybersécurité, sans jargon | 9
@sit Un technicien, un accès, un mot de passe partagé
Pour dépanner vite, on a laissé un accès à distance ouvert toute l’année. Le mot de passe est celui d’usine. Le jour où quelqu’un le trouve, il peut arrêter le traitement de l’eau d’une ville.
@idee Le château et ses portes
On ne met pas une seule grande muraille. On fait des **zones**, avec entre elles peu de portes, toutes gardées. Dans la norme **IEC 62443**, on parle de **zones** et de **conduits**.

Entre l’informatique de bureau et l’usine, on place une salle d’attente : la **DMZ**. Rien ne passe directement.
@pas Dix mesures à écrire dans ta spécification
1. Zones séparées par pare-feu, liste des flux autorisés.
2. DMZ entre l’usine et l’extérieur.
3. Télémaintenance **fermée par défaut**, ouverte à la demande.
4. Double authentification et journal des connexions.
5. Comptes nominatifs, droits selon le rôle.
6. Aucun mot de passe d’usine à la livraison.
7. Inventaire du matériel, des versions et des licences.
8. Ports et services inutiles désactivés, clés USB contrôlées.
9. Sauvegardes, avec **essai de restauration** pendant la FAT.
10. Procédure de mise à jour et de réponse à incident.
@pas Les niveaux de sécurité (SL)
| Niveau | Contre qui |
| SL 1 | Une erreur, un usage involontaire |
| SL 2 | Quelqu’un avec des moyens simples |
| SL 3 | Quelqu’un avec des moyens sérieux et des compétences |
| SL 4 | Une organisation avec des moyens étendus |

Le niveau visé vient d’une **analyse de risque**, pas d’une préférence.
@pas L’actualité à connaître (décembre 2026)
- **NIS 2** : la loi française qui la transpose, dite loi Résilience, a été votée le 15 décembre 2026. L’eau potable et les eaux usées sont concernées. Promulgation et décrets restaient à venir : revérifie avant l’entretien.
- **Cyber Resilience Act** : il vise les **produits** numériques, donc tes automates et variateurs. Signalement obligatoire depuis septembre 2026, reste du texte en décembre 2027.
@sim cyber | Trouve les failles d’une architecture
@qcm Un fournisseur veut un accès permanent à son automate « pour la garantie ». Ta réponse ?
+ Accès à la demande, par la passerelle, avec double authentification et journal
- Oui, c’est plus simple
- Non, jamais d’accès à distance
- Oui, s’il change le mot de passe
why: On ne bloque pas le service, on l’encadre. L’exploitant ouvre la porte, voit ce qui se passe et la referme.
`);
