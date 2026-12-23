// Simulateurs du poste en phase offre. Mêmes outils que sims.js. Tous les prix sont inventés pour l'exercice.
{
const { f, q, reglages, cadre, verdict, svg } = SIMK, { T, L } = SVGK;
const cadreR = (x, y, w, h, c, s = 'none', d = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" fill="${c}" stroke="${s}" stroke-width="1.5" ${d ? `stroke-dasharray="${d}"` : ''}/>`;

// ---------- Le chemin de croix : une croix par tâche
const LOTS = [['GC', 'Génie civil'], ['Élec.', 'Électricité, ton lot'], ['Proc.', 'Procédé'], ['Client', 'Client']];
const TACHES = [
  ['Creuser et reboucher les tranchées', [0], 60, 'Le génie civil a les engins. Toi, tu donnes le tracé.'],
  ['Poser fourreaux et chambres de tirage', [0], 81, 'Ils se posent tranchée ouverte, donc par celui qui creuse. Toi, tu donnes le nombre et la taille.'],
  ['Boucle de terre en fond de fouille', [0, 1], 12, 'Les deux se défendent. L’essentiel est de l’écrire : elle se pose avant le béton.'],
  ['Prévoir les trous dans les murs', [0], 8, 'Le génie civil les réalise, sur ton plan de réservations.'],
  ['Reboucher coupe-feu après le tirage', [1], 15, 'Celui qui tire les câbles passe en dernier. C’est l’oubli le plus fréquent.'],
  ['Fournir les moteurs des pompes', [2], 90, 'Le moteur arrive avec la pompe. Toi, tu écris ses exigences électriques.'],
  ['Raccorder les moteurs, vérifier leur sens', [1], 25, 'Le raccordement est à toi. L’essai se fait avec le procédé.'],
  ['Percer et souder les prises des capteurs', [2], 18, 'Le trou dans le tuyau appartient au tuyauteur.'],
  ['Câbler et régler les capteurs', [1], 22, 'À partir de la prise, le capteur est à toi.'],
  ['Payer le raccordement au réseau public', [3], 70, 'Souvent le client, mais jamais sans l’écrire. À vérifier dans le cahier des charges.']
];
SIMS.croix = { t: 'Le chemin de croix', d: 'Dix tâches, quatre entreprises. Mets une croix par ligne, puis vérifie.', lec: 'm16-3', run(el) {
  const [v, c] = cadre(el), G = TACHES.map(() => new Set()); let vu = 0;
  const des = () => {
    const vides = TACHES.filter((_, i) => !G[i].size), dbl = G.filter(g => g.size > 1).length, bons = TACHES.filter((t, i) => G[i].size == 1 && t[1].includes([...G[i]][0])).length;
    v.innerHTML = `<table class="croix"><thead><tr><th>Tâche</th>${LOTS.map(([a, b]) => `<th><abbr title="${b}">${a}</abbr></th>`).join('')}</tr></thead><tbody>${TACHES.map((t, i) => { const ok = G[i].size == 1 && t[1].includes([...G[i]][0]); return `<tr class="${vu ? ok ? 'ok' : 'ko' : ''}"><td>${t[0]}</td>${LOTS.map((l, k) => `<td><button type="button" data-i="${i}" data-l="${k}" aria-pressed="${G[i].has(k)}" aria-label="${t[0]} : ${l[1]}">${G[i].has(k) ? '×' : ''}</button></td>`).join('')}</tr>${vu ? `<tr class="dit ${ok ? 'ok' : 'ko'}"><td colspan="5"><b>${ok ? 'Oui.' : G[i].size > 1 ? 'Deux croix, donc une dispute.' : G[i].size ? 'Pas le bon.' : 'Oubliée.'}</b> ${t[3]}</td></tr>` : ''}`; }).join('')}</tbody></table>`;
    c.innerHTML = `<p class="gros">${f(vides.reduce((s, t) => s + t[2], 0))} k€</p><p>C’est le montant que <b>personne</b> n’a chiffré : ${vides.length} tâche${vides.length > 1 ? 's' : ''} sans croix.</p>${dbl ? `<p class="msg ko">${dbl} ligne${dbl > 1 ? 's ont' : ' a'} deux croix : chacun croira que c’est l’autre, ou le client paiera deux fois.</p>` : ''}${vu ? `<p class="msg ${bons == 10 ? 'ok' : ''}"><b>${bons} sur 10.</b> ${bons == 10 ? 'Tout le monde peut chiffrer. Fais signer le tableau.' : 'Corrige les autres : la raison est écrite sous chaque ligne.'}</p>` : ''}<div class="rangee"><button type="button" class="btn act" data-ver>Vérifier</button><button type="button" class="btn sec" data-raz>Recommencer</button></div><p class="petit">GC : génie civil. Élec. : ton lot. Proc. : pompes et tuyaux. Une autre répartition est possible, si elle est écrite et signée.</p>`;
  };
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.i) { const g = G[b.dataset.i], k = +b.dataset.l; g.has(k) ? g.delete(k) : g.add(k); } if ('ver' in b.dataset) vu = 1; if ('raz' in b.dataset) { G.forEach(g => g.clear()); vu = 0; } const s = b.dataset.i && `[data-i="${b.dataset.i}"][data-l="${b.dataset.l}"]`; des(); if (s) q(v, s).focus({ preventScroll: true }); };
  des(); return () => { el.onclick = null; };
} };

