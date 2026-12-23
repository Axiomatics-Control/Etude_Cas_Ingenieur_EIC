/* Le parcours du poste « offre » : six étapes de plus, placées avant « Convaincre en entretien ».
p : poste concerné (projet ou offre). Sans p, l'étape est commune aux deux.
direo : questions posées en plus au poste offre ; dired : posées quand on prépare les deux postes. Les exercices (eN-f) sont pris dans l'ordre. */
{
const E = window.ETAPES; ['e8', 'e9', 'e10'].forEach(i => { E.find(e => e.id == i).p = 'projet'; });
Object.assign(E.find(e => e.id == 'e11'), { direo: ['q63', 'q64'], dired: ['q66'] });
E.splice(E.findIndex(e => e.id == 'e11'), 0,
{ id: 'e12', p: 'offre', t: 'Lire l’appel d’offres', offre: 'Répondre aux appels d’offres, selon le cahier des charges du client et les normes.', but: 'Tu ouvres un dossier de 400 pages et tu en sors, en deux heures, ce qui décidera du prix et de la note.',
  savoir: ['Trouver vite les exigences qui coûtent cher', 'Poser peu de questions, et écrire une hypothèse pour chacune', 'Fixer qui fait quoi avec un chemin de croix'], doc: 'croix',
  lec: ['m16-1', 'm16-2', 'm16-3'], dire: ['q51', 'q52', 'q59'],
  en: [['Appel d’offres', 'Invitation to tender (ITT)'], ['Cahier des charges technique', 'Technical specification'], ['Limites de prestations', 'Scope split, battery limits'], ['Question au client', 'Clarification request'], ['Date de remise', 'Submission deadline']] },
{ id: 'e13', p: 'offre', t: 'Concevoir vite, et juste assez', offre: 'Produire les études en phase offre, et chercher la meilleure solution technique et économique.', but: 'Tu mets tes heures là où est l’argent, et tu proposes une idée qui fait baisser le prix sans abîmer l’usine.',
  savoir: ['Dire jusqu’où pousser l’étude, et où t’arrêter', 'Estimer une station avec trois ratios', 'Optimiser sans perdre de points'], doc: null,
  lec: ['m17-1', 'm17-2', 'm17-3'], dire: ['q53', 'q61'],
  en: [['Études de base', 'Basic design'], ['Hypothèse', 'Assumption'], ['Ratio', 'Rule of thumb, benchmark'], ['Variante', 'Alternative proposal'], ['Coût global', 'Life-cycle cost']] },
{ id: 'e14', p: 'offre', t: 'Les locaux et les tranchées', offre: 'Définir les cheminements enterrés et la place des locaux électriques, avec le bureau d’études et le génie civil.', but: 'Tu donnes au génie civil une surface, un emplacement et un tracé qui ne bougeront plus.',
  savoir: ['Dimensionner un local et défendre sa surface', 'Protéger le local de la chaleur, de l’eau, du feu et de l’air corrosif', 'Compter tranchées, fourreaux et chambres'], doc: 'locaux',
  lec: ['m18-1', 'm18-2', 'm18-3'], dire: ['q57', 'q37'],
  en: [['Local électrique', 'Electrical room'], ['Tranchée', 'Trench'], ['Fourreau', 'Duct, conduit'], ['Chambre de tirage', 'Cable pit'], ['Génie civil', 'Civil works']] },
{ id: 'e15', p: 'offre', t: 'Chiffrer le lot', offre: 'Établir le chiffrage : équipements, sous-traitance, montage.', but: 'Tu construis un prix sans trou, tu le contrôles, et tu sais dire ce qu’une remise coûte vraiment.',
  savoir: ['Partir des quantités, sans oublier la pose et les essais', 'Contrôler un total avec des ratios', 'Passer du coût au prix, provision et marge séparées'], doc: 'chiffrage',
  lec: ['m13-4', 'm19-1', 'm19-2', 'm19-3'], dire: ['q38', 'q54', 'q60', 'q62'],
  en: [['Chiffrage', 'Cost estimate'], ['Métré', 'Quantity take-off'], ['Main-d’œuvre', 'Labour'], ['Frais généraux', 'Overheads'], ['Marge', 'Margin']] },
{ id: 'e16', p: 'offre', t: 'Les risques et les opportunités', offre: 'Contribuer à la matrice des risques et des opportunités du projet.', but: 'Tu mets un prix sur chaque risque, et tu sais lesquels refuser avant de signer.',
  savoir: ['Écrire un risque que personne ne peut rayer', 'Choisir l’action qui coûte moins que la provision', 'Décider qui porte quel risque'], doc: 'ro',
  lec: ['m13-3', 'm20-1', 'm20-2'], dire: ['q55', 'q58'],
  en: [['Provision pour risque', 'Contingency'], ['Atténuer', 'To mitigate'], ['Probabilité', 'Likelihood'], ['Pénalités de retard', 'Liquidated damages'], ['Exclusion', 'Exclusion']] },
{ id: 'e17', p: 'offre', t: 'Le mémoire technique et l’oral client', offre: 'Rédiger le mémoire technique destiné au client.', but: 'Tu transformes ton étude en points, sur le papier puis devant le jury.',
  savoir: ['Écrire à partir de la grille de notation', 'Changer un équipement en bénéfice prouvé', 'Défendre l’offre devant cinq personnes différentes'], doc: 'memoire',
  lec: ['m21-1', 'm21-2', 'm21-3'], dire: ['q56', 'q65'],
  en: [['Mémoire technique', 'Technical proposal'], ['Critère de choix', 'Award criterion'], ['Bénéfice', 'Benefit'], ['Preuve', 'Evidence'], ['Soutenance', 'Bid presentation']] });

// Exemples résolus : toujours le petit poste de relevage des Aulnes, cette fois au stade de l'appel d'offres
Object.assign(window.VOIR, {
e12: { t: 'Les Aulnes : deux heures de lecture', c: 'Le client publie l’appel d’offres du poste de relevage des Aulnes : trois pompes de 37 kW, remise dans 21 jours. Le dossier fait 120 pages. Voici comment je le lis.', e: [
 ['Je lis d’abord le règlement', '| Ce que je cherche | Ce que je trouve |\n| Date | Vendredi 23, 12 h, dépôt en ligne |\n| Critères | Technique 55, prix 35, délai 10 |\n| Variantes | Non autorisées |\n| Visite | Obligatoire, avant le 10 |', 'La visite obligatoire est dans huit jours. Si je la manque, tout le reste est inutile.'],
 ['Je cherche les phrases qui coûtent', '| Phrase | Conséquence |\n| « Aucun débordement, même en cas de coupure » | Groupe électrogène |\n| « Ouvrages électriques au-dessus de la crue » | Local surélevé d’un mètre |\n| « Le poste existant reste en service » | Alimentation provisoire et basculement de nuit |', 'Trois phrases, et je connais déjà les trois sujets de mon offre.'],
 ['Je repère ce qui se contredit', 'Le CCTP demande **trois** mesures de niveau. Le cadre de prix n’a qu’**une** ligne « sonde de niveau, quantité 1 ».', 'Si je remplis le cadre sans rien dire, j’offre deux sondes. Si j’en compte une, je ne respecte pas le CCTP.'],
 ['J’écris mes questions et mes replis', '| Question | Sans réponse |\n| Une ou trois sondes de niveau ? | Trois, comme le CCTP |\n| Qui paie le raccordement au réseau ? | Le client, écrit dans l’offre |\n| Peut-on couper le poste existant une nuit ? | Non : pompage provisoire chiffré |', 'La troisième réponse vaut 15 k€ à elle seule. C’est une bonne question.'],
 ['Je remplis le chemin de croix avec le génie civil', '| Tâche | Génie civil | Électricité |\n| Dalle du groupe | X | |\n| Fourreaux et chambres | X | |\n| Boucle de terre en fond de fouille | | X |\n| Rebouchage après tirage | | X |', 'La boucle de terre se pose avant le béton. Si personne ne l’a prévue, il faudra creuser une deuxième fois.'],
 ['Je réponds au responsable de l’offre', '« Trois sujets : le groupe, le local surélevé et le maintien en service. Une contradiction sur les sondes, j’ai préparé la question. Visite obligatoire avant le 10. Premier ordre de grandeur demain midi. »', 'Quatre phrases. Il peut décider si l’entreprise répond.']] },
e13: { t: 'Un ordre de grandeur pour les Aulnes, avant midi', c: 'Trois pompes de 37 kW, un dégrilleur de 4 kW, deux ventilateurs de 11 kW, 15 kW de bâtiment, 3 kW de contrôle-commande. On me demande un prix approché, ce matin.', e: [
 ['Je cherche où est l’argent', 'Pompes : 111 kW sur 155 installés, soit **72 %**. Je regarde les pompes, le groupe et le poste. Le reste attendra.', 'Le dégrilleur ne fera ni gagner, ni perdre cette affaire.'],
 ['Je sors un ratio, avec sa limite', 'Mes grandes stations tournent autour de 1 400 € par kW installé.\n= 155 × 1 400 = 217 k€\n\nMais les Aulnes sont **petits** : un poste haute tension et un groupe coûtent presque autant que sur un site deux fois plus gros. J’annonce 200 à 280 k€.', 'Un petit site paie ses équipements fixes sur peu de kW. Son ratio est toujours plus haut.'],
 ['Je dessine juste assez', 'Une page : 20 kV, transformateur de 160 kVA, inverseur, groupe de 125 kVA, tableau de cinq colonnes, trois départs sur variateur.', 'Cette page suffit à consulter les fournisseurs. Les réglages viendront après la signature.'],
 ['Je décide ce que je ne calcule pas', 'Je calcule le câble des pompes. Pour les dix petits départs, je prends 14 € par mètre, pose comprise.', 'Les petits câbles pèsent moins de 1 % du prix. Une erreur de 20 % dessus ne se verrait pas.'],
 ['Je cherche une optimisation', 'Le local est prévu à 90 m des pompes. À 25 m, je gagne 65 m de trois câbles blindés, et une partie de la tranchée. Je vérifie avec le génie civil que cet endroit est hors d’eau.', 'Même qualité, même sécurité, moins de cuivre : le client n’y perd rien.'],
 ['J’annonce mon chiffre, et sa précision', '« Entre 200 et 280 k€ pour le lot électrique. Ce qui peut bouger : le raccordement et le maintien en service. Prix détaillé dans huit jours. »', 'Une fourchette honnête vaut mieux qu’un chiffre rond que l’on regrette.']] },
e14: { t: 'Le local et la tranchée des Aulnes', c: 'Cinq colonnes de 0,80 m, trois variateurs, un terrain dont le bas est inondable. Le génie civil attend mes cotes.', e: [
 ['Je compte les colonnes, avec la réserve', 'Arrivée, départs moteurs, variateurs (2), automate : cinq colonnes. J’en ajoute **une** pour l’avenir : six.', 'Une colonne de plus sur le plan ne coûte presque rien. Un mur à casser, si.'],
 ['Je dessine la rangée', '= Longueur = 6 × 0,80 + 2 × 1 = 6,80 m\n= Largeur = 0,60 + 1,20 = 1,80 m\n= Surface = 12,2 m²\n\nTableaux adossés au mur, donc pas de passage derrière.', 'Je note « accès par l’avant uniquement » : c’est une exigence pour le tableautier.'],
 ['Je calcule la chaleur', '= Pertes = 2 pompes × 37 × 3 % = 2,2 kW\n= Débit = 2 220 ÷ (0,34 × 8) = 816 m³/h\n\nUn ventilateur filtré suffit, sauf si la limite du local passe sous la température d’été.', 'Je vérifie la température d’été du site avant de promettre une simple ventilation.'],
 ['Je choisis l’endroit', '- Hors d’eau : plancher à + 1,00 m.\n- À 25 m des pompes, pas au-dessus de la fosse.\n- Portail de 3 m pour livrer le groupe.', 'Au-dessus de la fosse, l’air chargé de gaz attaquerait l’électronique en quelques mois.'],
 ['Je compte la tranchée', 'De la fosse au local, puis au portail : 60 m. Deux fourreaux utiles, plus un vide.\n= Fourreaux = 60 × 3 = 180 m\n= Chambres = 2 pour la longueur, 1 pour le virage = 3', 'Le fourreau vide coûte 540 €. La tranchée à rouvrir en coûterait dix fois plus.'],
 ['Je l’envoie au génie civil, le même jour', '« Local de 6,80 × 1,80 m intérieur, plancher à + 1,00 m, charge du groupe à venir. Tranchée de 60 m, trois fourreaux de 160, trois chambres. Tes conduites passent-elles entre la fosse et le local ? »', 'Je donne mes cotes, et je pose la seule question qui peut tout changer.']] },
e15: { t: 'Le prix des Aulnes, bloc par bloc', c: 'Tous les prix sont inventés pour l’exercice. Le client veut un prix global pour le lot électricité et automatisme.', e: [
 ['Je pose les gros équipements', '| Bloc | k€ |\n| Poste 20 kV et transformateur | 48,0 |\n| Groupe 125 kVA et inverseur | 48,0 |\n| Tableau, cinq colonnes | 30,0 |\n| Trois variateurs (111 kW × 120 €) | 13,3 |', 'Trois consultations suffisent pour ces lignes. Elles font déjà 60 % du prix.'],
 ['J’ajoute le reste du matériel', '| Bloc | k€ |\n| Câbles | 9,0 |\n| Automate, armoire et entrées-sorties | 17,8 |\n| Trois instruments | 8,4 |\n| Tranchée, fourreaux, chambres | 10,9 |', 'Le matériel est la partie facile. C’est la suite que l’on oublie.'],
 ['Je chiffre le travail', '= Montage = 35 % de (30 + 13,3 + 9) = 18,3 k€\n= Programmation = 35 voies × 1,2 h × 90 € = 3,8 k€\n= Essais = 2 personnes × 35 h × 90 € = 6,3 k€\n= Études = 8 % du total = 18,6 k€', '47 k€ de travail. Oubliés, ils auraient mangé toute la marge.'],
 ['Je fais le total et je le contrôle', '= Coût = 232,4 k€\n= 232 400 ÷ 155 kW = 1 500 € par kW\n\nMes grandes stations sont vers 1 400. Un petit site est normalement plus cher : **cohérent**.', 'Si j’avais trouvé 800 ou 2 500, j’aurais cherché l’erreur avant de dormir.'],
 ['Je passe du coût au prix', 'Risques chiffrés : 10 k€. Frais généraux 5 %, marge 7 %, sur le prix.\n= Prix = (232,4 + 10) ÷ (1 − 0,12) = 275,5 k€', 'Je divise. Multiplier par 1,12 donnerait 271,5 k€, et 4 k€ de marge perdue.'],
 ['J’écris ce que le prix ne contient pas', '« Prix pour travaux de jour. Hors contribution au raccordement, hors génie civil du local, hors pollution du terrain. Valable trois mois. »', 'Mon chiffre n’a de sens qu’avec ses limites. Le client compare des prix, moi je compare des contenus.']] },
e16: { t: 'Quatre risques pour les Aulnes', c: 'Le responsable de l’offre demande : « Je mets combien de côté pour ton lot ? » Je refuse de répondre « 5 % ».', e: [
 ['Je pars de ce qui m’inquiète vraiment', '- Le raccordement arrive en retard.\n- On trouve une conduite dans la tranchée.\n- Le client oublie de parler des vannes.\n- Le poste existant ne peut pas s’arrêter.', 'Je ne copie pas la liste du projet précédent. Je relis mon étude et je cherche où je doute.'],
 ['Je les écris pour qu’on ne puisse pas les rayer', '« **Faute de plan** des réseaux, on **découvre une conduite** entre la fosse et le local : **tracé à refaire, 8 k€**. »', 'Une cause, un événement, une conséquence chiffrée. Les trois, ou rien.'],
 ['Je chiffre', '| Risque | Chance | Coût | Provision |\n| Raccordement en retard | 30 % | 15 k€ | 4,5 |\n| Conduite inconnue | 40 % | 8 k€ | 3,2 |\n| Vannes oubliées | 50 % | 6 k€ | 3,0 |\n| Pas d’arrêt possible | 20 % | 15 k€ | 3,0 |\n| **Total** | | | **13,7 k€** |', 'Chaque chance se discute. Mais on discute d’un fait, pas d’un pourcentage magique.'],
 ['Je cherche les actions qui rapportent', 'Une détection de réseaux à 1 k€ fait tomber la chance de 40 à 10 %.\n= Gain = 3,2 − 0,8 − 1 = 1,4 k€\n\nUne question au client règle les vannes, gratuitement : de 50 à 10 %.\n= Gain = 3,0 − 0,6 = 2,4 k€', 'La meilleure action est souvent un mail envoyé à temps.'],
 ['Je donne mon chiffre', '= 13,7 − 1,4 − 2,4 = 9,9 k€, que j’arrondis à 10 k€', 'Le client n’achète pas ma peur. Il achète une offre préparée.'],
 ['Je dis ce que je ne veux pas porter', 'La pollution du terrain n’est pas dans ma matrice. Seul le client peut savoir. Je fais poser la question **avant** la remise.', 'Un risque sur lequel je ne peux rien n’a rien à faire dans mon prix sans que tout le monde le sache.']] },
e17: { t: 'Une page du mémoire des Aulnes', c: 'Sous-critère du règlement : « Continuité de service, 20 points ». Mon premier jet : « Un groupe électrogène de 125 kVA conforme au CCTP sera installé. Les pompes seront au nombre de trois. »', e: [
 ['Je me mets à la place du client', 'Que craint-il ? Une nuit de pluie, une coupure de courant, et des eaux usées dans la rue. Voilà mon sujet. Pas le groupe.', 'Le jury ne note pas mon matériel. Il note ce qu’il aura en moins à craindre.'],
 ['J’écris la réponse avant l’équipement', '« Même sans électricité, votre poste continue de pomper. »', 'Huit mots. L’élu a compris, et il lira la suite.'],
 ['J’apporte la preuve', '« Un groupe démarre seul et relance deux pompes, l’une après l’autre, en moins d’une minute. Pendant ce temps, la fosse a de quoi stocker : notre calcul est en annexe 3. »', 'J’ai demandé le volume de la fosse au procédé avant d’écrire « une minute ».'],
 ['Je montre une deuxième panne', '« Si une pompe tombe, la troisième prend sa place sans intervention. Votre astreinte reçoit un message, et vient le lendemain. »', 'Deux pannes racontées valent mieux qu’une page d’adjectifs.'],
 ['Je dis ce que cela change pour ses équipes', '« Vos agents essaient le groupe chaque mois en appuyant sur un seul bouton. Nous les formons pendant une journée. »', 'L’exploitant est souvent dans le jury. Cette phrase est pour lui.'],
 ['Je relis avec la grille et avec le prix', '- Le mot « continuité » est dans mon titre : oui.\n- La journée de formation est dans mon prix : **non**. Je l’ajoute.\n- « Moins d’une minute » : prouvé par calcul, et essayé en usine.', 'Tout ce que j’écris, je le devrai. Je vérifie que c’est payé.']] }
});

// Exercices et questions de validation : Trois-Rives, trois ans plus tôt, au stade de l'appel d'offres
window.PARC_TXT += String.raw`
# parcours2 | Parcours offre | Exercices du poste offre | 0
## e12-f | Lire l’appel d’offres | 25
@pas Extraits du dossier
| Pièce | Ce qui est écrit |
| Règlement | Technique 60, prix 40. Variantes interdites. Questions jusqu’à J+10 |
| CCAP | Retard : 2 k€ par jour, au plus 5 % du marché |
| CCTP 4.1 | La perte d’un transformateur n’arrête aucun traitement, réserve de 20 % comprise |
| CCTP 4.6 | Tableau général en forme 4b |
| Cadre de prix 3.2 | Tableau général, forme 3b |
| Annexe sol | Eau à 1,40 m sous le terrain |
@qcm Forme 4b dans le CCTP, forme 3b dans le cadre de prix. Que fais-tu ?
+ Je pose la question, et je chiffre la 4b en attendant
- Je chiffre la 3b, c’est la ligne du prix
- Je fais une moyenne
- Je choisis la 4b sans rien dire
why: La question ne dévoile rien, et l’exigence la plus forte te protège si le client ne répond pas.
@qcm Tu as une idée : un seul transformateur, et un groupe plus gros. Que dit le dossier ?
+ L’idée est interdite deux fois : par le CCTP et par le règlement
- Elle est permise si elle coûte moins cher
- Elle est permise si on l’explique bien
- Il faut la proposer à l’oral
why: Le CCTP exige deux transformateurs capables de tout porter, et les variantes sont interdites. L’offre serait écartée.
@num Le marché vaut 2 100 k€. Au bout de combien de jours de retard les pénalités atteignent-elles leur plafond ? | jours | 52.5 | 1
hint: 5 % du marché, divisés par 2 k€ par jour.
sol: 105 ÷ 2 = 52,5 jours. Le pire cas est connu : 105 k€. C’est une information pour la matrice de risques.
@libre L’eau est à 1,40 m sous le terrain. Qu’est-ce que cela change pour ton lot ?
modele: Mes tranchées descendent à environ 1 m : elles restent juste au-dessus de l’eau, mais une période de pluie peut suffire à les noyer. Les chambres de tirage, plus profondes, doivent être étanches, ou bien drainées. Les entrées de câbles dans les bâtiments aussi. Je demande au génie civil s’il prévoit un pompage pendant les travaux, et qui le paie : je l’ajoute au chemin de croix. J’évite tout matériel électrique sous le niveau du sol. Enfin, un sol humide aide la prise de terre : c’est la bonne nouvelle.
@libre Écris trois questions au client, avec ton hypothèse de repli et ce qu’elle coûte si elle est fausse.
modele: 1. Tableau général : forme 3b ou 4b ? Sans réponse, je chiffre la 4b. Si c’est la 3b, mon prix est un peu trop haut, sans risque. 2. Vannes motorisées : la liste n’en cite aucune. Combien, et de quelle taille ? Sans réponse, j’en compte 30 en option. Si elles étaient dans le prix de base, il me manquerait environ 57 k€. 3. Raccordement au réseau : qui paie la contribution, et à quelle date est-il disponible ? Sans réponse, elle est à la charge du client. Si c’est faux, le montant s’ajoute au prix, et un retard décale la mise sous tension.
## e12-t | Valider | 5
@qcm Les variantes sont interdites et ton idée ne respecte pas le CCTP. Que risque l’offre ?
+ D’être écartée
- De perdre un ou deux points
- Rien, si le prix est bas
- Une discussion avec le client
why: Une offre qui ne respecte pas les exigences peut être rejetée sans être notée.
@qcm Dans un chemin de croix, une ligne n’a aucune croix. Que veut dire cette ligne ?
+ Personne n’a chiffré cette tâche
- La tâche est inutile
- Le client s’en occupe
- La tâche est gratuite
why: C’est une orpheline. On la trouve maintenant, ou on la paie sur le chantier.
@qcm Quelle question évites-tu de poser en consultation publique ?
+ Celle qui révèle ta solution
- Celle qui change le prix
- Celle qui porte sur une date
- Celle qui signale une contradiction
why: La réponse part à tous les candidats, avec ta question.
@num Pénalités de 1,5 k€ par jour, plafond de 90 k€. Après combien de jours le plafond est-il atteint ? | jours | 60 | 0
hint: 90 ÷ 1,5.
sol: 60 jours.
## e13-f | Concevoir vite, et juste assez | 25
@num Trois-Rives prend 994 kW. Surpresseurs 438,7, centrifugeuses 123,6, ventilateurs 95,7, relevage 84,1. Quelle part ces quatre lignes représentent-elles ? | % | 74.6 | 1
hint: Additionne les quatre, puis divise par 994,2.
sol: 742,1 ÷ 994,2 = 74,6 %. Quatre lignes sur douze font les trois quarts : c’est là que tu commences.
@num La station a 1 397 kW installés pour 60 000 habitants. Combien de kW pour 1 000 habitants ? | kW | 23.3 | 1
hint: 1 397 ÷ 60.
sol: 23,3 kW. C’est élevé : le traitement UV et l’aération l’expliquent. Note-le à côté du ratio.
@num Des soufflantes plus sobres économisent 8 % de 438,7 kW, 8 000 h par an, à 0,12 € le kWh. Quelle économie par an ? | k€ | 33.7 | 1
hint: 438,7 × 0,08, puis × 8 000 × 0,12.
sol: 35,1 kW × 8 000 h × 0,12 € = 33 700 € par an.
@num Elles coûtent 110 k€ de plus. En combien d’années sont-elles remboursées ? | ans | 3.26 | 2
hint: Surcoût ÷ économie.
sol: 110 ÷ 33,7 = 3,3 ans. Si le règlement note le coût global, l’idée rapporte des points. Sinon, garde-la pour l’oral.
@libre Le responsable te demande de trouver 60 k€. Propose trois pistes, sans toucher aux exigences du client.
modele: 1. Rapprocher le local électrique des surpresseurs : ce sont eux qui prennent le plus de cuivre. Je compare le coût des câbles avec deux emplacements hors d’eau. 2. Standardiser les départs : trois modèles de tiroirs au lieu de dix, donc un meilleur prix d’achat et moins de rechanges pour le client. 3. Partager les tranchées avec le génie civil, qui ouvre déjà pour les conduites. Je ne touche ni aux deux transformateurs, ni aux 20 % de réserve : ce sont des exigences écrites. Je chiffre chaque piste avant de l’annoncer.
## e13-t | Valider | 5
@qcm Quel signe te dit d’arrêter une étude en offre ?
+ Elle ne change plus le prix
- Elle est parfaite
- Le client est satisfait
- Tu n’as plus de questions
why: Une heure de plus sur un détail qui ne bouge pas le prix est une heure volée à un gros sujet.
@num Station de 50 000 habitants, 18 kW installés pour 1 000 habitants. Quelle puissance installée ? | kW | 900 | 0.5
hint: 50 × 18.
sol: 900 kW.
@qcm Un petit site a un ratio en €/kW plus élevé qu’un grand. Pourquoi ?
+ Ses équipements fixes se partagent sur peu de kW
- Les fournisseurs sont plus chers
- Il consomme plus
- C’est une erreur de calcul
why: Un poste, un groupe ou un automate coûtent presque pareil pour un petit et un moyen site.
@num Un équipement coûte 24 k€ de plus et économise 8 k€ par an. Temps de retour ? | ans | 3 | 0
hint: 24 ÷ 8.
sol: 3 ans.
## e14-f | Les locaux et les tranchées | 30
@num Local du tableau général : 14 colonnes de 0,80 m, face à face, 7 par rangée, profondeur 0,60 m. Passage central 1,50 m, accès arrière de 0,80 m des deux côtés, 1 m à chaque bout. Quelle surface ? | m² | 32.7 | 1.5
hint: Longueur : 7 × 0,80 + 2. Largeur : 0,80 + 0,60 + 1,50 + 0,60 + 0,80.
sol: 7,60 × 4,30 = 32,7 m². Adossés au mur, les tableaux tiendraient dans 20,5 m², mais il faudrait les choisir à accès avant.
@num Les variateurs y perdent 23,9 kW. L’air peut se réchauffer de 8 °C. Quel débit de ventilation ? | m³/h | 8787 | 1.5
hint: 23 900 ÷ (0,34 × 8).
sol: 8 787 m³/h. À comparer avec une climatisation : moins de poussière, mais de l’énergie toute l’année.
@num Un tronçon de 180 m porte 9 câbles de puissance et 3 de signaux, avec 30 % de fourreaux vides par famille, arrondis au-dessus. Quelle longueur totale de fourreaux ? | m | 2880 | 0
hint: 12 fourreaux de puissance, 4 de signaux.
sol: 16 × 180 = 2 880 m.
@qcm L’eau est à 1,40 m sous le terrain. Que demandes-tu pour les chambres de tirage ?
+ Des chambres étanches ou drainées, écrites au chemin de croix
- Des chambres plus profondes
- Rien, les câbles supportent l’eau
- De supprimer les chambres
why: Une chambre noyée abîme les câbles et bloque les interventions. Et il faut dire qui paie l’étanchéité.
@libre Le génie civil propose : « Mets ton local au-dessus des prétraitements, il y a de la place et tu seras près du relevage. » Réponds-lui.
modele: Merci, l’idée raccourcit bien mes câbles. Mais l’air y contient du sulfure d’hydrogène : il attaque le cuivre et les cartes électroniques, et certaines zones peuvent être classées ATEX. Je devrais étanchéifier le local, le mettre en surpression et filtrer l’air, pour toujours. Je te propose plutôt un local à côté des surpresseurs, hors d’eau, avec un mur plein vers les prétraitements. Je garde des câbles courts, et tu gardes un étage plus simple. Je t’envoie les cotes ce soir : 7,60 × 4,30 m, plancher au-dessus de la crue. Peux-tu vérifier que tes conduites ne passent pas dessous ?
## e14-t | Valider | 5
@num Une rangée de 6 colonnes de 0,80 m, 1 m à chaque bout. Quelle longueur de local ? | m | 6.8 | 0.5
hint: 6 × 0,80 + 2.
sol: 6,80 m.
@num Des appareils perdent 6,8 kW. L’air peut se réchauffer de 10 °C. Quel débit ? | m³/h | 2000 | 1
hint: 6 800 ÷ (0,34 × 10).
sol: 2 000 m³/h.
@qcm Dans une tranchée, que mets-tu dans le même fourreau qu’un gros câble de puissance ?
+ Rien d’autre
- La fibre optique
- Les câbles de mesure
- Un deuxième câble de puissance
why: Un gros câble par fourreau : il se tire, se refroidit et se remplace seul.
@qcm Pourquoi donner la surface du local au génie civil dès les premiers jours ?
+ Parce que ses plans, donc son prix, en dépendent
- Parce qu’elle ne changera jamais
- Pour qu’il choisisse les tableaux
- Par politesse
why: Une surface donnée tard, ou qui change, oblige toute l’équipe à recommencer.
## e15-f | Chiffrer le lot | 35
@pas Prix d’exercice pour un surpresseur de 160 kW
Tiroir : 2 500 €. Variateur actif : 190 €/kW. Câble de 185 mm², posé : 95 €/m sur 120 m. Raccordement : 16 h à 55 €. Trois voies d’automate à 45 €. Programmation et essai : 1,2 h par voie, à 90 €.
@num Que coûte le départ complet d’un surpresseur ? | k€ | 45.64 | 0.5
hint: Tiroir, variateur, câble, raccordement, voies, programmation.
sol: 2 500 + 30 400 + 11 400 + 880 + 135 + 324 = 45 639 €. Le variateur et le câble font 92 % du montant : le reste se contente d’un ratio.
@num Combien pour les quatre surpresseurs ? | k€ | 182.6 | 0.5
hint: Multiplie par quatre. Le secours se paie aussi.
sol: 4 × 45,64 = 182,6 k€. On ne compte pas le secours dans le bilan de puissance, mais on le compte dans le prix.
@num Ton total sort à 2 050 k€, pour 1 397 kW installés. Quel ratio ? | €/kW | 1467 | 0.5
hint: 2 050 000 ÷ 1 397.
sol: 1 467 € par kW, proche des 1 370 de Belcourt. Plausible : tu peux passer au prix.
@num Coût 2 050 k€, provision 75 k€, frais généraux 5 %, marge 7 % du prix. Quel prix de vente ? | k€ | 2414.8 | 0.3
hint: 2 125 ÷ 0,88.
sol: 2 125 ÷ 0,88 = 2 414,8 k€, dont 169 k€ de marge.
@num Le directeur accorde 3 % de remise. Combien reste-t-il de marge ? | k€ | 96.6 | 1
hint: 3 % de 2 414,8, retirés des 169 k€.
sol: 169,0 − 72,4 = 96,6 k€. Une remise de 3 % a pris 43 % de la marge.
@libre Il est 17 h. Le responsable de l’offre écrit : « Enlève 100 k€ d’ici ce soir. » Que réponds-tu ?
modele: Je peux trouver environ 45 k€ sans risque : local rapproché des surpresseurs, 28 k€ de câbles ; départs standardisés, 17 k€. Pour aller plus loin, il faut choisir. Soit on baisse la marge : 55 k€ font passer de 7 à moins de 5 %. Soit on retire un contenu : la formation et les pièces de rechange valent 40 k€, mais elles répondent à un sous-critère noté. Je ne touche pas à la provision : chaque ligne correspond à un risque nommé. Je t’envoie les trois scénarios à 18 h 30, la décision est la tienne.
## e15-t | Valider | 5
@num Coût 900 k€, provision 20 k€, frais et marge 8 % du prix au total. Quel prix ? | k€ | 1000 | 0.3
hint: 920 ÷ 0,92.
sol: 920 ÷ 0,92 = 1 000 k€.
@num Un prix de 500 k€ contient 40 k€ de marge. Remise de 4 %. Que reste-t-il de marge ? | k€ | 20 | 0
hint: 4 % de 500.
sol: 40 − 20 = 20 k€. La moitié est partie.
@qcm Les pompes de secours entrent-elles dans ton chiffrage ?
+ Oui, avec leur départ, leur câble et leurs signaux
- Non, elles ne marchent pas en même temps
- Seulement leur câble
- Seulement en option
why: Le bilan de puissance compte ce qui tourne. Le prix compte ce qui est installé.
@qcm Un installateur chiffre 40 % plus cher que prévu. Quelle est la cause la plus probable ?
+ Ta demande laissait trop d’inconnues
- Il est malhonnête
- Il a trop de travail
- Il a compris le projet mieux que toi
why: Sans métré ni limites claires, il chiffre son incertitude. Précise ta demande avant de conclure.
## e16-f | Les risques et les opportunités | 25
@pas Quatre risques de Trois-Rives
| Risque | Chance | Coût |
| Le bilan du procédé augmente après l’offre | 30 % | 70 k€ |
| Conduite inconnue dans une tranchée | 40 % | 35 k€ |
| Harmoniques trop fortes aux essais | 20 % | 50 k€ |
| Vannes motorisées oubliées | 50 % | 45 k€ |
@num Quelle provision totale ? | k€ | 67.5 | 0.5
hint: Chance × coût, ligne par ligne.
sol: 21 + 14 + 10 + 22,5 = 67,5 k€.
@num Une question au client fait passer le risque « vannes » de 50 à 10 %. Nouvelle provision totale ? | k€ | 49.5 | 0.5
hint: La ligne passe de 22,5 à 4,5.
sol: 67,5 − 18 = 49,5 k€. Un mail vient de rapporter 18 k€.
@num Une étude d’harmoniques à 4 k€ fait passer ce risque de 20 à 5 %. Combien gagnes-tu, étude payée ? | k€ | 3.5 | 1
hint: 10 − 2,5 − 4.
sol: 3,5 k€. Et tu évites surtout de découvrir le problème le jour de la réception.
@qcm Quel risque proposes-tu de partager avec le client ?
+ La conduite inconnue, car il possède les plans du site
- Les harmoniques, car il a fixé la limite
- Le bilan qui augmente, car ses eaux changent
- Ton erreur de métré
why: Le sous-sol, c’est chez lui. Les harmoniques et le métré dépendent de ton étude. Le bilan dépend de ton équipe procédé.
@libre Écris un risque et une opportunité de ton cru, avec cause, événement, conséquence chiffrée et action.
modele: Risque : faute d’automaticien disponible au printemps, la programmation commence trois semaines trop tard. La FAT glisse, et l’équipe de mise en service attend sur place : 18 k€, 25 % de chances, donc 4,5 k€ de provision. Action : réserver une deuxième personne dès la signature. Opportunité : le génie civil ouvre 300 m de tranchée pour ses conduites. Si nos fourreaux y passent, nous économisons 300 m à 85 €, soit 25,5 k€, avec 50 % de chances. Action : réunion de tracé avant la remise, et accord écrit dans le chemin de croix.
## e16-t | Valider | 5
@num Un risque de 80 k€ a 25 % de chances d’arriver. Quelle provision ? | k€ | 20 | 0
hint: 80 × 0,25.
sol: 20 k€.
@qcm Un risque a 2 % de chances et coûterait la moitié du marché. Que fais-tu ?
+ Je l’évite, je l’assure ou je le partage
- Je provisionne 2 %
- Je l’ignore
- J’ajoute 10 % au prix
why: La provision ne couvrirait rien le jour où il arrive. Ce risque se traite autrement.
@qcm Quel risque est bien écrit ?
+ « Table d’échange reçue après la FAT : programme à reprendre sur site, 12 k€ »
- « Problème d’automatisme »
- « Retard possible »
- « Mauvaise communication entre les équipes »
why: Une cause, un événement, un montant. On sait quoi surveiller, et quoi faire.
@num Une action à 5 k€ fait passer un risque de 40 k€ de 50 à 20 %. Gain net ? | k€ | 7 | 0
hint: 20 − 8 − 5.
sol: 7 k€.
## e17-f | Le mémoire technique et l’oral client | 35
@num Prix pondéré à 40 points. Le plus bas : 1 980 k€. Le tien : 2 130 k€. Quelle est ta note de prix ? | points | 37.2 | 0.5
hint: 40 × 1 980 ÷ 2 130.
sol: 37,2 points. Il te faut 2,8 points de technique pour rattraper l’écart.
@libre Réécris cette phrase pour un élu : « Un groupe électrogène de 500 kVA conforme au CCTP sera installé. »
modele: Si le courant est coupé dans toute la ville, votre station continue de recevoir et de relever les eaux usées. Un groupe démarre seul et relance les pompes l’une après l’autre. Rien ne déborde dans la rivière. Nous le prouvons avant la réception, en coupant réellement le courant devant vous.
@libre Sous-critère « facilité d’exploitation », 12 points. Écris un paragraphe de cent mots pour Trois-Rives.
modele: Votre équipe pilotera la station, pas nous. Nous avons donc choisi trois modèles de départs, et non douze : vos agents apprennent vite, et votre stock de rechange tient dans une armoire. Un départ en panne se remplace sans couper le tableau. Chaque alarme dit ce qu’il faut faire, dans vos mots : nous les relirons ensemble avant les essais. Si la supervision s’éteint, chaque atelier continue seul et se commande sur place. Nous formons vos équipes pendant deux jours, sur votre station, avec des pannes provoquées. Et vous recevez les programmes, avec une sauvegarde que nous aurons restaurée devant vous.
@libre À l’oral, le client dit : « Vous êtes 7 % plus chers que le moins-disant. » Réponds en six phrases.
modele: Je ne connais pas l’offre dont vous parlez, alors je vous dis ce que contient la nôtre. Elle comprend les variateurs qui respectent votre limite d’harmoniques, et l’essai qui le prouve. Elle comprend la formation, les pièces de rechange et le maintien en service de l’ancienne station. Ce sont les trois points qui, oubliés, reviennent en avenants pendant le chantier. Je vous propose de comparer les contenus ligne par ligne. Si l’un de ces points ne vous est pas utile, nous pouvons en parler.
@qcm Dans ton mémoire, tu as écrit « remplacement d’un variateur en moins d’une heure ». Que vérifies-tu ?
+ Que le variateur de rechange est bien dans le prix
- Que la phrase est en gras
- Que les concurrents ne l’ont pas écrit
- Rien, c’est un argument commercial
why: Sans pièce sur place, la promesse est fausse. Et le mémoire peut engager l’entreprise.
## e17-t | Valider | 5
@qcm Par quoi commences-tu le plan de ton mémoire ?
+ La grille de notation du règlement
- Le mémoire du projet précédent
- La liste de tes équipements
- La présentation de l’entreprise
why: Chaque sous-critère devient un titre. Le jury trouve tout de suite où mettre ses points.
@num Le moins-disant est à 800 k€, toi à 1 000 k€. Le prix vaut 50 points. Quelle est ta note ? | points | 40 | 0
hint: 50 × 800 ÷ 1 000.
sol: 40 points sur 50.
@qcm Quelle phrase s’adresse le mieux à l’exploitant ?
+ « Vous changez cette carte sans outil, et le programme revient tout seul »
- « Notre groupe existe depuis 1950 »
- « L’automate est de dernière génération »
- « Nous respectons l’IEC 62443 »
why: Il pense à sa nuit d’astreinte. Montre-lui le geste qu’il fera.
@qcm Le jury demande une fonction qui n’est pas dans ton offre. Que réponds-tu ?
+ « C’est faisable. Je vous confirme le coût et le délai par écrit avant jeudi. »
- « Oui, c’est compris »
- « Non, ce n’est pas dans le cahier des charges »
- « Cela dépend »
why: Tu restes ouvert, sans rien donner. La réponse écrite protège tout le monde.
`;
}
