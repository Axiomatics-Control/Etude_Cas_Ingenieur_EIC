/* Le parcours : onze étapes, de l'offre à l'entretien. Chaque étape suit le même déroulé.
lec : leçons dans l'ordre ; plus : leçons facultatives ; voir : exemple résolu sur le petit site des Aulnes ;
faire : exercices sur la grande station des Trois-Rives ; dire : questions d'entretien ; doc : document que l'on sait produire. */
window.ETAPES = [
{ id: 'e1', t: 'Le métier et la station', offre: 'Tenir le lot électricité et automatisme, en lien avec le procédé, le génie civil et les achats.', but: 'Tu comprends ce qu’on attend de toi, et tu lis une station sans te perdre.',
  savoir: ['Dire en une phrase à quoi sert ton poste', 'Suivre l’eau et les boues sur un schéma, et dire quoi secourir', 'Traiter une modification sans rien oublier'], doc: null,
  lec: ['m1-1', 'm1-2', 'm1-3', 'm2-1', 'm2-4'], plus: ['m2-2', 'm2-3'], dire: ['q36', 'q41', 'q37'], faire: ['e1-f-0', 'e1-f-1', 'e1-f-2', 'e1-f-3', 'e1-f-4'],
  en: [['Traitement des eaux usées', 'Wastewater treatment'], ['Pompe de relevage', 'Lift pump'], ['Données d’entrée', 'Input data'], ['Bon pour exécution', 'Approved for construction'], ['Modification', 'Change request']] },
{ id: 'e2', t: 'Le bilan de puissance et les sources', offre: 'Établir les bilans de puissance.', but: 'Tu pars d’une liste de moteurs et tu arrives au transformateur et au groupe.',
  savoir: ['Calculer P, Q et S ligne par ligne', 'Choisir un transformateur qui tient même en panne', 'Dimensionner le groupe électrogène'], doc: 'bilan',
  lec: ['m3-1', 'm3-2', 'm3-3', 'm4-3'], dire: ['q15', 'q16'], faire: ['cas-a-1', 'cas-a-2', 'cas-a-3', 'cas-a-4', 'cas-a-5', 'cas-a-p1'],
  en: [['Bilan de puissance', 'Load list, power balance'], ['Puissance apparente', 'Apparent power'], ['Groupe électrogène', 'Genset'], ['Réserve', 'Spare capacity'], ['Rendement', 'Efficiency']] },
{ id: 'e3', t: 'La haute tension et l’unifilaire', offre: 'Produire les schémas unifilaires HT et BT.', but: 'Tu dessines la distribution, du réseau public jusqu’aux départs, et tu justifies chaque appareil.',
  savoir: ['Choisir fusibles ou disjoncteur en tête', 'Dessiner un tableau à deux jeux de barres, avec secours', 'Spécifier un TGBT : tenue, forme, indice de protection'], doc: 'unifilaire',
  lec: ['m4-1', 'm4-2', 'm4-4', 'm5-1', 'm5-2', 'm5-3', 'm5-4'], dire: ['q17', 'q18', 'q44', 'q22'], faire: ['cas-b-0', 'cas-b-1', 'cas-b-p0', 'cas-c-1', 'cas-c-p0', 'cas-b-2', 'cas-b-4'],
  en: [['Schéma unifilaire', 'Single-line diagram'], ['Poste de livraison', 'Main substation'], ['Jeu de barres', 'Busbar'], ['Couplage', 'Bus coupler'], ['Sélectivité', 'Discrimination, selectivity']] },
{ id: 'e4', t: 'La protection des personnes', offre: 'Maîtriser les risques électriques.', but: 'Tu choisis un régime de neutre, tu le défends, et tu travailles sans danger.',
  savoir: ['Expliquer ce qui se passe quand une phase touche une carcasse', 'Choisir entre TT, TN-S et IT avec de vraies raisons', 'Consigner avant d’intervenir'], doc: null,
  lec: ['m6-1', 'm6-2', 'm6-3', 'm14-3'], dire: ['q19', 'q43'], faire: ['e4-f-0', 'e4-f-1', 'e4-f-2', 'e4-f-3', 'cas-b-p1'],
  en: [['Mise à la terre', 'Earthing'], ['Régime de neutre', 'Earthing system'], ['Différentiel', 'Residual current device (RCD)'], ['Consignation', 'Lockout, tagout'], ['Habilitation', 'Electrical authorisation']] },
{ id: 'e5', t: 'Les câbles et leurs chemins', offre: 'Rédiger les notes de calcul, définir les cheminements et contrôler la maquette 3D.', but: 'Tu choisis une section, tu prouves qu’elle est bonne, et tu trouves son passage.',
  savoir: ['Mener les quatre vérifications d’un câble', 'Régler le disjoncteur pour qu’il voie le défaut au bout', 'Contrôler un cheminement dans la maquette'], doc: 'ndc',
  lec: ['m7-1', 'm7-2', 'm7-3', 'm7-4', 'm7-5'], dire: ['q20', 'q21', 'q12', 'q47'], faire: ['cas-c-2', 'cas-c-3', 'cas-c-4', 'cas-c-5', 'cas-c-p1', 'cas-c-6', 'cas-d-1', 'cas-d-3'],
  en: [['Section', 'Cross-section'], ['Chute de tension', 'Voltage drop'], ['Courant admissible', 'Current-carrying capacity'], ['Chemin de câbles', 'Cable tray'], ['Note de calcul', 'Calculation note']] },
{ id: 'e6', t: 'Les moteurs et les variateurs', offre: 'Concevoir l’alimentation des équipements du procédé.', but: 'Tu choisis comment démarrer une machine, sans polluer le réseau.',
  savoir: ['Choisir le bon démarrage pour chaque machine', 'Lister ce qu’un variateur oblige à prévoir', 'Répondre à la question des condensateurs'], doc: null,
  lec: ['m8-1', 'm8-2', 'm8-3'], dire: ['q24', 'q23'], faire: ['e6-f-0', 'e6-f-1', 'e6-f-2', 'e6-f-3', 'cas-a-6'],
  en: [['Variateur de vitesse', 'Variable speed drive (VSD)'], ['Démarreur progressif', 'Soft starter'], ['Harmoniques', 'Harmonics'], ['Batterie de condensateurs', 'Capacitor bank'], ['Couple', 'Torque']] },
{ id: 'e7', t: 'Les signaux, les automates, la cybersécurité', offre: 'Définir l’architecture de contrôle-commande et les listes d’entrées-sorties, cybersécurité comprise.', but: 'Tu relies le terrain à l’automate, et tu fermes la porte aux intrus.',
  savoir: ['Compter les entrées-sorties avec la bonne réserve', 'Dessiner une architecture qui survit à une panne', 'Citer cinq mesures de cybersécurité concrètes'], doc: 'es',
  lec: ['m9-1', 'm9-2', 'm9-3', 'm10-1', 'm10-2', 'm10-3'], dire: ['q29', 'q26', 'q28', 'q27'], faire: ['cas-e-1', 'cas-e-2', 'cas-e-p0', 'cas-e-3', 'cas-e-p1', 'cas-e-p2', 'cas-e-5'],
  en: [['Entrées-sorties', 'Inputs/outputs (I/O)'], ['Automate', 'PLC'], ['Supervision', 'SCADA'], ['Accès distant', 'Remote access'], ['Pare-feu', 'Firewall']] },
{ id: 'e8', t: 'L’analyse fonctionnelle', offre: 'Rédiger les analyses fonctionnelles.', but: 'Tu écris ce que l’usine doit faire, y compris le jour où tout va mal.',
  savoir: ['Écrire une phrase que l’on peut tester', 'Prévoir les pannes de capteur et les coupures', 'Séparer séquence, régulation et sécurité'], doc: 'af',
  lec: ['m11-1', 'm11-2', 'm11-3'], dire: ['q25', 'q30', 'q32'], faire: ['e8-f-0', 'e8-f-1', 'cas-e-4'],
  en: [['Analyse fonctionnelle', 'Functional description'], ['Marche dégradée', 'Degraded mode'], ['Verrouillage', 'Interlock'], ['Consigne', 'Setpoint'], ['Alarme', 'Alarm']] },
{ id: 'e9', t: 'Les fournisseurs, le budget, le planning', offre: 'Rédiger les consultations, comparer les offres, suivre coûts et délais, aider au chiffrage.', but: 'Tu dis ce que tu veux, tu choisis avec des faits, et tu annonces l’arrivée.',
  savoir: ['Comparer trois offres sur la même base', 'Annoncer le coût final avant qu’il n’arrive', 'Réagir à un retard dans la journée'], doc: 'tbe',
  lec: ['m12-1', 'm12-2', 'm12-3', 'm13-1', 'm13-2', 'm13-3', 'm13-4'], dire: ['q33', 'q34', 'q35', 'q38', 'q48'], faire: ['cas-f-p0', 'cas-f-1', 'cas-f-2', 'cas-f-3', 'cas-g-1', 'cas-g-2', 'cas-g-3'],
  en: [['Appel d’offres', 'Call for tenders'], ['Offre', 'Bid, quotation'], ['Chemin critique', 'Critical path'], ['Dépassement', 'Overrun'], ['Avenant', 'Variation order']] },
{ id: 'e10', t: 'Les essais, le chantier, la réception', offre: 'Participer aux FAT, soutenir le chantier et les SAT.', but: 'Tu prouves que ça marche, et tu sais dire non quand il le faut.',
  savoir: ['Mener une FAT et classer les constats', 'Distinguer réserve et point bloquant', 'Accompagner le montage jusqu’à la réception'], doc: 'fat',
  lec: ['m14-1', 'm14-2', 'm14-4'], dire: ['q14', 'q40', 'q39', 'q49'], faire: ['cas-h-1', 'cas-h-p0', 'e10-f-0', 'cas-h-2'],
  en: [['Essais en usine', 'Factory acceptance test (FAT)'], ['Essais sur site', 'Site acceptance test (SAT)'], ['Liste des réserves', 'Punch list'], ['Mise en service', 'Commissioning'], ['Tel que construit', 'As-built']] },
{ id: 'e11', t: 'Convaincre en entretien', offre: 'Être retenu.', but: 'Tu racontes ton parcours, tu tiens face aux questions difficiles, en français et en anglais.',
  savoir: ['Te présenter en deux minutes', 'Raconter un projet avec des chiffres et ta part exacte', 'Répondre quand tu ne sais pas'], doc: null,
  lec: ['m15-1', 'm15-2', 'm15-3', 'm15-4', 'm15-5'], dire: ['q0', 'q1', 'q8', 'q3', 'q5', 'q7', 'q45'], faire: ['e11-f-0', 'e11-f-1', 'e11-f-2'],
  en: [['Expérience', 'Background, experience'], ['Je suis responsable de', 'I am in charge of'], ['Points forts', 'Strengths'], ['Disponible à partir de', 'Available from'], ['Prochaines étapes', 'Next steps']] }
];