// ---------- Le local électrique, à l'échelle
SIMS.local = { t: 'Dimensionner le local électrique', d: 'Colonnes, passages, chaleur : regarde la surface changer.', lec: 'm18-1', run(el) {
  const [v, c] = cadre(el), st = { n: 9, d: 'ligne', a: 1, p: 1.2, r: 1, w: 12, t: 25 };
  reglages(c, [['n', 'Colonnes utiles', 'n', [4, 20, 1]], ['d', 'Disposition', 'c', [['ligne', 'Une rangée'], ['face', 'Face à face']]], ['p', 'Passage devant', 'r', [.6, 1.8, .1], 'm'], ['a', 'Accès derrière', 'c', [[1, 'Oui'], [0, 'Non']]], ['r', 'Place pour 20 % de plus', 'c', [[1, 'Oui'], [0, 'Non']]], ['w', 'Chaleur dégagée', 'r', [2, 40, 1], 'kW'], ['t', 'Température dehors, l’été', 'r', [15, 42, 1], '°C']], st, s => {
    const tot = s.n + (s.r ? Math.ceil(s.n * .2) : 0), face = s.d == 'face', k = face ? Math.ceil(tot / 2) : tot, Lg = k * .8 + 2, D = s.a ? .7 : 0, W = face ? 1.2 + s.p + 2 * D : .6 + s.p + D, S = Lg * W, e = Math.min(380 / Lg, 190 / W), x0 = (400 - Lg * e) / 2, H = W * e + 62;
    let b = cadreR(x0, 26, Lg * e, W * e, 'var(--soft)', 'var(--ink)');
    const rang = (y, a) => Array.from({ length: k }, (_, i) => { const nb = a + i, vide = nb >= s.n, hors = nb >= tot; return hors ? '' : cadreR(x0 + (1 + i * .8) * e, 26 + y * e, .8 * e - 2, .6 * e, vide ? 'transparent' : 'var(--deep)', vide ? 'var(--aqua)' : 'none', vide ? '4 3' : ''); }).join('');
    b += rang(D, 0) + (face ? rang(D + .6 + s.p, k) : '');
    const ym = 26 + (D + .6 + s.p / 2) * e; b += T(200, ym + 5, `passage ${f(s.p, 2)} m`, { s: 13, b: 1, c: s.p < .7 ? 'var(--coral)' : 'var(--ink)' });
    b += `<rect x="${x0 - 3}" y="${ym - .45 * e}" width="6" height="${.9 * e}" fill="var(--coral)"/>` + T(200, 17, `${f(Lg, 2)} m`, { s: 13, b: 1 }) + T(200, W * e + 45, `${f(W, 2)} m de large, porte en rouge`, { s: 13, c: 'var(--mut)' });
    const dT = 35 - s.t, air = s.w * 1000 / .34 / dT, clim = dT < 3, pOk = face ? s.p >= 1.5 : s.p >= 1.2;
    v.innerHTML = svg(H, b, `Plan du local : ${f(Lg, 1)} sur ${f(W, 1)} mètres`) + `<p class="gros">${f(S, 1)} m²</p><p>À 1 800 € le mètre carré, le local coûte <b>${f(S * 1.8)} k€</b>. Les tableaux n’occupent que ${f(tot * .48 / S * 100)} % de la surface.</p>
    <ul class="verdicts">${verdict(pOk, 'Passage', s.p < .7 ? 'Sous 0,70 m, on ne passe plus. C’est refusé.' : pOk ? 'On sort un tiroir, et on peut encore s’enfuir.' : face ? 'Deux tiroirs ouverts face à face se touchent. Vise 1,50 m.' : 'On passe, mais on ne sort pas un tiroir. Vise 1,20 m.')}${verdict(s.r, 'Avenir', s.r ? `${tot - s.n} colonne${tot - s.n > 1 ? 's' : ''} de plus ${tot - s.n > 1 ? 'ont' : 'a'} déjà sa place au mur.`.replace('ont déjà sa', 'ont déjà leur') : 'Dans dix ans, il faudra casser un mur.')}${verdict(!clim, 'Chaleur', clim ? `Dehors, ${f(s.t)} °C pour 35 °C admis dedans : ventiler ne sert plus. Climatisation.` : `Ventilation de ${f(air)} m³/h, avec des filtres.${air > 8000 ? ' C’est énorme : compare avec une climatisation.' : ''}`)}${s.a ? '' : verdict(1, 'Accès', 'Tableaux contre le mur : écris « accès par l’avant » dans la demande au tableautier.')}</ul>`;
  });
} };

