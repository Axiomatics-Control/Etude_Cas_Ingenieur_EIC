/* Mises à jour façon App Store et installation (version hébergée seulement).
Au démarrage, puis toutes les 30 minutes, l'appli lit version.json. Si une version plus récente existe, elle se
télécharge et s'installe toute seule. La page se recharge à un moment sans risque : à l'ouverture, en changeant
d'écran, ou quand l'appli passe derrière une autre. Jamais pendant un exercice, un examen ou un entretien.
Le bandeau avec le bouton « Mettre à jour » ne sert que de secours. */
{
  const APP = VERSIONS[0], ADR = 'https://axiomatics-control.github.io/Etude_Cas_Ingenieur_EIC/', UA = navigator.userAgent;
  const ios = /iPad|iPhone/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1), installee = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const nav = ios ? (/CriOS|FxiOS|EdgiOS/.test(UA) ? 'ios-autre' : 'ios') : /Android/.test(UA) ? 'android' : /Firefox/.test(UA) ? 'firefox' : /Edg|Chrome/.test(UA) ? 'chrome' : /Safari/.test(UA) ? 'safari' : 'autre';
  const AIDE = { ios: 'Touche Partager (le carré avec la flèche), puis « Sur l’écran d’accueil ».', 'ios-autre': 'Ouvre cette adresse dans Safari, touche Partager, puis « Sur l’écran d’accueil ».', android: 'Ouvre le menu de Chrome (les trois points), puis « Installer l’application ».', chrome: 'Clique sur l’icône d’installation à droite de la barre d’adresse. Tu peux aussi passer par le menu, puis Applications.', safari: 'Menu Fichier, puis « Ajouter au Dock ».', firefox: 'Firefox n’installe pas d’application sur ordinateur. Ouvre l’adresse dans Edge ou Chrome.', autre: 'Ouvre l’adresse dans Edge, Chrome ou Safari.' };
  const plus = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if (x[i] != y[i]) return x[i] > y[i]; return false; };
  let reg = null, dist = null, etat = '', local = 'attente', enCours = false, invite = null, dernier = 0, prete = false, touchee = false, secours = 0;
  const boite = document.createElement('div'); boite.id = 'majbox'; boite.hidden = true; boite.setAttribute('role', 'dialog'); document.body.append(boite);
  const puce = document.createElement('a'); puce.id = 'puce'; puce.href = '#maj'; puce.textContent = 'v' + APP.v; puce.setAttribute('aria-label', `Version ${APP.v}, mises à jour`); document.getElementById('haut').append(puce);
  const TXT = { cherche: 'Recherche en cours…', jour: 'Tu as la dernière version.', dispo: 'Une nouvelle version arrive. Elle s’installe toute seule.', hors: 'Pas de connexion. L’appli marche quand même ; elle vérifiera plus tard.' };
  const LOC = { attente: 'Enregistrement de l’appli sur cet appareil…', ok: 'Prête à marcher sans connexion.', non: 'Ce navigateur ne garde pas l’appli hors connexion. Ouvre-la dans Safari, Chrome ou Edge.' };
  const peint = () => { const l = document.getElementById('maj-local'); if (l) l.textContent = LOC[local]; const e = document.getElementById('maj-etat'); if (e) { e.textContent = TXT[etat] || ''; document.getElementById('maj-go').hidden = etat != 'dispo'; document.getElementById('maj-inst').hidden = installee(); } puce.classList.toggle('neuf', etat == 'dispo'); };
  const montre = (titre, sous, notes, boutons) => { boite.innerHTML = `<h2>${titre}</h2><p>${esc(sous)}</p><ul>${notes.slice(0, 7).map(n => `<li>${esc(n)}</li>`).join('')}</ul><div class="rangee">${boutons}</div>`; boite.hidden = false; };
  const bandeau = force => { let tard; try { tard = sessionStorage.getItem('eic-plus-tard'); } catch { } if (tard == dist.version && !force) return; montre('Mise à jour disponible', `Version ${dist.version}, ${dist.date}`, dist.notes || [], '<button type="button" class="btn act" data-maj="go">Mettre à jour</button><button type="button" class="btn sec" data-maj="tard">Plus tard</button>'); };
  async function verifie() {
    dernier = Date.now(); etat = 'cherche'; peint();
    try { const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw 0; dist = await r.json(); if (plus(dist.version, APP.v)) { etat = 'dispo'; if (reg) { reg.update().catch(() => { }); clearTimeout(secours); secours = setTimeout(() => { if (!prete && etat == 'dispo') bandeau(); }, 6e4); } else bandeau(); } else etat = 'jour'; } catch { etat = 'hors'; }
    peint();
  }
  // Mise à jour automatique : la nouvelle version est déjà active en arrière-plan, il reste à recharger la page.
  const CALME = /^#?(accueil|entretien|outils|cours|questions|final|maj|e\d+)?$/; // écrans sans travail en cours
  const recharge = quand => { if (prete && !enCours && (quand == 'ecran' || !touchee || (quand == 'cachee' && CALME.test(location.hash)))) { prete = false; location.reload(); } };
  for (const t of ['pointerdown', 'keydown', 'input']) addEventListener(t, () => { touchee = true; }, { capture: true, passive: true });
  addEventListener('hashchange', () => recharge('ecran'));
  // Secours : si le nouveau service worker ne prend pas la main, on repart du réseau. Seuls les caches de cette appli sont effacés.
  const force = async () => { try { for (const k of await caches.keys()) if (k.startsWith('eic-')) await caches.delete(k); await reg?.unregister(); } catch { } location.reload(); };
  async function installeMaj(b) {
    if (enCours) return; enCours = true; b.disabled = true; b.textContent = 'Installation…'; const go = w => w.postMessage('eic-active');
    if (!reg) return force(); if (!reg.waiting) try { await reg.update(); } catch { } if (reg.waiting) go(reg.waiting); else if (reg.installing) { const w = reg.installing; w.addEventListener('statechange', () => { if (w.state == 'installed') go(w); }); } else return force(); setTimeout(force, 25000);
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; });
  addEventListener('appinstalled', () => { invite = null; peint(); const h = document.getElementById('maj-aide'); if (h) h.textContent = 'Application installée. Elle s’ouvre dans sa propre fenêtre.'; });
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-maj]'); if (!b) return; const a = b.dataset.maj;
    if (a == 'go') installeMaj(b); if (a == 'ok') boite.hidden = true;
    if (a == 'tard') { boite.hidden = true; try { sessionStorage.setItem('eic-plus-tard', dist.version); } catch { } }
    if (a == 'cherche') { await verifie(); if (etat == 'dispo') bandeau(true); }
    if (a == 'installe') { const h = document.getElementById('maj-aide'); if (invite) { const i = invite; invite = null; i.prompt(); const c = await i.userChoice; h.textContent = c.outcome == 'accepted' ? 'Installation lancée.' : 'Installation annulée. ' + AIDE[nav]; } else h.textContent = AIDE[nav]; }
    if (a == 'copie') { try { await navigator.clipboard.writeText(ADR); b.textContent = 'Adresse copiée'; } catch { b.textContent = ADR; } }
  });
  window.MAJ = {
    page(v) {
      v.innerHTML = `<div class="lect"><a href="#outils">Boîte à outils</a><h1 style="margin:10px 0">Mises à jour</h1><p class="gros">Version ${APP.v}</p><p id="maj-etat" role="status"></p><div class="rangee"><button type="button" class="btn act" id="maj-go" data-maj="go" hidden>Mettre à jour</button><button type="button" class="btn sec" data-maj="cherche">Rechercher une mise à jour</button></div><p id="maj-local" role="status"></p><p class="petit">L’appli se met à jour toute seule. Tu n’as rien à faire. Ta progression et ton dossier privé sont conservés.</p>
      <h2>Installer l’application</h2><p>${installee() ? 'Tu utilises l’application installée.' : 'Une fois installée, elle s’ouvre comme une vraie appli et marche sans connexion.'}</p><div class="rangee" id="maj-inst"><button type="button" class="btn" data-maj="installe">Installer sur cet appareil</button><button type="button" class="btn sec" data-maj="copie">Copier l’adresse</button></div><p id="maj-aide" role="status"></p><p><a href="#sauvegarde">Sauvegarde et dossier privé</a></p>
      <h2>Historique</h2>${VERSIONS.map(x => `<h4>Version ${x.v}, ${esc(x.d)}</h4><ul>${x.n.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`).join('')}</div>`; peint(); if (Date.now() - dernier > 6e4) verifie();
    }
  };
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { reg = r; navigator.serviceWorker.ready.then(() => { local = 'ok'; peint(); }); }).catch(() => { local = 'non'; }).then(verifie);
    let suivi = !!navigator.serviceWorker.controller; // faux à la toute première installation : rien à recharger
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (enCours) return location.reload(); if (suivi) { prete = true; recharge(document.hidden ? 'cachee' : ''); } suivi = true; });
  } else { local = 'non'; verifie(); }
  setTimeout(() => { if (local == 'attente') { local = 'non'; peint(); } }, 3e4);
  document.addEventListener('visibilitychange', () => { if (document.hidden) return recharge('cachee'); if (Date.now() - dernier > 3e5) verifie(); }); setInterval(verifie, 18e5);
  addEventListener('load', () => { try { const vu = localStorage.getItem('eic-version'); if (vu && plus(APP.v, vu)) { montre('Quoi de neuf', `Version ${APP.v}, ${APP.d}`, VERSIONS.filter(x => plus(x.v, vu)).flatMap(x => x.n), '<button type="button" class="btn" data-maj="ok">Continuer</button>'); addEventListener('hashchange', () => { if (boite.querySelector('[data-maj=ok]')) boite.hidden = true; }, { once: true }); } localStorage.setItem('eic-version', APP.v); } catch { } });
}