// Exemples résolus : toujours le même petit site, le poste de relevage des Aulnes (fictif). [titre, ce que je fais, pourquoi]
window.VOIR = {
e1: { t: 'Les pompes passent de 30 à 37 kW', c: 'Aux Aulnes, trois pompes de relevage, dont deux en marche. Lundi, le mécanicien écrit : « Les pompes passent de 30 à 37 kW. Merci de mettre à jour. » Voici comment je traite ce message.', e: [
 ['Je pose mes questions avant de toucher à quoi que ce soit', '- La puissance est-elle définitive ?\n- Toujours deux pompes en marche au maximum ?\n- Les variateurs sont-ils déjà commandés ?\n\nRéponses : oui, oui, non.', 'Une modification traitée sur une donnée provisoire se traite deux fois.'],
 ['Je suis le courant, de l’amont vers l’aval', '| Où | Avant | Après |\n| Puissance absorbée, 2 pompes | 56,7 kW | 69,9 kW |\n| Courant d’un départ | 53 A | 66 A |\n| Transformateur de 160 kVA | Bon | À revérifier |\n| Groupe électrogène | Bon | À revérifier |', 'Suivre le courant dans l’ordre évite d’oublier un maillon.'],
 ['Je suis ensuite le signal', 'Le nombre d’entrées-sorties ne change pas. En revanche, le calibre du variateur, ses réglages et les seuils d’alarme de courant changent.', 'On pense toujours au câble. On oublie souvent l’automate et l’analyse fonctionnelle.'],
 ['Je traduis en documents', '| Document | Action |\n| Bilan de puissance | Nouvel indice |\n| Note de calcul des départs | À refaire |\n| Spécification des variateurs | À corriger avant envoi |\n| Carnet de câbles | Section à vérifier |\n| Analyse fonctionnelle | Seuils à mettre à jour |', 'Tant que le document n’a pas changé d’indice, la modification n’existe pas pour les autres.'],
 ['J’écris ma réponse', '« Bien reçu. La modification touche le bilan, trois départs et la spécification des variateurs. Rien n’est commandé, donc pas de surcoût d’avenant. Je t’envoie le nouveau bilan mercredi et je confirme le transformateur le même jour. »', 'Court, daté, avec la conséquence. C’est ce qu’un chef de projet attend de toi.']] },
e2: { t: 'Le bilan des Aulnes, de la liste au transformateur', c: 'Deux pompes de 37 kW en marche (rendement 0,90, charge 0,85, cos φ 0,95), un dégrilleur de 4 kW, un ventilateur de 11 kW, le bâtiment (15 kW) et le contrôle-commande (3 kW).', e: [
 ['Je ne garde que ce qui marche en même temps', 'Trois pompes installées, mais **deux** en marche. Deux ventilateurs installés, mais **un** en marche.', 'Compter la machine de secours gonfle le bilan, et le prix du transformateur.'],
 ['Je calcule la puissance prise au réseau, ligne par ligne', '= P = en service × Pn × charge ÷ rendement\n= Pompes : 2 × 37 × 0,85 ÷ 0,90 = 69,9 kW\n\n| Ligne | P (kW) | Q (kvar) |\n| Pompes | 69,9 | 23,0 |\n| Dégrilleur | 3,4 | 2,7 |\n| Ventilateur | 10,0 | 6,5 |\n| Bâtiment | 9,0 | 4,4 |\n| Contrôle-commande | 2,4 | 1,2 |\n| **Total** | **94,7** | **37,7** |', 'On divise par le rendement : le réseau fournit aussi les pertes.'],
 ['J’additionne P et Q séparément, puis je calcule S', '= S = √(94,7² + 37,7²) = 101,9 kVA', 'Additionner directement les kVA donne un chiffre trop grand : les courants ne sont pas tous en phase.'],
 ['J’ajoute la réserve et je choisis', '= 101,9 × 1,20 = 122 kVA\n\nTransformateur normalisé juste au-dessus : **160 kVA**, chargé à 64 % aujourd’hui.', 'On choisit dans la gamme du constructeur, jamais « 122 kVA ».'],
 ['Je refais le compte pour le groupe', 'Vital : les deux pompes, le dégrilleur, un quart du bâtiment, le contrôle-commande. Le ventilateur attend.\n= S secourue = 82,8 kVA, et 99,4 kVA avec 20 %\n\nGroupe de **125 kVA**. Je fais confirmer par le constructeur, car la charge est faite surtout de variateurs.', 'Le groupe reprend ce qui évite le débordement, pas tout le site.']] },
e3: { t: 'L’unifilaire des Aulnes', c: 'Le bilan donne un transformateur de 160 kVA en 20 kV et un groupe de 125 kVA. Je dessine la distribution.', e: [
 ['Je choisis la protection en tête', '= IB = 160 ÷ (√3 × 20) = 4,6 A\n\nUn seul transformateur et moins de 45 A : les **fusibles** sont admis. Je prends un interrupteur-fusible.', 'La règle tient en deux questions : combien de transformateurs, et combien d’ampères ?'],
 ['Je calcule le courant côté basse tension', '= In = 160 000 ÷ (√3 × 400) = 231 A\n\nDisjoncteur d’arrivée de 250 A, réglable.', 'C’est ce courant qui fixe l’arrivée et le jeu de barres.'],
 ['Je calcule le court-circuit au tableau', '= Z transformateur (ucc 4 %) = 0,04 × 400² ÷ 160 000 = 40 mΩ\n= Z réseau (250 MVA) = 0,64 mΩ\n= Icc = 420 ÷ (√3 × 0,04064) = 5,97 kA\n\nJe demande un tableau qui tient au moins 10 kA.', 'Le tableau doit survivre au pire défaut, juste à ses bornes.'],
 ['Je place le secours', 'Un **inverseur** réseau / groupe, verrouillé, alimente une barre secourue : pompes, dégrilleur, contrôle-commande. Le ventilateur reste sur la barre normale.', 'Le verrouillage empêche le groupe de se retrouver en parallèle avec le réseau.'],
 ['Je relis mon dessin en cassant quelque chose', '- Le réseau tombe : le groupe reprend les pompes.\n- Une pompe tombe : la troisième démarre.\n- Le transformateur tombe : le groupe tient, le temps de réparer. **Je l’écris et je le fais valider par le client.**', 'Un unifilaire se vérifie par les pannes. C’est aussi la meilleure façon de le présenter en entretien.']] },
e4: { t: 'Une phase touche la carcasse d’une pompe', c: 'Aux Aulnes, le site est en TN-S. La pompe de 37 kW est à 90 m, avec un câble de 16 mm² et un PE de 16 mm². Que se passe-t-il ?', e: [
 ['Je cherche la tension de la carcasse', '= Uc = 0,8 × 230 × 1 ÷ (1 + 1) = 92 V\n\nPhase et PE ont la même section : la tension se partage en deux.', '92 V dépassent la limite usuelle de 50 V. Il faut couper, et vite.'],
 ['Je cherche le courant de défaut', '= If = 0,8 × 230 × 16 ÷ (0,023 × 2 × 90) = 711 A', 'En TN, le défaut est un vrai court-circuit : il revient par le PE.'],
 ['Je compare au réglage du disjoncteur', 'Magnétique réglé à 350 A, soit 402 A avec la tolérance de 15 %.\n= 711 A > 402 A : il déclenche', 'Si le courant était plus faible que le réglage, la carcasse resterait dangereuse.'],
 ['Je vérifie le cas du groupe électrogène', 'Le groupe fournit beaucoup moins de courant de court-circuit. Je refais le calcul avec ses données. Si le magnétique ne voit plus le défaut, j’ajoute un différentiel compatible avec le variateur.', 'Une protection bonne sur le réseau peut devenir aveugle sur groupe.'],
 ['Je conclus en une phrase', '« En TN-S, le défaut est coupé par le magnétique, à condition que la longueur et le réglage le permettent. Je le vérifie sur réseau et sur groupe. »', 'C’est la phrase à savoir dire sans réfléchir.']] },
e5: { t: 'Le câble de la pompe de 37 kW', c: 'Variateur au tableau, câble cuivre PR de 90 m sur chemin perforé. 40 °C et trois circuits côte à côte.', e: [
 ['Je calcule le courant, puis je règle', '= IB = 37 000 ÷ 0,90 ÷ (√3 × 400 × 0,90) = 66 A\n\nRéglage du disjoncteur : **70 A**.', 'Le réglage passe toujours au-dessus de IB, jamais en dessous.'],
 ['Examen 1 : est-ce qu’il chauffe ?', 'Facteurs : 0,91 pour 40 °C, 0,82 pour trois circuits.\n= 16 mm² : 100 × 0,91 × 0,82 = 74,6 A ≥ 70 A', 'La valeur du tableau n’est vraie que dans des conditions idéales. On la corrige.'],
 ['Examen 2 : que reste-t-il au bout ?', '= ΔU = √3 × 66 × 90 × (0,023 ÷ 16 × 0,95 + 0,00008 × 0,31) = 14,3 V\n= 14,3 ÷ 400 = 3,6 %\n\nLimite usuelle pour un poste privé : 8 %. C’est bon.', 'Un moteur mal alimenté force, chauffe et vieillit.'],
 ['Examen 3 : survit-il au court-circuit ?', '= k²S² = 143² × 16² = 5 235 000 A²s\n= Énergie du défaut : 5 970² × 0,02 = 713 000 A²s\n\nLarge.', 'Le câble doit tenir le temps que le disjoncteur coupe.'],
 ['Examen 4 : le disjoncteur voit-il le défaut au bout ?', 'Avec un magnétique à 800 A :\n= Lmax = 0,8 × 230 × 16 ÷ (0,023 × 2 × 920) = 70 m, pour 90 m. **Refusé.**\n\nAvec un magnétique à 350 A :\n= Lmax = 2 944 ÷ (0,046 × 402,5) = 159 m. **Accepté.**', 'C’est l’examen que l’on oublie. Le variateur aide : il n’a pas de pointe de démarrage, donc on peut régler bas.'],
 ['Je conclus', '**16 mm², disjoncteur réglé à 70 A, magnétique à 350 A.** Je refais le calcul sur groupe avant de figer.', 'Une section sans ses réglages n’est pas une réponse complète.']] },
e6: { t: 'Faut-il un variateur sur les pompes des Aulnes ?', c: 'Trois pompes de 37 kW. L’arrivée d’eau varie du simple au triple dans la journée.', e: [
 ['Je pars du besoin, pas de l’appareil', 'Le débit varie beaucoup. En tout ou rien, les pompes démarreraient sans arrêt et donneraient des coups de bélier. Le **variateur** se justifie.', 'Pour une machine à débit fixe, un démarreur progressif aurait suffi.'],
 ['Je dis la vérité sur le gain', '= À 40 Hz : 0,8³ = 51 % de la puissance, en théorie\n\nMais une pompe de relevage monte l’eau d’une hauteur fixe. Le gain réel sera **plus faible**.', 'Répéter « 50 % d’économie » sans cette nuance montre qu’on ne connaît pas les pompes.'],
 ['Je liste ce que le variateur m’oblige à prévoir', '- Câble moteur blindé, le plus court possible.\n- Chaleur : 3 % de 37 kW, soit 1,1 kW par appareil et **2,2 kW** pour les deux en marche.\n- Vitesse minimale, pour refroidir le moteur.\n- Différentiel compatible, s’il y en a un.', 'Chaque ligne devient une exigence dans la spécification.'],
 ['Je regarde ce que je renvoie sur le réseau', '= Part des variateurs : 69,9 ÷ 94,7 = 74 % de la puissance\n\nC’est énorme pour un transformateur de 160 kVA. Je demande une simulation d’harmoniques au constructeur, ou des variateurs à faible taux.', 'Plus les variateurs pèsent dans le bilan, plus ils déforment la tension des autres.'],
 ['Je réponds sur les condensateurs', 'Non. Le cos φ est déjà de 0,93, et des condensateurs seuls risquent la résonance.', 'La bonne réponse commence par le besoin, puis par le risque.']] },
e7: { t: 'Les signaux des Aulnes', c: 'Trois pompes sur variateur en réseau, un dégrilleur et deux ventilateurs directs, cinq poires de niveau, six contacts divers, trois mesures.', e: [
 ['Je pose un modèle par type d’équipement', '| Équipement | DI | DO |\n| Moteur sur variateur | 2 | 1 |\n| Moteur direct | 3 | 1 |\n\nLe reste passe par le réseau du variateur.', 'Sans modèle, deux personnes comptent deux totaux différents.'],
 ['Je compte', '= DI : 3 × 2 + 3 × 3 + 5 + 6 = 26\n= DO : 3 + 3 = 6\n= AI : 3', 'On part toujours de la liste des équipements et du P&ID, jamais de mémoire.'],
 ['J’ajoute la réserve, type par type', '= DI : 26 × 1,2 = 31,2, donc 32 voies : 2 cartes de 16\n= DO : 7,2, donc 8 voies\n= AI : 3,6, donc 4 voies', 'Une réserve globale ne sert à rien si elle est toute sur les mauvaises cartes.'],
 ['Je convertis un niveau en courant', 'Radar 0-5 m, démarrage à 2,10 m :\n= 4 + 16 × 2,10 ÷ 5 = 10,7 mA', 'Un signal sous 3,6 mA n’est pas un niveau bas : c’est une panne.'],
 ['Je répartis pour survivre à une panne', 'Les trois pompes sur **deux cartes différentes**. Les poires câblées indépendamment du radar. L’automate sur onduleur.', 'Si une carte meurt, il reste une pompe.'],
 ['Je ferme la porte', 'Accès distant **coupé par défaut**, ouvert à la demande, avec un compte nominatif et un journal. Une sauvegarde du programme, restaurée pour de vrai en FAT.', 'Un petit poste isolé est une porte d’entrée comme une autre.']] },
e8: { t: 'Du « ça marche tout seul » à une phrase que l’on peut tester', c: 'Le client écrit : « Le dégrilleur nettoie la grille automatiquement quand elle est encrassée. » Je transforme cette phrase en analyse fonctionnelle.', e: [
 ['Je traque les mots flous', '« Automatiquement » : dans quel mode ? « Encrassée » : mesurée comment ? « Nettoie » : combien de temps ?', 'Un mot flou devient une discussion en FAT.'],
 ['J’écris la marche normale avec des chiffres', '« En mode Auto, le dégrilleur démarre quand l’écart de niveau LDT-101 dépasse **15 cm pendant 5 s**, ou **30 min** après le dernier cycle. Il s’arrête après **deux tours**. »', 'Une grandeur, un seuil, un temps : le testeur sait quoi faire.'],
 ['J’écris les sécurités', '« Un couple trop fort arrête le dégrilleur par **câblage**, dans tous les modes. Le réarmement se fait sur place. »', 'Une sécurité ne dépend jamais du programme seul.'],
 ['J’écris le jour où le capteur meurt', '« Si LDT-101 sort de sa plage pendant 5 s : alarme, et un cycle toutes les **10 min**. »', 'Le système continue, moins bien, mais il continue. C’est cela, une marche dégradée.'],
 ['J’écris l’alarme avec son geste', '| Alarme | Ce que fait l’opérateur |\n| Couple fort | Consigner, retirer l’objet coincé, réarmer |\n| Mesure en défaut | Nettoyer le capteur sous 24 h |', 'Une alarme sans geste associé finit par être ignorée.'],
 ['Je relis en jouant le testeur', 'Je lis chaque phrase et je me demande : « Comment je vérifie ça en FAT ? » Si je ne sais pas répondre, je la réécris.', 'C’est la meilleure définition d’une bonne analyse fonctionnelle.']] },
e9: { t: 'Trois offres pour l’armoire des variateurs', c: 'Demandé : armoire ventilée, FAT incluse, 12 semaines. Une semaine de retard coûte 1 k€.\n\nOffre A : 42 k€, 10 semaines, sans ventilation ni FAT. Offre B : 47 k€, 12 semaines, conforme. Offre C : 44 k€, 16 semaines, sans FAT.', e: [
 ['Je regarde la conformité avant le prix', 'A n’a pas de ventilation : elle ne répond pas à la demande **en l’état**. B est conforme. C est conforme, sauf la FAT.', 'Comparer des prix pour des choses différentes ne veut rien dire.'],
 ['Je pose les mêmes questions à tous', 'A chiffre la ventilation à 3,8 k€ et la FAT à 1,5 k€. C chiffre la FAT à 1,5 k€.', 'Des questions identiques, par écrit : c’est équitable, et cela se défend.'],
 ['Je remets les prix au même niveau', '= A : 42 + 3,8 + 1,5 = 47,3 k€\n= B : 47 k€\n= C : 44 + 1,5 + 4 × 1 = 49,5 k€', 'La moins chère au départ ne l’est plus. Cela arrive très souvent.'],
 ['Je recommande, par écrit', '« Je recommande l’offre B : conforme, dans les délais, 47,0 k€ en coût complet contre 47,3 et 49,5 k€. J’attends ton accord pour commander jeudi. »', 'Une recommandation tient en trois lignes, avec une décision à prendre et une date.'],
 ['Deux mois plus tard, j’annonce l’arrivée', 'Budget : 60 k€. Commandé : 47. Avenant : 1,8. Reste à faire : 12,5.\n= Coût final = 47 + 1,8 + 12,5 = 61,3 k€, soit 1,3 k€ de trop\n\nJe le dis **maintenant**, avec une proposition.', 'On ne regarde pas ce qui est dépensé, mais où l’on va finir.']] },
e10: { t: 'La FAT de l’armoire des Aulnes', c: 'Je suis chez le tableautier, avec la procédure approuvée. Quatre constats.', e: [
 ['Je vérifie d’abord que je peux essayer', 'Plans au bon indice, procédure signée, appareils de mesure étalonnés, personnes habilitées.', 'Un essai mené sur un mauvais plan ne prouve rien.'],
 ['Constat 1 : l’alarme du ventilateur n’arrive pas', 'Un fil oublié. Corrigé sur place, **réessayé devant moi**. Réserve levée, écrite au procès-verbal.', 'Corrigé sans nouvel essai, cela reste un défaut.'],
 ['Constat 2 : après une coupure, les deux pompes redémarrent ensemble', 'La spécification demande un redémarrage décalé, pour ne pas étouffer le groupe. **Point bloquant.** Pas d’expédition avant correction et nouvel essai.', 'Bloquant veut dire : le défaut empêche la fonction, ou met quelqu’un en danger.'],
 ['Constat 3 : deux étiquettes fausses', 'Réserve mineure, à corriger avant expédition. Une photo suffit comme preuve.', 'Tout noter, mais ne pas tout bloquer : c’est ce qui te rend crédible.'],
 ['Constat 4 : pas de preuve de tenue au court-circuit', '**Bloquant.** Le fournisseur envoie les documents de vérification selon l’IEC 61439.', 'Une armoire peut très bien fonctionner et ne pas être conforme.'],
 ['Je signe ce que j’ai vu, rien de plus', 'Procès-verbal : essais faits, deux points bloquants, une réserve mineure, date du nouvel essai. En SAT, je referai ce qui dépend du site : vrais câbles, sens de rotation, réseau, groupe.', 'Ta signature engage. Elle porte sur des faits.']] },
e11: { t: 'D’une réponse plate à une réponse qui décroche le poste', c: 'Question : « Racontez un projet dont vous êtes fier. » Première réponse, trop vague : « J’ai travaillé sur un poste de relevage, on a fait l’électricité et l’automatisme, ça s’est bien passé. »', e: [
 ['Je plante le décor en quinze secondes', '« Un poste de relevage, trois pompes de 37 kW, à remettre en service avant l’hiver. »', 'Une taille et un enjeu. Rien de plus.'],
 ['Je dis ma part, exactement', '« J’avais l’étude électrique et l’analyse fonctionnelle. La pose était confiée à un installateur. »', 'Dire ce que tu n’as pas fait te rend crédible pour tout le reste.'],
 ['Je raconte trois actions, avec un choix', '« J’ai refait le bilan : 102 kVA. J’ai choisi 160 kVA pour garder une réserve. Et j’ai baissé le réglage magnétique, parce que le disjoncteur ne voyait pas un défaut au bout du câble. »', 'Le choix expliqué montre que tu penses. C’est là que le recruteur prend des notes.'],
 ['Je finis par un résultat et une leçon', '« Livré à la date prévue. Depuis, je vérifie toujours la longueur protégée avant la chute de tension. »', 'La leçon prouve que tu progresses.'],
 ['Je me prépare à la relance', '« Et si le groupe avait été trop petit ? » J’ai ma réponse prête : j’aurais décalé les démarrages, puis limité le nombre de pompes.', 'Une bonne histoire attire une question. Prépare-la, c’est ton terrain.']] }
};