// ---------- La tranchée en coupe
SIMS.tranchee = { t: 'Couper la tranchée', d: 'Choisis les câbles et la réserve. La coupe et le prix suivent.', lec: 'm18-3', run(el) {
  const [v, c] = cadre(el), st = { p: 6, s: 2, r: 30, v: 0 };
  reglages(c, [['p', 'Câbles de puissance', 'n', [1, 12, 1]], ['s', 'Câbles de signaux', 'n', [0, 6, 1]], ['r', 'Fourreaux vides', 'c', [[0, 'Aucun'], [20, '20 %'], [30, '30 %']]], ['v', 'Au-dessus', 'c', [[0, 'Espace vert'], [1, 'Route']]]], st, s => {
    const np = Math.ceil(s.p * (1 + s.r / 100) - 1e-9), ns = Math.ceil(s.s * (1 + s.r / 100) - 1e-9), cp = Math.min(4, np), cs = Math.min(2, ns), lp = Math.ceil(np / 4), ls = Math.ceil(ns / 2), couv = s.v ? .85 : .6, h = Math.max(lp * .2, ls * .13), W = cp * .2 + (cs ? .25 + cs * .13 : 0) + .2, D = couv + h + .1, e = 148, y0 = 34, x0 = 200 - W * e / 2;
    let b = cadreR(0, y0, 400, D * e + 26, 'color-mix(in srgb, var(--mud) 26%, var(--bg))') + (s.v ? cadreR(0, y0, 400, 12, 'var(--ink)') : cadreR(0, y0 - 4, 400, 8, 'var(--ok)')) + cadreR(x0, y0 + (s.v ? 12 : 4), W * e, D * e - (s.v ? 12 : 4), 'color-mix(in srgb, var(--mud) 48%, var(--bg))') + cadreR(x0, y0 + (couv - .05) * e, W * e, (h + .15) * e, 'light-dark(#f1dfae,#8f7a3f)');
    b += L(`M${x0 + 4} ${y0 + (couv - .2) * e}H${x0 + W * e - 4}`, 'var(--coral)', 4, 'stroke-dasharray="10 5"');
    const tube = (x, y, d, plein, col) => `<circle cx="${x}" cy="${y}" r="${d / 2 * e - 1}" fill="var(--bg)" stroke="${col}" stroke-width="2.5"/>` + (plein ? `<circle cx="${x}" cy="${y}" r="${d / 2 * e * .55}" fill="${col}"/>` : '');
    for (let i = 0; i < np; i++) b += tube(x0 + (.2 + (i % 4) * .2) * e, y0 + (couv + h - .1 - Math.floor(i / 4) * .2) * e, .16, i < s.p, 'var(--coral)');
    for (let i = 0; i < ns; i++) b += tube(x0 + (.1 + cp * .2 + .25 + .065 + (i % 2) * .13) * e, y0 + (couv + h - .065 - Math.floor(i / 2) * .13) * e, .11, i < s.s, 'var(--aqua)');
    b += T(8, 20, s.v ? 'Route' : 'Espace vert', { a: 'start', s: 13, b: 1 }) + T(x0 - 8, y0 + (couv - .2) * e + 5, 'grillage', { a: 'end', s: 12.5, b: 1 }) + T(x0 + W * e + 8, y0 + couv * e / 2 + 5, `${f(couv, 2)} m`, { a: 'start', s: 13, b: 1 }) + T(200, y0 + D * e + 19, `largeur ${f(W, 2)} m, fond à ${f(D, 2)} m`, { s: 13, b: 1 });
    const vol = W * D, prix = vol * 110 + (np + ns) * 9, vides = np + ns - s.p - s.s, seul = .4 * (couv + .3) * 110 + 9;
    v.innerHTML = svg(y0 + D * e + 26, b, 'Coupe de la tranchée') + `<p class="petit">Rouge : puissance. Bleu : signaux. Cercle vide : fourreau en réserve. Entre les deux familles : 0,25 m.</p>`;
    q(c, '#bil')?.remove(); c.insertAdjacentHTML('beforeend', `<div id="bil"><p class="gros">${f(prix)} € par mètre</p><p>${np + ns} fourreaux, ${f(vol, 2)} m³ de terre par mètre.</p>${vides ? `<p class="msg ok">Tes ${vides} fourreau${vides > 1 ? 'x' : ''} vide${vides > 1 ? 's' : ''} : <b>${f(vides * 9)} €</b> de tube par mètre. Rouvrir plus tard pour un seul câble : <b>${f(seul)} €</b> par mètre.</p>` : `<p class="msg ko">Aucune réserve. Le premier câble oublié coûtera <b>${f(seul)} €</b> par mètre, sans compter la route coupée.</p>`}<p class="petit">Prix d’exercice : 110 € par m³ ouvert et rebouché, 9 € par mètre de fourreau.</p></div>`);
  });
} };

