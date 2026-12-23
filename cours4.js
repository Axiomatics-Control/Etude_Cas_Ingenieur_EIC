// Cours, partie 4 : modules 16 à 21, le poste en phase offre. Prix et projets inventés pour l'exercice.
(window.COURS = window.COURS || []).push(String.raw`
# m16 | Lire un appel d’offres | Trouver vite ce qui décide du prix et de la note | 0
## m16-1 | Ouvrir un dossier de 400 pages | 8
@sit Lundi, 9 h
Un dossier arrive : 412 pages, remise dans 21 jours. À 11 h, le responsable de l’offre passe la tête : « Alors, tu vois un gros problème ? »

Tu n’as pas lu 412 pages. Mais tu peux déjà répondre, si tu sais où regarder.
@idee Deux questions, et deux seulement
Au premier passage, tu cherches ce qui décide de la **note**, et ce qui décide du **prix**. Le reste attendra.
@pas Cinq pièces, cinq questions
| Pièce | Ta question |
| Règlement de la consultation (RC) | Comment serons-nous notés, et pour quand ? |
| Cahier des clauses administratives (CCAP) | Que risque-t-on : pénalités, délais, garanties ? |
| Cahier des clauses techniques (CCTP) | Quelles exigences coûtent cher ? |
| Cadre de prix (DPGF) | Quelles lignes dois-je remplir, et que manque-t-il ? |
| Annexes : plans, sols, réseaux | Qu’y a-t-il déjà sur le terrain ? |

Commence toujours par le règlement. Une très bonne étude remise en retard vaut zéro.
@ex Quatre petites phrases qui coûtent cher
| Ce que dit le dossier | Ce que cela déclenche |
| « La perte d’un transformateur n’arrête aucun traitement » | Deux transformateurs, chacun capable de tout porter |
| « THDu de 5 % au plus » | Des variateurs à faible taux d’harmoniques, ou des filtres |
| « L’ancienne station reste en service » | Des alimentations provisoires et un basculement par étapes |
| « Plancher au-dessus des plus hautes eaux » | Un local surélevé, donc des câbles plus longs |

Aucune ne parle d’argent. Chacune pèse des dizaines de milliers d’euros.
@pas Ton tableau de lecture
Une ligne par exigence, quatre colonnes : la page, la phrase, sa conséquence technique, ce qu’elle coûte à peu près. Ce tableau servira trois fois : pour ton étude, pour ton prix, et pour le mémoire technique.
@piege Quand le dossier se contredit
Le CCTP demande un tableau en forme 4b, le cadre de prix écrit 3b. Ne choisis pas en silence. Note la contradiction, pose la question, et chiffre l’exigence la plus forte en attendant.
@qcm Tu as deux heures. Par quelle pièce commences-tu ?
+ Le règlement de la consultation
- Le CCTP, de la première à la dernière page
- Le cadre de prix, pour gagner du temps
- Les plans
why: Il te dit la date, les pièces à remettre et le poids de chaque critère. Tu lis ensuite le reste avec ces critères en tête.
@qcm « Livraison du poste électrique hors d’eau, au-dessus de la crue centennale. » Que notes-tu en face ?
+ Local surélevé : accès, câbles plus longs et génie civil à prévenir
- Rien, c’est l’affaire du génie civil
- Prévoir une pompe dans le local
- Demander une dérogation
why: Une exigence de génie civil change souvent ton lot : la longueur des câbles, les entrées, la manutention du transformateur.
@dire La phrase pour l’entretien
« Je commence par le règlement, parce que je veux savoir comment nous serons notés. Ensuite, je lis le cahier des charges avec un tableau : exigence, conséquence, ordre de prix. En deux heures, je sais où sont les trois sujets qui feront l’offre. »

## m16-2 | Questions et hypothèses | 7
@sit La question de trop
Tu demandes au client : « Peut-on remplacer le second transformateur par un groupe plus gros ? » Trois jours plus tard, la réponse part à tous les candidats. Tes concurrents découvrent ton idée. Gratuitement.
@idee Une question est lue par tout le monde
Dans une consultation publique, le client répond à tous les candidats en même temps. Tu demandes donc ce qui t’est nécessaire. Tu gardes tes idées pour ton offre.
@pas Une bonne question passe trois tests
1. Elle change le **prix** ou la **solution**.
2. La réponse n’est pas **déjà** dans le dossier.
3. Elle ne dévoile pas ta stratégie.
@pas Une hypothèse s’écrit
Le client ne répondra pas à tout. Pour chaque question, tu prépares ton repli.

| Question | Hypothèse si pas de réponse | Si elle est fausse |
| Combien de vannes motorisées ? | 30, chiffrées en option | + 1,9 k€ par vanne |
| Qui paie le raccordement au réseau ? | Le client | À ajouter au prix |
| Un plan des réseaux enterrés existe-t-il ? | Non, détection prévue | Moins de risque |

La troisième colonne change tout : elle transforme un doute en montant.
@piege L’hypothèse cachée
Une hypothèse que toi seul connais n’est pas une hypothèse. C’est une future dispute. Elle va dans le tableau commun, et les plus importantes vont dans l’offre.
@num Le dossier ne cite aucune vanne motorisée. Tu en estimes 30, à 1,9 k€ chacune, câblée et raccordée. Quel montant mets-tu en option ? | k€ | 57 | 0
hint: Une multiplication.
sol: 30 × 1,9 = 57 k€. Le client voit que tu as pensé à ses vannes, et ton prix de base reste comparable aux autres.
@qcm Quelle question poses-tu au client ?
+ « Le dossier ne précise pas la date de mise à disposition du raccordement. Pouvez-vous l’indiquer ? »
- « Quelle est la puissance de court-circuit du réseau ? » (elle est page 38)
- « Accepteriez-vous une solution sans second transformateur ? »
- « Pouvez-vous nous donner plus de détails ? »
why: La première change ton planning et n’est pas dans le dossier. La deuxième montre que tu as mal lu, la troisième dévoile ton idée, la quatrième est trop vague.
@dire La phrase pour l’entretien
« Je pose peu de questions, mais chacune peut changer le prix. Et je n’attends pas la réponse : j’écris une hypothèse, et ce qu’elle coûte si elle est fausse. »

## m16-3 | Le chemin de croix : qui fait quoi | 9
@sit « Ah non, ça, c’est toi »
Réunion avec le génie civil, cinq jours avant la remise. « Les fourreaux enterrés, c’est l’électricien. » Tu réponds : « Ah non, c’est vous. » Silence. Personne ne les a chiffrés.
@idee Un tableau, une croix par tâche
Dans le métier, le **chemin de croix** est le document qui fixe les limites de prestations entre les lots. Une ligne par tâche, une colonne par entreprise, une croix chez celui qui s’en charge.

Le mot n’est pas officiel : certains disent « limites de prestations » ou « matrice d’interfaces ». L’idée est la même.
@pas Bien le remplir
1. Découpe chaque sujet : **étudier, fournir, poser, raccorder, essayer**.
2. Mets **une seule** croix par case. Deux croix, c’est une dispute. Zéro croix, c’est un oubli.
3. Fais-le **avant** de chiffrer, avec toutes les entreprises autour de la table.
4. Chaque entreprise signe. Le tableau devient une annexe de l’offre.
@ex Un seul sujet, quatre métiers
| Une pompe | Procédé | Génie civil | Électricité |
| Fournir la pompe et son moteur | X | | |
| Construire le massif | | X | |
| Donner les efforts sur le massif | X | | |
| Fournir et tirer le câble | | | X |
| Raccorder et essayer le sens de rotation | | | X |
@piege Les orphelines
Ce sont toujours les mêmes tâches que personne ne chiffre : la boucle de terre en fond de fouille, le rebouchage coupe-feu, l’évacuation des terres, l’électricité du chantier, les percements oubliés.
@sim croix | À toi : remplis le chemin de croix
@num Personne n’a chiffré 5 600 m de fourreaux à 9 € et 22 chambres à 1 400 €. Combien manque-t-il ? | k€ | 81.2 | 0.5
hint: Deux multiplications, une addition.
sol: 50 400 + 30 800 = 81 200 €. Sur un lot à 2 M€, c’est la moitié de la marge.
@qcm Quand remplis-tu le chemin de croix ?
+ Avant de chiffrer, avec les autres entreprises
- À la signature du contrat
- Au début du chantier
- Seulement en cas de désaccord
why: Après la remise du prix, une tâche oubliée se paie sur ta marge.
@dire La phrase pour l’entretien
« Avant de chiffrer, je fixe les limites de prestations avec le génie civil et le procédé : une ligne par tâche, un seul responsable. Je cherche surtout les tâches orphelines, comme la terre en fond de fouille ou les rebouchages. »

# m17 | Concevoir vite, et juste assez | Mettre ses heures là où est l’argent | 0
## m17-1 | Juste assez d’étude | 7
@sit Jour 12
Un collègue calcule 240 câbles, un par un. Beau travail. Il en est au 90e, et il n’a encore aucun prix. La remise est dans neuf jours.
@idee Tes heures vont où va l’argent
En offre, tu ne cherches pas la perfection. Tu cherches un prix juste, à temps. Les quelques équipements qui font l’essentiel du montant méritent ton soin. Les petits se contentent d’un ratio.
@pas Jusqu’où pousser chaque étude
| Étude | En offre | En exécution |
| Bilan de puissance | Machine par machine pour les grosses, par zone pour le reste | Toutes les machines |
| Unifilaire | De principe, sur une page | Complet, avec réglages |
| Câbles | Les dix plus gros, un ratio pour les autres | Un par un |
| Entrées-sorties | Un modèle par type d’équipement | Voie par voie |
| Analyse fonctionnelle | Les grands principes | Tout, pannes comprises |
| Locaux | Surface et emplacement | Plan d’exécution |
@idee Quelle précision promettre ?
La classification de l’AACE, souvent citée dans les grands projets, donne pour un prix d’offre une fourchette d’environ − 5 à − 15 % d’un côté, + 5 à + 20 % de l’autre. Donc : ne promets jamais « au centime ». Annonce ta précision, et dis d’où vient l’incertitude.
@ex Les Trois-Rives
Douze lignes au bilan. Quatre d’entre elles font les trois quarts de la puissance : surpresseurs, centrifugeuses, ventilateurs, relevage. Ce sont ces quatre-là que tu étudies en premier.
@piege Les deux erreurs
Trop d’étude : tu n’as pas de prix le jour de la remise. Pas assez : tu as un prix, mais tu ne sais pas le défendre.
@qcm Il te reste quatre jours. Que fais-tu des 180 petits câbles ?
+ Un ratio par départ, contrôlé sur cinq câbles calculés
- Un calcul complet pour chacun
- Rien, tu les signales comme exclus
- Le prix du projet précédent, tel quel
why: Le ratio va vite, et les cinq calculs prouvent qu’il tient. Les exclure rendrait ton offre incomplète.
@qcm Quel document une offre ne contient-elle normalement pas ?
+ Le carnet de câbles détaillé
- L’unifilaire de principe
- Le bilan de puissance
- L’architecture de contrôle-commande
why: Le carnet de câbles sert à acheter et à tirer. Il vient après la signature.
@dire La phrase pour l’entretien
« En offre, je pousse l’étude jusqu’au point où elle ne change plus le prix. Je détaille les gros équipements, je prends des ratios pour le reste, et je vérifie ces ratios par sondage. »

## m17-2 | Trois ratios pour ne pas se perdre | 8
@sit « Ça ferait combien, à peu près ? »
Le responsable de l’offre t’arrête dans le couloir : 80 000 habitants, même type de station. Il veut un ordre de grandeur, tout de suite, pour décider si l’entreprise répond.
@idee Un ratio, c’est la mémoire des projets passés
Tu divises ce que tu connais par une grandeur simple : des habitants, des moteurs, des kW. Tu obtiens un repère pour le projet suivant.
@pas Les trois ratios du lot électrique
| Ratio | Il sert à |
| kW installés pour 1 000 habitants | Estimer la puissance avant d’avoir la liste des moteurs |
| Entrées-sorties par moteur | Estimer les automates et la programmation |
| Euros par kW installé | Contrôler le prix total |
@ex Nos deux stations d’exercice
| | Trois-Rives | Belcourt |
| Habitants | 60 000 | 100 000 |
| kW installés | 1 397 | 1 385 |
| kW pour 1 000 habitants | 23 | 14 |

Presque la même puissance, pour deux tailles différentes. Trois-Rives a un traitement UV et des surpresseurs plus gros. Un ratio ne vaut qu’entre installations **comparables**.
@num Une station de 80 000 habitants, proche de Belcourt : 14 kW pour 1 000 habitants. Puissance installée estimée ? | kW | 1120 | 0.5
hint: 80 × 14.
sol: 80 × 14 = 1 120 kW. Avec le ratio de Trois-Rives, on aurait 1 840 kW : donne toujours une fourchette, et dis pourquoi.
@num Avec 1 370 € par kW installé, quel est l’ordre de grandeur du lot ? | k€ | 1534 | 1
hint: 1 120 × 1 370.
sol: 1 534 k€. Tu réponds : « Autour de 1,5 million, à 30 % près. Je te donne mieux dans trois jours. »
@piege Le ratio paresseux
Un ratio sert à démarrer et à contrôler. Il ne remplace pas le prix. Et il vieillit : note toujours son année, le pays et ce qu’il contient.
@qcm Ton prix détaillé sort 35 % au-dessus du ratio habituel. Que fais-tu ?
+ Je cherche ce qui explique l’écart, et je l’écris
- Je baisse le prix de 35 %
- Je jette le ratio
- J’envoie, le détail a toujours raison
why: Soit le projet a une vraie particularité, et elle ira dans ton argumentaire. Soit tu as une erreur, et tu viens de la trouver.
@dire La phrase pour l’entretien
« Un ratio ne me donne pas le prix. Il me dit si mon prix est fou. »

## m17-3 | Optimiser sans abîmer | 8
@sit « On est trop chers »
« Trouve-moi 100 k€ d’ici demain. » C’est la phrase la plus fréquente de la dernière semaine.
@idee Enlève du gaspillage, pas de la qualité
Le client voit une baisse de qualité : elle lui coûte des points. Il ne voit pas un câble plus court ou un tableau mieux rangé. C’est là qu’il faut chercher.
@pas Six endroits où chercher
1. **Rapprocher** le local électrique des grosses machines.
2. **Délester** le non vital, au lieu de grossir les transformateurs, si le client l’accepte.
3. **Standardiser** : trois modèles de tiroirs plutôt que douze.
4. Mettre l’équipement cher **seulement là où il compte**, par exemple les variateurs actifs sur les plus gros moteurs.
5. Passer les signaux **par le réseau** plutôt que fil à fil.
6. **Partager** les tranchées avec le génie civil.
@idee Moins cher à l’achat, ou moins cher sur vingt ans ?
Le client paie aussi l’électricité, tous les jours. Une machine plus chère peut lui coûter moins. On appelle cela le **coût global**.
@ex Une soufflante plus sobre
Elle consomme 300 kW en continu. Un modèle plus performant économise 5 %, soit 15 kW, pendant 8 000 h par an. Prix d’exercice de l’énergie : 0,12 € le kWh.
= Économie = 15 × 8 000 × 0,12 = 14 400 € par an
@num Ce modèle coûte 50 k€ de plus. En combien d’années est-il remboursé ? | ans | 3.47 | 2
hint: Surcoût ÷ économie annuelle.
sol: 50 ÷ 14,4 = 3,5 ans. Pour un équipement prévu pour quinze ans, l’argument est fort.
@piege La variante interdite
Une solution différente de celle du dossier s’appelle une **variante**. Le règlement dit si elle est permise. S’il l’interdit, ton idée brillante peut faire écarter toute l’offre.
@qcm Le client exige deux transformateurs capables de tout porter. Tu veux proposer du délestage. Que fais-tu ?
+ Je respecte l’exigence, et je propose l’idée seulement si les variantes sont autorisées
- Je mets l’idée dans l’offre de base
- J’en parle au client par téléphone
- Je baisse la puissance sans le dire
why: L’offre de base répond au dossier, toujours. L’idée vient à côté, si le règlement l’accepte.
@dire La phrase pour l’entretien
« Quand il faut baisser, je ne touche pas à ce que le client voit dans ses critères. Je raccourcis les câbles, je standardise les départs, et je mets les équipements chers seulement là où ils servent. »

# m18 | Les locaux et les tranchées | Donner au génie civil ce dont il a besoin, à temps | 0
## m18-1 | Combien de mètres carrés ? | 8
@sit Jour 5
Le génie civil t’appelle : « Il me faut ta surface ce soir. » Trop petit, on casse un mur pendant le chantier. Trop grand, tu paies des mètres carrés vides, et ton prix monte.
@idee Un local, c’est des tableaux et des passages
On oublie rarement les tableaux. On oublie souvent la place pour ouvrir une porte, sortir un tiroir, ou s’enfuir.
@pas La méthode, en cinq lignes
1. Compte les **colonnes** : TGBT, tiroirs moteurs, variateurs, automates. Réserve comprise.
2. Longueur = colonnes × largeur d’une colonne.
3. Ajoute les **passages** : devant, et derrière si on y accède.
4. Ajoute les **bouts** : portes, évacuation, extension.
5. Compare avec les plans d’encombrement des fournisseurs.
@pas Quelques cotes pour démarrer
| Cote | Valeur de départ |
| Largeur d’une colonne | 0,60 à 0,80 m |
| Profondeur | 0,60 m, parfois 0,80 ou 1,00 m |
| Passage devant un tableau | 0,70 m au moins ; plutôt 1,20 m pour sortir un tiroir |
| Entre deux rangées face à face | 1,50 m |
| À chaque bout | 1 m |

Les 0,70 m sont le minimum courant en France. Le constructeur donne la cote réelle pour débrocher ses tiroirs : demande-la.
@sim local | Dessine le local et regarde la surface
@num Une rangée de 9 colonnes de 0,80 m, profondeur 0,60 m. Passage devant 1,20 m, derrière 0,70 m, et 1 m à chaque bout. Quelle surface ? | m² | 23 | 1.5
hint: Longueur : 9 × 0,80 + 2. Largeur : 0,70 + 0,60 + 1,20.
sol: 9,20 × 2,50 = 23 m². Les tableaux n’occupent que 4,3 m² : le reste, c’est de la place pour travailler.
@piege La réserve qui n’a pas de mur
Tu vends 20 % de place libre dans les tableaux. As-tu aussi laissé le mur pour ajouter deux colonnes dans dix ans ?
@qcm Le génie civil veut réduire le passage entre deux rangées à 0,80 m. Que réponds-tu ?
+ Non : tiroirs et portes ouvertes ne laisseraient plus de place pour passer
- Oui, on tient à 0,70 m
- Oui, si on enlève les portes
- C’est à lui de décider
why: Un tiroir sorti dépasse de plusieurs dizaines de centimètres. En cas d’accident, il faut pouvoir s’enfuir.
@dire La phrase pour l’entretien
« Je compte les colonnes avec leur réserve, j’ajoute les passages et l’évacuation, puis je vérifie avec les encombrements des fournisseurs. Et je donne la surface tôt, parce que le génie civil en dépend. »

## m18-2 | Chaleur, eau, feu, odeurs | 8
@sit Juillet, 38 °C dehors
Dans le local, les variateurs se mettent en défaut un par un. La ventilation tourne à fond. Elle souffle de l’air à 38 °C.
@idee Le local a quatre ennemis
La chaleur vient de tes appareils. L’eau, le feu et l’air corrosif viennent de l’endroit où tu l’as mis.
@pas La chaleur se calcule
Un variateur perd environ 3 % de sa puissance en chaleur. Pour l’évacuer avec de l’air :
= Débit d’air (m³/h) = puissance perdue (W) ÷ (0,34 × écart de température)

L’écart, c’est ce que tu acceptes entre l’air qui entre et l’air qui sort.
@num Les variateurs perdent 23,9 kW. L’air entre à 25 °C et peut sortir à 35 °C. Quel débit faut-il ? | m³/h | 7029 | 1.5
hint: 23 900 ÷ (0,34 × 10).
sol: 7 029 m³/h. C’est beaucoup d’air, donc de poussière et d’humidité : prévois des filtres, et quelqu’un pour les changer.
@piege Quand la ventilation ne peut plus rien
Si l’air dehors est plus chaud que la limite du local, ventiler le réchauffe. Il faut climatiser. Et la climatisation consomme : elle entre dans ton bilan de puissance.
@pas Les trois autres
| Ennemi | Ce que tu demandes |
| L’eau | Plancher au-dessus de la crue, avec une marge. Entrées de câbles étanches |
| Le feu | Transformateurs séparés, bac de rétention pour l’huile, passages de câbles rebouchés coupe-feu |
| L’air corrosif | Loin des prétraitements et des boues. Sinon, air filtré et local en légère surpression |

Et pense au jour où l’on change le transformateur : il pèse plusieurs tonnes, et il doit pouvoir sortir.
@qcm Il fait 38 °C dehors. Le client exige moins de 35 °C dans le local. Que prévois-tu ?
+ Une climatisation
- Une ventilation deux fois plus grosse
- Des grilles plus larges
- Rien, c’est rare
why: On ne refroidit pas à 35 °C avec de l’air à 38 °C, quel que soit le débit.
@qcm Où évites-tu de placer les variateurs ?
+ Au-dessus des prétraitements
- Près des surpresseurs, dans un local fermé
- Dans le bâtiment d’exploitation
- Dans un local climatisé à part
why: L’air y contient du sulfure d’hydrogène, le gaz à l’odeur d’œuf pourri. Il attaque le cuivre et les cartes électroniques.
@dire La phrase pour l’entretien
« Un local électrique se choisit contre quatre ennemis : la chaleur, l’eau, le feu et l’air corrosif. En traitement d’eau, le quatrième est celui qu’on oublie. »

## m18-3 | Tranchées, fourreaux, chambres | 8
@sit Le tuyau de trop
Le terrassier ouvre la tranchée. À l’endroit prévu passe déjà une conduite de 600 mm. Personne n’avait superposé les plans.
@idee Sous terre, tout se paie deux fois
Un fourreau de plus coûte presque rien quand la tranchée est ouverte. Une fois rebouchée, il coûte une nouvelle tranchée.
@pas La méthode
1. **Trace** le réseau le plus court qui dessert tout le monde.
2. **Compte** les câbles dans chaque tronçon.
3. Mets **un gros câble par fourreau**.
4. **Sépare** la puissance et les signaux.
5. **Ajoute** les fourreaux vides demandés, souvent 20 à 30 %.
6. Place une **chambre** à chaque changement de direction, et à intervalle régulier dans les lignes droites.
7. **Superpose** ton plan avec celui des tuyaux.
@pas Les repères courants
| Repère | Valeur usuelle |
| Profondeur, hors circulation | 0,60 m |
| Profondeur, sous une voie | 0,85 m |
| Grillage avertisseur rouge | 0,20 m au-dessus |
| Place du câble dans le fourreau | Un tiers de la section au plus |

Ce sont des points de départ. Le cahier des charges et la norme d’installation ont le dernier mot.
@sim tranchee | Coupe la tranchée et regarde dedans
@num Un câble de 58 mm de diamètre ne doit occuper qu’un tiers de la section. Diamètre intérieur minimal du fourreau ? | mm | 100.5 | 1
hint: Un tiers de la section, donc racine de 3 sur le diamètre.
sol: 58 × 1,732 = 100,5 mm. On prend un fourreau de 160 : il se tire bien et laisse de la marge.
@num Un tronçon porte 9 câbles de puissance et 3 de signaux. Avec 30 % de fourreaux vides pour chaque famille, arrondis au-dessus, combien de fourreaux ? | — | 16 | 0
hint: 9 × 1,3 et 3 × 1,3, arrondis séparément.
sol: 11,7 donc 12, et 3,9 donc 4. Total : 16 fourreaux.
@piege Sous terre, le câble chauffe
Plusieurs câbles chargés, côte à côte sous fourreaux, se réchauffent entre eux. La section qui passait sur un chemin de câbles peut devenir trop petite.
@qcm Le client impose une chambre tous les 50 m et à chaque virage. Une ligne de 230 m avec 2 virages : combien, au minimum ?
+ 7 chambres
- 2 chambres
- 5 chambres
- 12 chambres
why: 230 ÷ 50 = 4,6, donc 5, plus 2 virages. C’est un métré d’offre : le plan d’exécution affinera.
@dire La phrase pour l’entretien
« Je trace un réseau commun, je compte les câbles par tronçon, je sépare puissance et signaux, et je superpose avec les tuyaux du procédé avant de donner le métré au génie civil. »

# m19 | Chiffrer le lot | Un prix sans trou, et que l’on sait défendre | 0
## m19-1 | Compter avant de chiffrer | 8
@sit Le moteur à 2 200 €
Pour un départ de 11 kW, tu as mis 2 200 €. C’est le prix du tiroir. Le jour du chantier, ce moteur en coûte le double.
@idee Un prix, c’est une quantité multipliée par un prix unitaire
Le prix unitaire se trouve : base interne, consultation, catalogue. La quantité, c’est toi. La plupart des grosses erreurs viennent d’une quantité oubliée, pas d’un mauvais prix.
@ex Ce que coûte vraiment un moteur de 11 kW
| Ligne | Calcul | € |
| Tiroir | 1 × 2 200 | 2 200 |
| Câble et sa pose | 90 m × 14 | 1 260 |
| Voies d’automate | 4 × 45 | 180 |
| Raccordement, repérage | 8 h × 55 | 440 |
| Programmation et essai | 4 × 1,2 h × 90 | 432 |
| **Total** | | **4 512** |

Le tiroir ne fait même pas la moitié.
@num La station compte 35 départs de ce type. Quel montant ? | k€ | 157.9 | 0.5
hint: 35 × 4 512 €.
sol: 157,9 k€. En ne comptant que les tiroirs, tu aurais écrit 77 k€.
@pas D’où vient chaque prix
| Équipement | Source |
| TGBT, transformateurs, groupe, variateurs | Consultation : trois fournisseurs, même demande |
| Petits départs, câbles, instruments | Base de prix interne |
| Pose | Un installateur, sur ton métré |
| Le reste | Ratio, vérifié sur un projet récent |
@piege Les oublis classiques
Mise à la terre, éclairage extérieur, détection incendie, comptages, pièces de rechange, formation de l’exploitant, dossier final, alimentation provisoire. Garde la liste, et relis-la **avant** chaque remise.
@qcm Tu consultes trois fournisseurs pour le TGBT. Que leur envoies-tu ?
+ Le même unifilaire, la même liste d’exigences, la même date de réponse
- Une demande différente selon ce que chacun sait faire
- Le CCTP complet du client, sans explication
- Ton prix cible
why: Sans demande identique, les réponses ne se comparent pas. Et 400 pages sans explication donnent trois prix sans rapport.
@dire La phrase pour l’entretien
« Je construis mon prix à partir des quantités. Je consulte pour les gros équipements, je prends la base interne pour le reste, et je relis une liste d’oublis avant de remettre. »

## m19-2 | La pose, les études, les essais | 7
@sit Trois prix du simple au double
Tu as demandé à trois installateurs « le montage électrique d’une station ». Réponses : 180, 260 et 390 k€. Ils n’ont pas la même entreprise en tête, ni la même station.
@idee Celui qui ne sait pas met de la marge
Un installateur sans métré chiffre sa peur. Plus ta demande est précise, plus son prix est juste.
@pas Ce que tu lui donnes
- La liste des tableaux et leurs poids.
- Les longueurs de câbles, par famille.
- Le nombre de raccordements et d’instruments.
- Les conditions : horaires, hauteur, accès, saison.
- Le chemin de croix : ce qui n’est **pas** à lui.
@pas Les heures que l’on oublie
| Poste | Comment l’estimer |
| Études d’exécution | En % du lot, ou en heures par document |
| Programmation | En heures par entrée-sortie |
| Essais en usine | Jours × personnes, voyage compris |
| Mise en service | Semaines × personnes, avec les déplacements |
| Encadrement | Toute la durée du chantier |
@num Matériel basse tension et câbles : 420 k€. Montage estimé à 35 %. Combien ? | k€ | 147 | 0.5
hint: 420 × 0,35.
sol: 147 k€. Ce taux vient de l’exercice : dans l’entreprise, demande celui des derniers chantiers.
@num Mise en service : 2 personnes, 5 semaines de 35 h, à 90 € de l’heure. Combien ? | k€ | 31.5 | 0.5
hint: 2 × 5 × 35 × 90.
sol: 31,5 k€, avant les déplacements et l’hôtel.
@piege Le retard des autres
Ta mise en service arrive en dernier. Quand tout le monde a pris du retard, c’est ton équipe qui attend sur place. Prévois-le dans les risques, pas dans l’espoir.
@qcm Un installateur est 40 % moins cher que les deux autres. Que fais-tu ?
+ Je relis son offre ligne par ligne avec lui
- Je le prends tout de suite
- Je l’élimine
- Je fais la moyenne des trois
why: Le plus souvent, il a oublié quelque chose. S’il n’a rien oublié, tu viens de gagner un avantage.
@dire La phrase pour l’entretien
« Je donne aux sous-traitants un métré et des limites claires. Sinon, ils chiffrent leur incertitude, et c’est nous qui la payons. »

## m19-3 | Du coût au prix | 9
@sit « Allez, on enlève 5 % »
Il est 18 h, la remise est demain. Le directeur veut un prix rond. Cinq pour cent, cela semble petit. Combien reste-t-il de la marge ?
@pas Quatre couches, dans cet ordre
| Couche | Ce que c’est |
| **Coût** | Ce que tu vas vraiment dépenser |
| **Provision** | Les risques identifiés et chiffrés |
| **Frais généraux** | La part de l’entreprise : bureaux, assurances, support |
| **Marge** | Ce qui reste si tout se passe comme prévu |
@fig prix | Du coût au prix
@pas Le calcul
Les frais généraux et la marge s’expriment en général en pourcentage du **prix de vente**. On divise donc, on ne multiplie pas.
= Prix = (coût + provision) ÷ (1 − frais − marge)
@num Coût 1 200 k€, provision 60 k€, frais généraux 5 %, marge 7 % du prix. Quel prix ? | k€ | 1431.8 | 0.5
hint: 1 260 ÷ 0,88.
sol: 1 260 ÷ 0,88 = 1 431,8 k€. En multipliant par 1,12, tu aurais écrit 1 411 k€ : 21 k€ de marge en moins.
@num Un prix de 1 000 k€ contient 70 k€ de marge. On fait une remise de 5 %. Quelle part de la marge disparaît ? | % | 71.4 | 1
hint: La remise se prend entièrement sur la marge.
sol: 50 ÷ 70 = 71 %. Il reste 20 k€, soit 2,1 % du nouveau prix. Voilà pourquoi une petite remise est une grosse décision.
@idee Baisser le prix sans se mentir
Il y a trois façons honnêtes : réduire le **contenu** avec l’accord du client, réduire le **coût** en optimisant, ou accepter une **marge** plus faible. La quatrième, « on se débrouillera », n’existe pas.
@piege Aléa, provision, marge
L’**aléa** couvre l’imprécision de ton métré. La **provision** couvre des risques nommés. La **marge** paie l’entreprise. Si tu les mélanges, quelqu’un croira que la provision est de la marge, et la donnera au client.
@qcm Le directeur demande une remise de 3 %. Que lui apportes-tu ?
+ L’effet sur la marge, et deux pistes pour réduire le coût
- Un refus
- Un nouveau prix, sans commentaire
- Une provision mise à zéro
why: La décision est la sienne. Ton travail, c’est qu’il la prenne en connaissant le prix à payer.
@dire La phrase pour l’entretien
« Je sépare toujours quatre choses : le coût, la provision, les frais et la marge. Comme cela, quand on me demande une remise, je peux dire ce qu’on abandonne vraiment. »

# m20 | Risques et opportunités | Savoir ce que l’on accepte en signant | 0
## m20-1 | Combien mettre de côté ? | 8
@sit « Tu as prévu combien pour les imprévus ? »
« 10 % », répond un collègue. Pourquoi 10 ? Il ne sait pas. Le directeur raye la ligne d’un trait. Un chiffre sans raison ne survit pas à une réunion.
@idee Chaque risque a un prix
Tu multiplies ce qu’il coûterait par la chance qu’il arrive. Tu additionnes. Chaque euro de provision a maintenant un nom.
@pas Une ligne de la matrice
| Colonne | Exemple |
| Cause | Aucun plan des réseaux enterrés |
| Événement | On découvre une conduite dans la tranchée |
| Conséquence | Tracé à refaire, 35 k€ |
| Probabilité | 40 % |
| Provision | 14 k€ |
| Action | Détection avant travaux, 6 k€ |
@num Un raccordement en retard coûterait 60 k€. Tu l’estimes à 30 %. Quelle provision ? | k€ | 18 | 0
hint: 60 × 0,30.
sol: 18 k€. Si le retard arrive, 18 k€ ne suffiront pas. C’est l’ensemble des risques qui s’équilibre, pas chacun.
@num La détection à 6 k€ fait passer le risque « conduite », de 35 k€, de 40 % à 10 %. Combien gagnes-tu, détection payée ? | k€ | 4.5 | 1
hint: La provision passe de 14 à 3,5 k€.
sol: 14 − 3,5 − 6 = 4,5 k€. L’action se paie toute seule, et le chantier ne s’arrête pas.
@sim risques | Choisis tes actions et fais baisser la provision
@piege Le risque rare et énorme
Une crue à 3 % de chances et 2 M€ de dégâts donne 60 k€ de provision. Le jour où elle arrive, ces 60 k€ ne servent à rien. Un risque pareil ne se provisionne pas : il s’assure, s’évite, ou se partage.
@idee Les opportunités se comptent aussi
Une tranchée commune, un achat groupé, une option que le client aimerait. Même calcul, avec un signe moins. Mais reste prudent : une opportunité non réalisée devient un dépassement.
@qcm Quelle ligne le directeur ne pourra-t-il pas rayer ?
+ « Réseaux enterrés inconnus : 40 % de 35 k€, soit 14 k€ »
- « Imprévus : 10 % »
- « Divers et aléas »
- « Marge de sécurité »
why: Elle a une cause, une chance et un montant. Pour la rayer, il faut expliquer pourquoi le risque a disparu.
@dire La phrase pour l’entretien
« Je n’ajoute pas 10 % au hasard. Je liste mes risques, je les chiffre, et je cherche d’abord l’action qui coûte moins cher que la provision. »

## m20-2 | Garder, partager, refuser | 7
@sit La clause page 87
« Le titulaire est réputé connaître l’état des réseaux enterrés. » Une phrase. Elle te donne un risque que le client seul pouvait connaître.
@idee Le risque va à celui qui peut agir dessus
Ton métré, tes délais, tes sous-traitants : c’est toi. Le sous-sol, les autorisations, le raccordement : souvent, c’est le client. Le partage se négocie **avant** de signer.
@pas Quatre façons de traiter un risque
| Choix | Exemple |
| **Éviter** | Changer le tracé pour ne pas croiser la conduite |
| **Réduire** | Payer une détection avant les travaux |
| **Transférer** | Assurance, ou engagement écrit du fournisseur |
| **Garder** | Provision, avec un responsable et une date |
@pas Bien écrire une limite
Flou : « Hors travaux imprévus. » Personne ne sait ce que cela veut dire.

Clair : « Le prix comprend 700 m de tranchées en terrain meuble. Au-delà, ou en présence de roche, le prix au mètre du bordereau s’applique. »
@piege L’offre écartée
Dans un marché public, une réserve qui contredit le cahier des charges peut rendre l’offre irrégulière. Elle est alors rejetée, même si elle est la meilleure. Dans ce cas, on pose la **question** pendant la consultation, ou on chiffre le risque. Demande toujours l’avis du juriste.
@qcm Le dossier impose des pénalités de 2 k€ par jour, sans plafond. Que fais-tu d’abord ?
+ Je le signale au responsable de l’offre, pour poser la question avant la remise
- Je l’accepte, tout le monde fait pareil
- J’écris « pénalités refusées » dans l’offre
- J’ajoute 500 k€ au prix
why: Ce risque touche tout le projet, pas seulement ton lot. La décision se prend au-dessus de toi, et tôt.
@qcm Quel risque gardes-tu normalement ?
+ L’erreur dans ton propre métré
- Une pollution inconnue du terrain
- Un changement de réglementation après la signature
- Le retard du distributeur d’électricité
why: Tu es le seul à pouvoir l’éviter. Les trois autres se discutent, se partagent ou s’encadrent.
@dire La phrase pour l’entretien
« Je me demande qui peut agir sur le risque. Si c’est nous, on le garde et on le réduit. Si c’est le client, on en parle avant de signer, pas après. »

# m21 | Le mémoire technique et l’oral client | Faire gagner des points à ton étude | 0
## m21-1 | La note se gagne critère par critère | 8
@sit 91 à 89
Ton offre était 4 % plus chère. Elle a gagné quand même. L’écart s’est fait sur un sous-critère que les autres avaient traité en deux lignes : « facilité d’exploitation ».
@pas Comment on te note
Le règlement donne les critères et leur poids. Par exemple : technique 60 points, prix 40 points. Pour le prix, la formule la plus courante en France est simple :
= Note du prix = 40 × prix le plus bas ÷ ton prix
@num Ton prix : 2 100 k€. Le plus bas : 1 950 k€. Combien de points sur 40 ? | points | 37.1 | 0.5
hint: 40 × 1 950 ÷ 2 100.
sol: 37,1 points. Tu es presque 8 % plus cher, et tu ne perds que 2,9 points.
@idee Ce que cela change pour toi
Trois points de technique rattrapent ces 8 %. Trois points, c’est parfois **une page** bien écrite. Voilà pourquoi ton chapitre du mémoire compte autant que ton prix.
@pas Construire le mémoire à l’envers
1. Recopie la grille : chaque sous-critère devient un **titre** de ton chapitre.
2. Donne plus de place aux sous-critères qui pèsent lourd.
3. Dans chacun : ce que le client craint, ta réponse, ta preuve.
4. Fais-le noter par un collègue, avec la grille, avant la remise.
@sim enveloppes | Compose ton offre, puis ouvre les enveloppes
@piege Le mémoire du projet précédent
Le nom de l’ancien client en bas de page 12. Cela arrive, et tout le monde le voit.
@qcm Le sous-critère « maintenance » vaut 15 points sur 60. Ton chapitre lui consacre quatre lignes. Que fais-tu ?
+ Je lui donne un quart du chapitre, avec des preuves
- J’ajoute des photos de matériel
- Rien, la qualité compte plus que la longueur
- J’ajoute dix pages sur l’unifilaire, mon point fort
why: 15 sur 60, c’est un quart de la note technique. Le jury ne peut noter que ce qu’il lit.
@dire La phrase pour l’entretien
« J’écris le mémoire à partir de la grille de notation. Chaque sous-critère a son titre, sa réponse et sa preuve. Le jury ne doit rien avoir à chercher. »

## m21-2 | Une phrase qui rapporte des points | 7
@sit Deux phrases, deux notes
« Nous fournirons deux transformateurs conformes au CCTP. » Le jury soupire : tout le monde l’a écrit.

« Si un transformateur tombe un dimanche, la station continue seule, et votre astreinte peut attendre lundi. » Le jury lève la tête.
@idee Le client n’achète pas un transformateur
Il achète la fin d’une inquiétude : déborder, dépasser le budget, réveiller l’astreinte. L’équipement est ta preuve, pas ton message.
@pas La recette, en quatre temps
1. **L’inquiétude** : ce que le client craint.
2. **La réponse** : ce qui se passera, vu par lui.
3. **La preuve** : un chiffre, un schéma, un essai.
4. **L’effet** : ce que cela change pour ses équipes.
@ex Avant, après
| Avant | Après |
| Un groupe de 500 kVA sera installé | Une coupure de réseau n’interrompt pas le relevage plus d’une minute. Nous le prouvons par un essai en votre présence |
| Supervision redondante | Si un poste s’éteint, l’autre affiche la même chose. Votre opérateur ne perd ni alarme, ni historique |
| Départs débrochables | Un départ en panne se remplace en quelques minutes, sans couper le tableau |
@piege La promesse de trop
Chaque phrase du mémoire peut devenir une obligation du contrat. « Zéro panne » ne se tient pas. N’écris que ce que ton étude démontre et ce que ton prix contient.
@qcm Quelle phrase vaut le plus de points ?
+ « Un variateur en panne se remplace en moins d’une heure : les deux modèles utilisés sont en stock sur votre site »
- « Nos variateurs sont de grande marque »
- « Nous sommes leaders de la maintenance »
- « Les variateurs respecteront l’article 7.3 »
why: Elle répond à une inquiétude, avec un temps et une preuve. À condition que le stock soit bien dans ton prix.
@qcm Où mets-tu l’unifilaire dans le mémoire ?
+ Une version simplifiée dans le texte, le détail en annexe
- En première page, au format A0
- Nulle part, c’est trop technique
- À la place du texte
why: Un schéma simple prouve ton propos. Le détail rassure l’expert du jury, qui ira le chercher.
@dire La phrase pour l’entretien
« Je n’écris pas ce que nous fournissons. J’écris ce qui se passe chez le client le jour d’une panne, et je le prouve. »

## m21-3 | Défendre l’offre devant le client | 7
@sit Vingt minutes, cinq personnes
En face : le directeur, l’élu, l’exploitant, l’acheteur, et un expert qui n’a rien dit depuis le début. L’exploitant demande : « Et si votre automate tombe la nuit de Noël ? »
@idee Chacun écoute une chose différente
| Personne | Ce qu’elle veut entendre |
| L’élu | Pas de débordement, pas de mauvaise surprise |
| L’exploitant | Je pourrai dépanner facilement |
| L’acheteur | Le prix est complet, sans piège |
| L’expert | Ils savent de quoi ils parlent |
@pas Ta partie, en cinq minutes
1. Une phrase de résumé : ce que le client gagne.
2. Un schéma simple, et un seul.
3. Deux pannes, racontées comme un film : que se passe-t-il, minute par minute ?
4. Ce que tu attends de lui.
@ex La nuit de Noël
« L’automate du relevage s’arrête. Les pompes passent toutes seules sur leurs poires de niveau, à vitesse fixe. L’astreinte reçoit une alarme claire. Elle vient le matin, change une carte qui est dans votre armoire de rechange, recharge la sauvegarde, et repart. »

Trente secondes. Aucun mot compliqué. L’expert, lui, a tout reconnu.
@piege Promettre pour faire plaisir
« Oui, bien sûr, on peut ajouter ça. » Tu viens de donner de l’argent. Réponds : « C’est faisable. Je vous confirme le coût et le délai par écrit avant jeudi. »
@qcm Le client dit : « Vous êtes plus chers que les autres. » Que réponds-tu ?
+ Je montre ce que le prix contient, et ce que cela lui évite
- J’annonce une remise
- Je critique l’offre des concurrents
- Je dis que la qualité se paie
why: Tu ne connais pas les autres offres, et la remise n’est pas de ton ressort. Ramène la discussion au contenu et aux risques évités.
@qcm Une question te dépasse. Que fais-tu ?
+ Je le dis, et je m’engage sur une réponse écrite à une date précise
- J’improvise
- Je laisse le silence s’installer
- Je réponds à une autre question
why: L’expert verrait tout de suite l’improvisation. Une réponse datée te rend crédible.
@dire La phrase pour l’entretien
« Devant un client, je raconte une panne du début à la fin. C’est concret pour l’élu, utile pour l’exploitant, et l’expert vérifie que je maîtrise. »
`);