// Exercices et questions de validation propres au parcours. Même format que les cours.
window.PARC_TXT = String.raw`
# parcours | Parcours | Exercices du parcours | 0
## e1-f | Le métier et la station | 20
@libre Trois-Rives : le client ajoute une quatrième pompe de relevage de 45 kW. Liste tout ce que cela change dans tes documents.
modele: Bilan de puissance : une machine installée de plus, en marche ou en secours, à préciser. Unifilaire et TGBT : un départ de plus, à prendre sur la réserve. Variateur et sa spécification. Câble et chemin de câbles. Groupe électrogène, si la pompe est vitale. Entrées-sorties et armoire automate. Analyse fonctionnelle : permutation à quatre pompes, nombre maximal en marche. Supervision et alarmes. Réservation au génie civil. Budget et planning. Je demande d’abord : combien de pompes en marche ensemble ?
@num Si cette pompe marche en plus des autres (45 kW, charge 0,85, rendement 0,91), de combien le bilan augmente-t-il ? | kW | 42.0 | 1.5
hint: P = Pn × charge ÷ rendement.
sol: 45 × 0,85 ÷ 0,91 = 42,0 kW.
@qcm Coupure de réseau, il pleut fort. Quelle machine le groupe doit-il reprendre en premier ?
+ Les pompes de relevage
- Les centrifugeuses à boues
- Les ventilateurs de désodorisation
- L’eau industrielle
why: Sans relevage, le réseau d’eaux usées déborde en quelques minutes. Les boues peuvent attendre quelques heures.
@libre Le procédé t’envoie une liste de moteurs incomplète. Écris cinq questions à lui poser avant de commencer ton bilan.
modele: Combien de machines marchent en même temps, et lesquelles sont en secours ? Quelle est la puissance réellement absorbée au point de fonctionnement ? Quelles machines ont un débit variable ? Que doit-on garder en marche si le réseau tombe, et combien de temps ? Quelles puissances sont provisoires, et quand seront-elles figées ?
@libre Explique ton futur poste à quelqu’un qui n’est pas du métier, en quatre phrases.
modele: Une usine qui traite l’eau a besoin d’électricité, de capteurs et d’automates. Je décide de quoi elle a besoin et je l’écris assez précisément pour que des entreprises le fabriquent. Je choisis ces entreprises, puis je vérifie leur travail. À la fin, je prouve que l’usine marche, même le jour d’une panne.
## e1-t | Valider | 5
@qcm Un plan est « bon pour exécution ». Que peut faire le chantier ?
+ Construire avec
- En discuter seulement
- Attendre l’accord du client
- Le considérer comme conforme à la réalité
why: Le plan conforme à la réalité s’appelle « tel que construit ». Il vient après.
@qcm Tu n’as pas la puissance définitive d’une centrifugeuse. Que fais-tu ?
+ Je prends une hypothèse écrite, avec un responsable et une date
- J’attends
- Je mets zéro et je préviens plus tard
- Je prends la plus grosse du catalogue, sans rien dire
why: Une hypothèse visible fait avancer tout le monde. Une hypothèse cachée devient une erreur.
@qcm Quel est, en général, le plus gros consommateur d’une station à boues activées ?
+ L’aération des bassins
- L’éclairage
- Le dégrillage
- Le contrôle-commande
why: Les surpresseurs apportent l’oxygène aux bactéries, jour et nuit.
## e2-t | Valider | 5
@num Trois pompes de 22 kW installées, deux en marche, charge 0,80, rendement 0,88. Puissance absorbée totale ? | kW | 40.0 | 1
hint: Seules les machines en marche comptent.
sol: 2 × 22 × 0,80 ÷ 0,88 = 40,0 kW.
@num Une station prend P = 300 kW et Q = 160 kvar. Quelle est sa puissance apparente ? | kVA | 340 | 1
hint: Racine de la somme des carrés.
sol: √(300² + 160²) = 340 kVA.
@qcm Le besoin est de 900 kVA, réserve comprise, et rien ne doit s’arrêter si un transformateur tombe. Que choisis-tu ?
+ 2 × 1 000 kVA
- 2 × 500 kVA
- 1 × 1 000 kVA
- 1 × 1 250 kVA
why: Un seul des deux doit tout porter. 2 × 500 kVA suffisent en marche normale, mais pas le jour de la panne.
@qcm Pourquoi divise-t-on par le rendement ?
+ Parce que le réseau fournit aussi les pertes du moteur
- Pour garder une réserve
- Pour passer des kW aux kVA
- Parce que la plaque du moteur est fausse
why: La plaque donne la puissance à l’arbre. Le réseau fournit davantage.
## e3-t | Valider | 5
@num Un transformateur de 630 kVA en 20 kV. Quel est son courant côté haute tension ? | A | 18.2 | 1.5
hint: I = S ÷ (√3 × U).
sol: 630 ÷ (1,732 × 20) = 18,2 A.
@qcm Poste avec deux transformateurs de 400 kVA. Que mets-tu en protection générale ?
+ Un disjoncteur, car il y a plusieurs transformateurs
- Des fusibles, car IB est inférieur à 45 A
- Rien, chaque transformateur a la sienne
- Un simple interrupteur
why: IB vaut 23 A, mais la présence de deux transformateurs impose déjà le disjoncteur.
@qcm Le couplage du TGBT est fermé par erreur, avec les deux transformateurs en service. Quel est le danger ?
+ Le court-circuit dépasse ce que le tableau supporte
- La tension double
- Le groupe démarre
- Le facteur de puissance baisse
why: Deux sources en parallèle : le courant de court-circuit double presque. D’où le verrouillage.
@qcm Un défaut sur un départ fait tomber tout le tableau. Qu’est-ce qui a manqué ?
+ La sélectivité
- Le pouvoir de coupure
- La mise à la terre
- La réserve
why: Avec une bonne sélectivité, seul l’appareil le plus proche du défaut s’ouvre.
## e4-f | La protection des personnes | 20
@num Trois-Rives, départ du surpresseur : phase 185 mm², PE 95 mm². Quelle est la tension de la carcasse pendant un défaut ? | V | 121.6 | 2
hint: Uc = 0,8 × 230 × m ÷ (1 + m), avec m = section de phase ÷ section du PE.
sol: m = 1,947. 184 × 1,947 ÷ 2,947 = 121,6 V. Bien au-dessus de 50 V : la coupure doit être sûre.
@num Un local isolé du site est en TT, avec une prise de terre de 15 Ω. Quelle est la sensibilité maximale du différentiel ? | A | 3.33 | 2
hint: RA × IΔn ≤ 50 V.
sol: 50 ÷ 15 = 3,33 A. On prend la valeur normalisée en dessous : 3 A, ou bien moins si le local le demande.
@qcm Le réseau tombe, la station passe sur groupe. Que devient ton schéma TN-S ?
+ Il ne tient que si le neutre du groupe est relié à la terre
- Rien ne change jamais
- Il devient IT sans conséquence
- Il n’y a plus besoin de PE
why: Sans neutre à la terre côté groupe, le courant de défaut n’a plus son chemin de retour. C’est un oubli classique.
@libre Le client te dit : « Mettez de l’IT partout, comme ça rien ne s’arrête. » Que lui réponds-tu ?
modele: Je comprends l’objectif : ne pas s’arrêter. L’IT évite la coupure au premier défaut, c’est vrai. Mais il faut alors le chercher tout de suite, avec une équipe formée, car le deuxième défaut coupe tout. Avez-vous quelqu’un sur place la nuit ? Sinon, je propose du TN-S, avec des machines en double : si une pompe s’arrête, l’autre prend le relais. On garde la continuité, et l’exploitation reste simple. S’il existe un départ vraiment vital, on peut en discuter séparément.
## e4-t | Valider | 5
@qcm Dans quel schéma un différentiel est-il indispensable pour couper un défaut à la masse ?
+ TT
- TN-S
- TN-C
- Aucun
why: En TT, le courant traverse deux prises de terre. Il est trop faible pour un disjoncteur classique.
@qcm Avant de toucher un bornier, dans quel ordre fais-tu les choses ?
+ Séparer, condamner, identifier, vérifier l’absence de tension
- Vérifier l’absence de tension, séparer, condamner
- Condamner, puis toucher rapidement
- Prévenir le chef, puis ouvrir l’armoire
why: On vérifie l’absence de tension en dernier, juste avant de travailler, une fois l’appareil condamné.
@qcm Pourquoi évite-t-on le TN-C dans une usine pleine de variateurs et d’automates ?
+ Le courant de neutre circule dans le conducteur de protection et perturbe l’électronique
- Il coûte plus cher
- Il est interdit partout
- Il ne protège pas les personnes
why: Neutre et protection partagent le même conducteur : les masses ne sont plus tranquilles.
## e5-t | Valider | 5
@num Moteur de 55 kW sur variateur, rendement 0,92, cos φ d’entrée 0,90, 400 V. Quel est le courant IB ? | A | 95.9 | 1.5
hint: P ÷ rendement ÷ (√3 × U × cos φ).
sol: 55 000 ÷ 0,92 ÷ (1,732 × 400 × 0,90) = 95,9 A.
@num Un câble admet 158 A au tableau. Facteurs : 0,91 et 0,77. Que vaut son courant admissible réel ? | A | 110.7 | 1
hint: On multiplie.
sol: 158 × 0,91 × 0,77 = 110,7 A.
@qcm Section correcte, chute de tension correcte, mais la longueur protégée est trop courte. Quelle est la solution la moins chère ?
+ Baisser le réglage magnétique, si la machine le permet
- Doubler la section
- Rapprocher le moteur
- Ajouter un condensateur
why: Avec un variateur, il n’y a pas de pointe de démarrage. Baisser le réglage ne coûte rien.
@qcm Que vérifies-tu en premier dans la maquette pour un gros câble ?
+ Le rayon de courbure et la place pour le tirer
- Sa couleur
- Le nom du fabricant
- La marque du chemin de câbles
why: Un gros câble ne plie pas à angle droit. Si la place manque, on le découvre sur le chantier.
## e6-f | Les moteurs et les variateurs | 20
@num Une pompe de recirculation absorbe 26,7 kW à 50 Hz. Pertes de charge seules, pas de hauteur à vaincre. Combien à 40 Hz ? | kW | 13.7 | 2
hint: La puissance suit le cube de la vitesse.
sol: 26,7 × 0,8³ = 13,7 kW. Avec une hauteur à vaincre, le gain serait plus faible.
@num Aux Trois-Rives, les variateurs en marche prennent 795 kW. S’ils perdent 3 % en chaleur, quelle puissance le local doit-il évacuer ? | kW | 23.9 | 2
hint: 3 % de 795.
sol: 795 × 0,03 = 23,9 kW. C’est un vrai sujet de climatisation, à donner tôt au lot concerné.
@qcm Quelle machine garde un démarreur progressif plutôt qu’un variateur ?
+ Une pompe à débit fixe qui craint les coups de bélier
- Un surpresseur d’air réglé sur l’oxygène
- Une pompe de relevage à débit très variable
- Une pompe doseuse
why: Si le débit ne varie pas, le variateur ne sert qu’au démarrage. Le démarreur progressif suffit.
@num On te propose 200 kvar de condensateurs, avec un court-circuit de 20 200 kVA au tableau. Quel est le rang de résonance ? | — | 10.05 | 2
hint: √(Scc ÷ Qc).
sol: √(20 200 ÷ 200) = 10,05. Trop près du rang 11, que produisent les variateurs. Refusé sans selfs.
## e6-t | Valider | 5
@qcm Un moteur ventilé par son propre arbre tourne longtemps à 15 Hz. Quel est le risque ?
+ Il chauffe, car son ventilateur tourne trop lentement
- Il tombe en survitesse
- Il consomme plus qu’à 50 Hz
- Rien
why: On prévoit une vitesse minimale, ou une ventilation séparée.
@num Un ventilateur prend 40 kW à pleine vitesse. Combien prend-il en théorie à 60 % de vitesse ? | kW | 8.64 | 2
hint: Cube de la vitesse.
sol: 40 × 0,6³ = 8,6 kW.
@qcm Le client veut des condensateurs « pour éviter les pénalités ». Quelle est ta première question ?
+ Quel est le besoin réel, et quelle part de la charge passe par des variateurs ?
- Quelle marque préférez-vous ?
- Combien de place y a-t-il dans le local ?
- Faut-il doubler la batterie ?
why: Le besoin d’abord, le risque de résonance ensuite.
## e7-t | Valider | 5
@num Radar 0-8 m. Le signal vaut 12 mA. Quel est le niveau ? | m | 4 | 1
hint: (12 − 4) ÷ 16 × étendue.
sol: 8 ÷ 16 × 8 = 4 m.
@num Il faut 53 entrées tout ou rien, avec 20 % de réserve. Combien de cartes de 16 ? | cartes | 4 | 0
hint: 53 × 1,2, puis on arrondit au-dessus.
sol: 63,6 voies, donc 64 : 4 cartes, pleines.
@qcm Le serveur de supervision tombe. Que doit faire l’usine ?
+ Continuer seule, pilotée par ses automates
- S’arrêter en sécurité
- Passer en manuel partout
- Basculer sur le groupe
why: La supervision montre et enregistre. Elle ne doit pas être nécessaire à la marche.
@qcm Un fournisseur demande un accès distant permanent « pour mieux vous aider ». Que réponds-tu ?
+ Accès fermé par défaut, ouvert à la demande, nominatif et enregistré
- D’accord, avec un bon mot de passe
- Non, jamais aucun accès
- D’accord, si c’est écrit au contrat
why: Un accès permanent est une porte ouverte en permanence, chez toi et chez lui.
## e8-f | L’analyse fonctionnelle | 15
@libre Réécris cette phrase pour qu’on puisse la tester : « Si l’air manque dans le bassin, les surpresseurs accélèrent. »
modele: En mode Auto, le régulateur maintient l’oxygène dissous AT-201 à la consigne de 2,0 mg/L, réglable de 1 à 3. Il agit sur la vitesse des surpresseurs, entre 25 et 50 Hz. Si la vitesse reste au maximum pendant 5 min et que la mesure est sous 1,5 mg/L, un surpresseur de plus démarre. Si AT-201 sort de sa plage pendant 5 s : alarme, et vitesse fixe de 40 Hz.
@qcm Le courant revient après une coupure. Quelle phrase mets-tu dans l’analyse ?
+ Les machines redémarrent une par une, dans un ordre et avec un délai écrits
- Tout redémarre dès le retour de la tension
- L’opérateur relance chaque machine à la main
- Le système revient à la normale
why: Un redémarrage général étouffe le groupe et fait chuter la tension. L’ordre et le délai s’écrivent.
## e8-t | Valider | 5
@qcm Quelle phrase est testable ?
+ La pompe s’arrête si le niveau passe sous 0,60 m pendant 3 s
- La pompe s’arrête quand la bâche est vide
- La pompe s’arrête en cas de problème
- La pompe est protégée contre la marche à sec
why: Une grandeur, un seuil, un temps. Les autres laissent deviner.
@qcm Quel arrêt ne doit pas dépendre uniquement du programme ?
+ La protection contre la marche à sec d’une pompe
- La fin d’un lavage de filtre
- L’arrêt d’une pompe en fin de cycle
- Le changement de recette
why: Une sécurité se câble : elle marche même si l’automate est arrêté.
@qcm Où écris-tu ce que l’opérateur doit faire quand une alarme sonne ?
+ Dans l’analyse fonctionnelle, à côté de l’alarme
- Nulle part, il connaît son métier
- Dans le programme, en commentaire
- Dans le devis
why: Une alarme sans action associée n’aide personne à trois heures du matin.
## e9-t | Valider | 5
@num Offre à 88 k€, sans FAT (2 k€), avec 3 semaines de retard à 1,5 k€. Quel est son coût complet ? | k€ | 94.5 | 0.1
hint: Prix + oublis + retard.
sol: 88 + 2 + 4,5 = 94,5 k€.
@num Budget 250 k€. Commandé 180, avenants 12, reste à faire 65. De combien dépasses-tu ? | k€ | 7 | 0
hint: Coût final moins budget.
sol: 180 + 12 + 65 = 257 k€, soit 7 k€ de trop.
@qcm Une tâche a deux semaines de retard et trois semaines de marge. Quel est l’effet sur la fin du projet ?
+ Aucun pour l’instant, mais la marge fond
- Deux semaines de retard
- Trois semaines de retard
- Une semaine d’avance
why: Elle n’est pas sur le chemin critique. Il lui reste une semaine de marge : on surveille.
@qcm Un fournisseur annonce un retard par téléphone. Que fais-tu le jour même ?
+ Je mesure l’impact, je demande une preuve et un plan écrit, j’alerte le chef de projet
- J’attends la prochaine réunion
- J’applique les pénalités
- Je change de fournisseur
why: L’alerte le jour même, c’est ce qui laisse encore des choix.
## e10-f | Les essais | 10
@libre Le chef de projet te demande d’expédier quand même, « on verra sur site ». Que lui écris-tu ?
modele: Deux points empêchent l’expédition : le basculement vers le groupe prend 14 s au lieu de 10, et la preuve de tenue au court-circuit manque. Sur site, corriger le basculement prendrait plus de temps, avec un accès difficile et l’équipe de mise en service en attente. Je propose un nouvel essai jeudi, à distance, et une expédition lundi. Si tu décides d’expédier avant, il me faut ta décision écrite, avec les réserves jointes. Je ne peux pas signer la FAT en l’état.
## e10-t | Valider | 5
@qcm Quel essai ne peut se faire que sur site ?
+ Le sens de rotation des moteurs avec les vrais câbles
- La continuité du conducteur de protection de l’armoire
- Le réglage des protections
- La logique de verrouillage
why: En usine, il n’y a ni les vrais moteurs, ni les vrais câbles.
@qcm Le fournisseur corrige un défaut devant toi. Quand la réserve est-elle levée ?
+ Après un nouvel essai réussi, écrit au procès-verbal
- Dès que le fil est resserré
- Quand il promet de le refaire
- À la réception du chantier
why: Une correction sans nouvel essai n’est pas une preuve.
@qcm Après une FAT réussie, pourquoi refaire des essais sur site ?
+ Le transport, le montage et les vrais équipements changent beaucoup de choses
- C’est une formalité
- Pour occuper l’équipe
- Parce que la FAT ne vaut rien
why: La FAT prouve l’armoire. La SAT prouve l’installation.
## e11-f | Convaincre en entretien | 25
@libre Écris ta présentation de deux minutes. Une phrase sur ton métier, deux expériences choisies pour l’offre, un chiffre, puis pourquoi ce poste.
modele: Je suis ingénieur [métier], avec [nombre] ans d’expérience. Chez [entreprise], j’ai [mission proche de l’offre] sur un projet de [taille, chiffre]. Ensuite, chez [entreprise], j’ai [mission qui montre le pilotage]. Aujourd’hui, je veux tenir un lot complet, de l’étude aux essais, dans le traitement de l’eau. C’est ce que décrit votre offre, et c’est pour cela que je suis là.
@libre Écris trois chiffres vrais, tirés de tes projets, que tu pourras citer. Pour chacun : le projet, le chiffre, et ce qu’il prouve.
modele: Exemple de forme : « Rénovation de [atelier] : [nombre] entrées-sorties, [nombre] armoires. Cela montre que je sais tenir un dossier de cette taille. » Vérifie chaque chiffre : on peut te demander comment tu l’as obtenu.
@libre On te pose une question technique dont tu ignores la réponse. Écris ce que tu dis, mot pour mot.
modele: « Je ne l’ai pas fait moi-même, je préfère vous le dire. Je sais que [ce que tu connais autour]. Pour avancer, je partirais de [document ou norme], et je ferais vérifier mon choix par [personne]. »
## e11-t | Valider | 5
@qcm Quelle réponse à « votre point faible » inspire confiance ?
+ Un vrai point, avec ce que tu fais pour le corriger
- « Je suis trop perfectionniste »
- « Je n’en ai pas »
- Un défaut grave, dit avec franchise
why: On cherche ta lucidité, pas une confession ni une formule toute faite.
@qcm On te demande ton salaire dès le début. Que donnes-tu ?
+ Une fourchette préparée, avec le périmètre qui la justifie
- Ton minimum
- « Comme vous voulez »
- Ton salaire précédent, sans commentaire
why: Une fourchette et une raison ouvrent la discussion. Ton minimum la ferme.
@qcm Quelle est la meilleure dernière question à poser ?
+ Qu’est-ce qui ferait dire, dans un an, que ce recrutement est réussi ?
- Que fait votre entreprise ?
- Est-ce que j’ai le poste ?
- Combien de jours de congés ?
why: Elle montre que tu te projettes, et la réponse te dit ce qu’ils attendent vraiment.
`;