// ---------- La matrice des risques : quelles actions paient ?
const RISQ = [
  ['Bilan du procédé qui augmente', .3, 70, 'Date de gel écrite', 0, .15, 70],
  ['Raccordement en retard', .3, 60, 'Groupe de location réservé', 15, .3, 20],
  ['Harmoniques trop fortes', .2, 50, 'Étude dès maintenant', 4, .05, 50],
  ['Conduite inconnue', .4, 35, 'Détection avant travaux', 6, .1, 35],
  ['Crue pendant le chantier', .1, 150, 'Travaux hors saison des crues', 3, .03, 150],
  ['Cuivre qui augmente', .4, 25, 'Achat anticipé', 8, .2, 25],
  ['Tableau livré en retard', .25, 40, 'Deuxième fournisseur prêt', 2, .1, 40],
  ['Vannes oubliées', .5, 45, 'Question au client', 0, .1, 45]
];
window.RISQUES = RISQ;
SIMS.risques = { t: 'La matrice des risques', d: 'Chaque action coûte. Garde seulement celles qui rapportent.', lec: 'm20-1', run(el) {
  const [v, c] = cadre(el), A = RISQ.map(() => 0), val = (r, a) => a ? r[5] * r[6] + r[4] : r[1] * r[2], best = RISQ.reduce((s, r) => s + Math.min(val(r, 0), val(r, 1)), 0);
  const des = () => {
    const X = p => 44 + p * 620, Y = i => 236 - Math.min(i, 160) * 1.24, prov = RISQ.reduce((s, r, i) => s + (A[i] ? r[5] * r[6] : r[1] * r[2]), 0), act = RISQ.reduce((s, r, i) => s + (A[i] ? r[4] : 0), 0), pire = RISQ.reduce((s, r, i) => s + (A[i] ? r[6] : r[2]), 0), tot = prov + act;
    let b = [0, .1, .2, .3, .4, .5].map(p => L(`M${X(p)} 28V236`, 'var(--line2)', 1) + T(X(p), 252, `${f(p * 100)} %`, { s: 12.5, c: 'var(--mut)' })).join('') + [0, 50, 100, 150].map(i => L(`M44 ${Y(i)}H372`, 'var(--line2)', 1) + T(38, Y(i) + 4, i, { a: 'end', s: 12.5, c: 'var(--mut)' })).join('') + T(4, 16, 'Coût en k€', { a: 'start', s: 12.5, b: 1 }) + T(372, 268, 'Chances que cela arrive', { a: 'end', s: 12.5, b: 1 });
    b += RISQ.map((r, i) => { const p = A[i] ? r[5] : r[1], m = A[i] ? r[6] : r[2], e = p * m; return `<g style="transition:transform .5s;transform:translate(${X(p)}px,${Y(m)}px)"><circle r="${8 + Math.sqrt(e) * 1.7}" fill="${A[i] ? 'var(--ok)' : 'var(--coral)'}" fill-opacity=".82"/>${T(0, 5, i + 1, { s: 14, b: 1, c: 'light-dark(#fff,#04191f)' })}</g>`; }).join('');
    v.innerHTML = svg(274, b, 'Carte des huit risques : chances et coût') + `<p class="gros">${f(tot, 1)} k€ à prévoir</p><p>Provision <b>${f(prov, 1)} k€</b> + actions <b>${f(act)} k€</b>. Si tout arrivait en même temps : ${f(pire)} k€.</p>${Math.abs(tot - best) < .05 ? '<p class="msg ok"><b>C’est le minimum.</b> Deux actions ne se remboursent pas. Regarde quand même celle du raccordement : elle coûte 3 k€ de plus, mais elle retire 40 k€ au pire cas. C’est un choix, pas un calcul.</p>' : `<p class="msg">Tu peux encore gagner <b>${f(tot - best, 1)} k€</b>.</p>`}`;
    c.innerHTML = `<h4>Tes actions</h4>${RISQ.map((r, i) => `<label class="coche"><input type="checkbox" data-r="${i}" ${A[i] ? 'checked' : ''}><span><b>${i + 1}. ${r[0]}</b><br>${r[3]}, ${r[4] ? f(r[4]) + ' k€' : 'gratuit'}</span></label>`).join('')}`;
  };
  el.onchange = e => { const i = e.target.dataset.r; if (i == null) return; A[i] = e.target.checked ? 1 : 0; des(); q(c, `[data-r="${i}"]`).focus({ preventScroll: true }); };
  des(); return () => { el.onchange = null; };
} };

