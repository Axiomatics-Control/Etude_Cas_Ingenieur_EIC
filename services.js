/* Claude, dictée, voix et partage entre appareils.
Les clés restent dans le navigateur (eic-cle, eic-jeton). Elles ne sont jamais écrites dans le code ni dans le dépôt. */
const lis = (k, d = null) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, ecris = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { } };

// ---------- Claude : appel direct à l'API, avec la clé de la personne
const MODELES = { 'claude-sonnet-5-6': ['Sonnet 5.6 : rapide et précis', 2, 10], 'claude-opus-5-6': ['Opus 5.6 : le plus exigeant, deux fois plus cher', 4, 20], 'claude-haiku-5-5': ['Haiku 5.5 : le moins cher, avis plus simple', .1, .5] }; // dollars par million de jetons, décembre 2026
const Claude = {
  get cle() { return lis('eic-cle')?.k || ''; },
  get modele() { const m = lis('eic-modele'); return m in MODELES ? m : 'claude-sonnet-5-6'; },
  pose(k, local) { ecris('eic-cle', { k, t: Date.now(), local: local ? 1 : 0 }); },
  compte(u, m) { const [, a, b] = MODELES[m], d = lis('eic-depense', 0); ecris('eic-depense', d + ((u.input_tokens || 0) * a + (u.output_tokens || 0) * b) / 1e6); },
  async appel(prompt, { onText, effort = 'medium', max = 16000, cle = this.cle, signal } = {}) {
    const m = this.modele; let r;
    try {
      r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', signal, headers: { 'x-api-key': cle, 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true', 'content-type': 'application/json' }, body: JSON.stringify({ model: m, max_tokens: max, stream: true, output_config: { effort }, messages: [{ role: 'user', content: prompt }] }) });
    } catch { throw { code: 'reseau' }; }
    if (!r.ok) { let e = {}; try { e = (await r.json()).error || {}; } catch { } throw { code: /credit balance/i.test(e.message) ? 'credit' : r.status == 401 ? 'cle' : r.status == 403 ? 'droit' : r.status == 429 ? 'rate_limited' : r.status >= 500 ? 'occupe' : /workspace/i.test(e.message) ? 'espace' : 'refus', msg: e.message }; }
    const L = r.body.getReader(), D = new TextDecoder(), u = {}; let buf = '', text = '', stop = '';
    try {
      for (; ;) {
        const { done, value } = await L.read(); if (done) break; buf += D.decode(value, { stream: true });
        const l = buf.split('\n'); buf = l.pop();
        for (const x of l) {
          if (!x.startsWith('data:')) continue; let d; try { d = JSON.parse(x.slice(5)); } catch { continue; }
          if (d.type == 'error') throw { code: 'occupe', msg: d.error?.message };
          if (d.type == 'message_start') Object.assign(u, d.message?.usage); if (d.type == 'message_delta') { Object.assign(u, d.usage); stop = d.delta?.stop_reason || stop; }
          if (d.type == 'content_block_delta' && d.delta?.type == 'text_delta') { text += d.delta.text; onText?.({ text }); }
        }
      }
    } catch (e) { throw e?.code ? e : { code: 'reseau' }; } finally { this.compte(u, m); }
    if (!text.trim()) throw { code: stop == 'refusal' ? 'refus' : 'vide' }; return { text };
  }
};
const objetJSON = t => { const i = t.indexOf('{'), j = t.lastIndexOf('}'); return JSON.parse(t.slice(i, j + 1)); };
const moteurClaude = () => Object.assign((p, o) => Claude.appel(p, o), { json: async (p, o = {}) => { o = { ...o, onText: null }; const { text } = await Claude.appel(p, o); try { return objetJSON(text); } catch { const r = await Claude.appel(p + '\n\nImportant : réponds avec un seul objet JSON valide, sans aucun texte autour.', o); try { return objetJSON(r.text); } catch { throw { code: 'vide' }; } } } });
const ERREURS = {
  cle: 'Claude refuse cette clé. Vérifie-la dans « Claude et mes appareils ».', credit: 'Ta clé est bonne, mais ton compte Claude Console n’a plus de crédit. Ajoutes-en, puis recommence.', droit: 'Cette clé n’a pas le droit d’utiliser ce modèle. Change de modèle, ou crée une autre clé.', espace: 'Cette clé vise toute l’organisation. Crée-en une avec un espace de travail précis, par exemple « Default ».',
  rate_limited: 'Trop de demandes d’affilée. Attends une minute, puis recommence.', occupe: 'Claude est très demandé en ce moment. Recommence dans une minute.', reseau: 'Pas de connexion avec Claude. Vérifie ton réseau, puis recommence.', vide: 'La réponse de Claude est arrivée incomplète. Recommence.', refus: 'Claude n’a pas pu traiter cette demande. Reformule, puis recommence.'
};
const errIA = e => ERREURS[e?.code] || 'Claude n’a pas pu répondre. Vérifie ta connexion et recommence.';

