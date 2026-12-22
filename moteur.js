/* Moteur : lecture des cours, mise en forme, mémoire.
Format d'un cours :
  # id | titre | résumé | x          module
  ## id | titre | minutes            leçon
  @sit, @idee, @pas, @ex, @piege, @dire  Titre, puis texte
  @fig nom | titre        @sim nom | titre
  @num question | unité | réponse | tolérance %    puis hint: et sol:
  @qcm question           puis + bonne, - fausses, why:
  @libre question         puis modele:
  Un + après le mot (@num+) marque une question ajoutée plus tard : son identifiant est à part,
  pour ne pas décaler ceux des questions déjà répondues.
Texte : **gras**, listes « - » et « 1. », tableaux « | », formules « = ». */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fine = s => s.replace(/ ([?!:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=(\d{3}(?!\d)|kVA|kW|kvar|kA|kV|MVA|mm|mA|mΩ|k€|A\b|V\b|m\b|s\b|h\b|Hz|Ω))/g, '$1\u00a0');
const inl = s => fine(esc(s)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
function md(t) {
  const out = []; let l = null;
  const ferme = () => { if (!l) return; if (l.k == 't') { const r = l.i; out.push(`<div class="scroll"><table><thead><tr>${r[0].map(c => `<th>${inl(c)}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(x => `<tr>${x.map(c => `<td>${inl(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); } else if (l.k == 'f') out.push(`<div class="formule">${l.i.map(x => `<span>${inl(x)}</span>`).join('')}</div>`); else if (l.k == 'p') out.push(`<p>${l.i.map(inl).join('<br>')}</p>`); else out.push(`<${l.k}>${l.i.map(x => `<li>${inl(x)}</li>`).join('')}</${l.k}>`); l = null; };
  for (const x of t.split('\n')) {
    let m; const add = (k, v) => { if (!l || l.k != k) { ferme(); l = { k, i: [] }; } l.i.push(v); };
    if (!x.trim()) ferme(); else if (x.startsWith('| ')) add('t', x.trim().replace(/^\||\|$/g, '').split('|').map(s => s.trim())); else if (x.startsWith('- ')) add('ul', x.slice(2)); else if (m = x.match(/^\d+\. (.*)/)) add('ol', m[1]); else if (x.startsWith('= ')) add('f', x.slice(2)); else add('p', x);
  }
  ferme(); return out.join('');
}
function lire(txt) {
  const M = []; let m, le, b;
  for (const x of txt.trim().split('\n')) {
    if (x.startsWith('## ')) { const [id, t, mn] = x.slice(3).split(' | '); le = { id, t, mn: +mn, e: [], m, n: 0, p: 0 }; m.l.push(le); b = null; }
    else if (x.startsWith('# ')) { const [id, t, d] = x.slice(2).split(' | '); m = { id, t, d, l: [] }; M.push(m); le = b = null; }
    else if (x.startsWith('@')) {
      const i = x.indexOf(' '), plus = x[i - 1] == '+', k = x.slice(1, plus ? i - 1 : i), r = x.slice(i + 1); b = { k, t: r, x: [], id: le.id + (plus ? '-p' + le.p++ : '-' + le.n++) }; le.e.push(b);
      if (k == 'fig' || k == 'sim') { const [n, t] = r.split(' | '); b.n = n; b.t = t; }
      if (k == 'num') { const p = r.split(' | '); b.t = p[0]; b.u = p[1]; b.r = +p[2]; b.tol = +p[3]; }
      if (k == 'qcm') b.o = [];
    } else if (b) {
      const c = x.match(/^(hint|sol|why|modele): (.*)/);
      if (c) b[c[1]] = c[2]; else if (b.k == 'qcm' && /^[+-] /.test(x)) b.o.push([x.slice(2), x[0] == '+']); else b.x.push(x);
    }
  }
  M.forEach(m => m.l.forEach(l => l.e.forEach(e => { e.x = e.x.join('\n').trim(); }))); return M;
}
// Mémoire : dictionnaire clé -> [valeur, heure]. Enregistré ici et, si possible, dans le compte.
const Mem = {
  d: {}, cb: [], pret: false, etat: 'local',
  init() { try { this.d = JSON.parse(localStorage.getItem('eic-memoire') || '{}'); } catch { } },
  get(k, def) { return k in this.d ? this.d[k][0] : def; },
  set(k, v) { this.d[k] = [v, Date.now()]; this.local(); clearTimeout(this.tm); this.tm = setTimeout(() => this.pousse(), 1800); },
  keys(p) { return Object.keys(this.d).filter(k => k.startsWith(p) && this.d[k][0] != null); },
  local() { try { localStorage.setItem('eic-memoire', JSON.stringify(this.d)); } catch { } },
  fusion(o) { let n = 0; for (const k in o) if (!this.d[k] || o[k][1] > this.d[k][1]) { this.d[k] = o[k]; n++; } if (n) this.local(); return n; },
  async compte() {
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return;
      this.doc = ['progres', 'textes'].map(n => db.doc(`data/users/${id}/${n}`));
      for (const r of this.doc) r.onSnapshot(s => { if (s.exists) { try { if (this.fusion(JSON.parse(s.data().j))) this.cb.forEach(f => f()); } catch { } } if (!s.metadata?.fromCache) { r.vu = 1; this.vus = (this.vus || 0) | (r === this.doc[0] ? 1 : 2); if (this.vus == 3 && !this.pret) { this.pret = true; this.etat = 'compte'; this.pousse(); this.cb.forEach(f => f()); } } }, () => { });
    } catch { }
  },
  async pousse() {
    if (!this.pret) return; if (this.occ) { this.encore = 1; return; } this.occ = 1;
    const tx = k => /^(t|e|p):/.test(k), P = [{}, {}]; for (const k in this.d) P[+tx(k)][k] = this.d[k];
    for (const i of [0, 1]) { const j = JSON.stringify(P[i]); if (j != this['j' + i] && j != '{}') { try { await this.doc[i].set({ j }); this['j' + i] = j; this.etat = 'compte'; } catch { this.etat = 'erreur'; } } }
    this.occ = 0; if (this.encore) { this.encore = 0; this.pousse(); }
  }
};