// ---------- Ouvrir les enveloppes : gagner, et ne pas perdre d'argent
const CHOIX = {
  tr: ['Transformateurs', { a: ['2 × 1 250 kVA', 0, 0, 0, 'Conforme, sans excès.'], b: ['2 × 1 000 kVA', -9, 0, 0, 'Un seul ne porte pas tout avec 20 % de réserve : l’exigence n’est pas tenue, l’offre est **écartée**.'], c: ['2 × 1 600 kVA', 18, 0, 0, 'Plus gros que demandé. Le jury ne donne pas de points pour cela.'] }],
  va: ['Variateurs', { a: ['Standard partout', 0, 0, 60, 'Les harmoniques dépassent la limite : le jury le voit, et tu devras ajouter des filtres après.'], b: ['Actifs sur les plus gros', 45, 5, 0, 'La limite est tenue, au bon endroit.'], c: ['Actifs partout', 95, 5.5, 0, 'La limite est tenue, mais les petits moteurs n’en avaient pas besoin.'] }],
  lo: ['Local électrique', { a: ['Au plus serré', -25, -4, 30, 'Pas de place pour intervenir : l’exploitant sanctionne, et il faudra casser un mur.'], b: ['Juste, avec une extension', 0, 3, 0, 'L’exploitant voit qu’il pourra travailler et grandir.'], c: ['Très grand', 40, 1.5, 0, 'Du confort, payé cher.'] }],
  me: ['Mémoire technique', { a: ['Le cahier des charges recopié', 0, 0, 0, 'Le jury n’apprend rien. Aucun point de plus.'], b: ['Des bénéfices prouvés', 6, 9, 0, 'Chaque sous-critère a sa réponse et sa preuve. C’est l’argent le mieux dépensé de l’offre.'], c: ['Cent pages de catalogue', 14, 3, 0, 'Le jury cherche ses réponses, et n’en trouve que trois.'] }],
  pr: ['Provision', { a: ['Aucune', 0, 0, 0, 'Les risques arrivent quand même. Tu les paies sur ta marge.', 0], b: ['Les risques chiffrés', 90, 0, 0, 'Elle couvre ce qui arrive en moyenne.', 90], c: ['Le double, par peur', 180, 0, 0, 'Tu dors bien, mais ton prix monte.', 180] }],
  ma: ['Marge', { a: ['4 %', 0, 0, 0, 'Peu de place pour la moindre surprise.', .04], b: ['8 %', 0, 0, 0, 'Raisonnable.', .08], c: ['14 %', 0, 0, 0, 'Possible seulement si ta note technique écrase les autres.', .14] }]
};
const RIVAUX = [['Alpha', 1955, 38], ['Bêta', 2090, 52], ['Gamma', 2240, 54]];
window.ENV = { CHOIX, joue(s) {
  const K = ['tr', 'va', 'lo', 'me'].map(k => CHOIX[k][1][s[k]]), cout = 1720 + K.reduce((t, x) => t + x[1], 0), tech = 36 + K.reduce((t, x) => t + x[2], 0), pv = CHOIX.pr[1][s.pr][5], ma = CHOIX.ma[1][s.ma][5], prix = (cout + pv) / (1 - ma), hors = s.tr == 'b', surprises = 90 + K.reduce((t, x) => t + x[3], 0);
  const L = [...RIVAUX, ...(hors ? [] : [['Toi', prix, tech]])], bas = Math.min(...L.map(x => x[1])), R = L.map(([n, p, t]) => ({ n, p, t, np: 40 * bas / p, tot: t + 40 * bas / p })).sort((a, b) => b.tot - a.tot);
  return { cout, tech, prix, hors, R, rang: hors ? 0 : R.findIndex(x => x.n == 'Toi') + 1, surprises, reste: prix - cout - surprises };
} };
SIMS.enveloppes = { t: 'Ouvre les enveloppes', d: 'Compose ton offre pour Trois-Rives, affronte trois concurrents, puis vois si tu gagnes de l’argent.', lec: 'm21-1', run(el) {
  const [v, c] = cadre(el), st = { tr: 'a', va: 'a', lo: 'a', me: 'a', pr: 'a', ma: 'b' }; let ouvert = 0;
  const vueR = () => {
    const r = ENV.joue(st);
    if (!ouvert) { v.innerHTML = `<p class="gros">${f(r.prix)} k€</p><p>C’est ton prix pour l’instant. Le marché : technique 60 points, prix 40 points.</p><p>Trois concurrents ont remis leur offre. Tu ne connais pas leurs prix. Fais tes six choix, puis ouvre les enveloppes.</p>`; return; }
    const g = r.rang == 1, mx = 100;
    v.innerHTML = `<h3 style="margin-bottom:12px">${r.hors ? 'Ton offre est écartée' : g ? 'Tu remportes le marché' : `Tu finis ${r.rang == 2 ? 'deuxième' : r.rang == 3 ? 'troisième' : 'dernier'}`}</h3>${r.hors ? '<p class="msg ko">Une exigence du cahier des charges n’est pas tenue. Personne n’a lu ton prix.</p>' : ''}<div class="env">${r.R.map(x => `<div class="${x.n == 'Toi' ? 'moi' : ''}"><span>${x.n}</span><i><b style="width:${x.t / mx * 100}%"></b><b class="p" style="width:${x.np / mx * 100}%"></b></i><em>${f(x.tot, 1)}</em><small>${f(x.p)} k€, technique ${f(x.t, 1)}, prix ${f(x.np, 1)}</small></div>`).join('')}</div><p class="petit">Foncé : note technique. Clair : note du prix. Sur 100.</p>${g ? `<h4>Deux ans plus tard, le chantier est fini</h4><p>Coût : ${f(r.cout)} k€. Mauvaises surprises : ${f(r.surprises)} k€.</p><p class="msg ${r.reste > 60 ? 'ok' : 'ko'}"><b>${r.reste >= 0 ? `Il reste ${f(r.reste)} k€` : `Tu as perdu ${f(-r.reste)} k€`}.</b> ${r.reste > 60 ? 'Gagner, et gagner de l’argent : c’est le métier.' : 'Tu as gagné le marché, pas l’argent. Où sont passés tes risques ?'}</p>` : ''}<h4>Ce que le jury et le chantier disent de tes choix</h4><ul class="verdicts">${Object.entries(CHOIX).map(([k, [t, o]]) => `<li><b></b><span><strong>${t} : ${o[st[k]][0]}</strong><br>${o[st[k]][4].replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</span></li>`).join('')}</ul>`;
  };
  reglages(c, Object.entries(CHOIX).map(([k, [t, o]]) => [k, t, 'c', Object.entries(o).map(([a, x]) => [a, x[0]])]), st, vueR);
  q(el, '.sim').classList.add('avant'); c.insertAdjacentHTML('beforeend', '<button type="button" class="btn act" data-ouvre>Ouvrir les enveloppes</button>');
  q(c, '[data-ouvre]').addEventListener('click', () => { ouvert = 1; vueR(); v.tabIndex = -1; v.focus({ preventScroll: true }); if (v.getBoundingClientRect().top > innerHeight * .5 || v.getBoundingClientRect().bottom < 200) v.scrollIntoView({ block: 'start' }); });
} };
}