// ---------- Voix et dictée du navigateur
const voixDispo = () => 'speechSynthesis' in window ? { speak: async (t, o) => { const l = o?.language == 'en' ? 'en' : 'fr', V = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith(l)), u = new SpeechSynthesisUtterance(t); speechSynthesis.cancel(); u.lang = l == 'en' ? 'en-GB' : 'fr-FR'; u.voice = V.find(v => /natural|premium|enhanced|google/i.test(v.name)) || V.find(v => v.lang.replace('_', '-') == u.lang) || V[0] || null; speechSynthesis.speak(u); } } : null;
const dicteeDispo = () => {
  const S = window.SpeechRecognition || window.webkitSpeechRecognition; if (!S) return null; let r = null; const F = { p: [], f: [], s: [], e: [] }, on = k => f => { F[k].push(f); return () => { F[k] = F[k].filter(x => x != f); }; };
  return {
    onPartial: on('p'), onFinal: on('f'), onState: on('s'), onError: on('e'),
    async start(langue) {
      r = new S(); r.lang = langue == 'en' ? 'en-GB' : 'fr-FR'; r.continuous = true; r.interimResults = true; let n = 0;
      r.onresult = e => { let p = ''; for (let i = n; i < e.results.length; i++) { const t = e.results[i][0].transcript.trim(); if (e.results[i].isFinal) { n = i + 1; if (t) F.f.forEach(f => f({ text: t })); } else p += t + ' '; } F.p.forEach(f => f({ text: p.trim() })); };
      r.onerror = e => { if (e.error != 'no-speech' && e.error != 'aborted') F.e.forEach(f => f(e.error)); }; r.onend = () => F.s.forEach(f => f({ state: 'idle' })); r.start();
    },
    async stop() { r?.stop(); }
  };
};

// ---------- Partage entre appareils : un gist secret du compte GitHub, chiffré avec le jeton
const Partage = {
  etat: '', NOM: 'ingenieur-eic.json', API: 'https://api.github.com/gists',
  get jeton() { return lis('eic-jeton', ''); },
  async req(u, o = {}) { let r; try { r = await fetch(u, { ...o, cache: 'no-store', headers: { Authorization: 'Bearer ' + this.jeton, Accept: 'application/vnd.github+json', ...(o.body ? { 'Content-Type': 'application/json' } : {}) } }); } catch { throw { code: 'reseau' }; } if (!r.ok) throw { code: r.status == 401 ? 'jeton' : r.status == 404 ? 'absent' : r.status == 403 ? 'droit' : 'github' }; return r.json(); },
  async cleAES(sel) { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(this.jeton), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: sel, iterations: 150000, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); },
  b64: b => { let s = ''; for (const x of new Uint8Array(b)) s += String.fromCharCode(x); return btoa(s); }, oct: s => Uint8Array.from(atob(s), c => c.charCodeAt(0)),
  async ferme(o) { const s = crypto.getRandomValues(new Uint8Array(16)), i = crypto.getRandomValues(new Uint8Array(12)), c = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: i }, await this.cleAES(s), new TextEncoder().encode(JSON.stringify(o))); return JSON.stringify({ app: 'eic', v: 1, s: this.b64(s), i: this.b64(i), c: this.b64(c) }); },
  async ouvre(t) { const o = JSON.parse(t); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: this.oct(o.i) }, await this.cleAES(this.oct(o.s)), this.oct(o.c)))); },
  async trouve() { const g = lis('eic-gist'); if (g) return g; for (let p = 1; p < 6; p++) { const l = await this.req(`${this.API}?per_page=100&page=${p}`), x = l.find(x => x.files?.[this.NOM]); if (x) { ecris('eic-gist', x.id); return x.id; } if (l.length < 100) break; } return null; },
  // Ce que l'on partage : progression, dossier privé, clé Claude. Une clé ou un dossier retirés « de cet appareil » restent locaux.
  ici() { const m = {}; for (const k in Mem.d) if (k != 't:sim') m[k] = Mem.d[k]; const c = lis('eic-cle'); return { memoire: m, dossier: lis('eic-dossier'), cle: c && !c.local && c.k ? c : null }; },
  fusionne(a) {
    let recharge = false; const n = Mem.fusion(Mem.propre ? Mem.propre(a.memoire) : {}), c = lis('eic-cle'), d = lis('eic-dossier');
    if (a.cle?.k && !c?.local && (a.cle.t || 0) > (c?.t || 0)) { ecris('eic-cle', { k: String(a.cle.k), t: a.cle.t, local: 0 }); this.surCle?.(); }
    if (a.dossier && !lis('eic-prete') && (!d || (a.dossier.t || 0) > (d.t || 0))) { ecris('eic-dossier', a.dossier); recharge = true; }
    return { n, recharge };
  },
  // Lire, compléter, puis écrire si quelque chose a changé ici
  async synchro() {
    if (!this.jeton) return null; if (this.occ) { this.encore = 1; return null; } this.occ = 1; let res = { n: 0, recharge: false };
    try {
      let id = await this.trouve(), loin = null;
      if (id) try { const g = await this.req(`${this.API}/${id}`); loin = g.files?.[this.NOM]?.content; } catch (e) { if (e.code != 'absent') throw e; ecris('eic-gist', null); id = await this.trouve(); }
      if (loin) { let o; try { o = await this.ouvre(loin); } catch { throw { code: 'autre' }; } res = this.fusionne(o); this.vu = this.forme(o); }
      const a = this.ici(), f = this.forme(a);
      if (f != this.vu) { const body = JSON.stringify({ description: 'Ingénieur EIC : sauvegarde chiffrée', public: false, files: { [this.NOM]: { content: await this.ferme(a) } } }); const g = await this.req(id ? `${this.API}/${id}` : this.API, { method: id ? 'PATCH' : 'POST', body }); ecris('eic-gist', g.id); this.vu = f; }
      this.etat = 'ok'; ecris('eic-partage', Date.now());
    } catch (e) { this.etat = e?.code || 'github'; }
    this.occ = 0; this.dernier = Date.now(); if (this.encore) { this.encore = 0; this.plusTard(); } if (res.n || res.recharge) this.recu?.(res); this.dessin?.(); return res;
  },
  forme(o) { const t = x => x && typeof x == 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(k => [k, t(x[k])])) : x; return JSON.stringify(t({ m: o.memoire || {}, d: o.dossier || null, c: o.cle?.k || '' })); },
  // Le jeton a changé : la sauvegarde en ligne ne peut plus être lue. On la remplace par celle de cet appareil.
  async remplace() { this.occ = 1; try { const id = await this.trouve(), a = this.ici(); await this.req(`${this.API}/${id}`, { method: 'PATCH', body: JSON.stringify({ files: { [this.NOM]: { content: await this.ferme(a) } } }) }); this.vu = this.forme(a); this.etat = 'ok'; } catch (e) { this.etat = e?.code || 'github'; } this.occ = 0; this.dessin?.(); },
  plusTard() { if (!this.jeton) return; clearTimeout(this.tm); this.tm = setTimeout(() => this.synchro(), 5000); },
  TXT: { ok: 'Tes appareils sont reliés.', reseau: 'Pas de connexion. Le partage reprendra tout seul.', jeton: 'GitHub refuse ce jeton : il a expiré ou il est incomplet. Crées-en un autre.', droit: 'Ce jeton n’a pas le droit « gist ». Crées-en un avec le lien de cette page.', autre: 'Une sauvegarde existe, mais elle a été faite avec un autre jeton. Colle le même jeton que sur tes autres appareils, ou remplace-la par celle de cet appareil.', github: 'GitHub n’a pas répondu. Le partage réessaiera.', absent: 'GitHub n’a pas répondu. Le partage réessaiera.' }
};
document.addEventListener('visibilitychange', () => { if (!Partage.jeton) return; if (document.hidden) { clearTimeout(Partage.tm); Partage.synchro(); } else if (Date.now() - (Partage.dernier || 0) > 6e4) Partage.synchro(); });
