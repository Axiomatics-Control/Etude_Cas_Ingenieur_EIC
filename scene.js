// La station en coupe : l'eau s'éclaircit avec la progression (g de 0 à 1)
window.scene = (g, etat) => {
  const mix = (a, b, t) => '#' + [0, 2, 4].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const eau = p => mix('7d5f2e', '35bfd2', Math.min(1, .1 * p + g * (.55 + .6 * p)));
  const sol = 'light-dark(#d9c196,#3a3121)', sol2 = 'light-dark(#c5a974,#2c2518)', bet = 'light-dark(#8fa1a6,#5d7178)', mur = 'light-dark(#f7fbfb,#c7d9dc)', omb = 'light-dark(#d5e3e5,#93aab0)', toit = '#073b4c', vit = 'light-dark(#7cc7d3,#f5d58a)';
  const bat = (x, y, w, h, t = 10) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${mur}"/><path d="M${x + w * .72} ${y}h${w * .28}v${h}h${-w * .28}z" fill="${omb}"/><path d="M${x - 5} ${y - t}h${w + 10}v${t}h${-w - 10}z" fill="${toit}"/>`;
  const fen = (x, y, w = 14, h = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${vit}"/>`;
  const bassin = (d, c, s) => `<path d="${d}" fill="${c}"/><path d="${s}" fill="none" stroke="${bet}" stroke-width="9" stroke-linejoin="round"/>`;
  const P = { m4: [70, 140], m1: [190, 92], m11: [330, 262], m8: [330, 362], m12: [452, 176], m7: [600, 372], m2: [640, 268], m3: [566, 150], m5: [702, 150], m6: [806, 330], m9: [905, 256], m13: [962, 120], m10: [1068, 138], m14: [1062, 262], m15: [1158, 150] };
  const pins = MODS.map((m, i) => { const [x, y] = P[m.id], e = etat(m), c = 2 * Math.PI * 17; return `<a class="pin" href="#${m.id}" aria-label="Module ${i + 1}, ${esc(m.t)}, ${Math.round(e * 100)} % fait"><title>${esc(m.t)}</title><circle cx="${x}" cy="${y}" r="27" fill="transparent"/><circle class="rond" cx="${x}" cy="${y}" r="17" fill="${e == 1 ? '#16754e' : '#fff'}" stroke="#073b4c" stroke-width="2.5"/>${e && e < 1 ? `<circle cx="${x}" cy="${y}" r="17" fill="none" stroke="#d9431f" stroke-width="5" stroke-dasharray="${c * e} ${c}" transform="rotate(-90 ${x} ${y})"/>` : ''}<text x="${x}" y="${y + 6}" text-anchor="middle" fill="${e == 1 ? '#fff' : '#073b4c'}">${i + 1}</text></a>`; }).join('');
  return `<svg viewBox="0 44 1200 386" role="group" aria-label="La station des Trois-Rives en coupe. Chaque numéro ouvre un module.">
<path d="M0 214Q170 150 330 190T680 172T980 186T1200 160V240H0Z" fill="light-dark(#9fd0c9,#0e4049)"/>
<path d="M0 226H1200V430H0Z" fill="${sol}"/><path d="M0 318Q300 292 620 322T1200 306V430H0Z" fill="${sol2}"/>
<path d="M0 60Q35 76 52 78M52 78Q64 96 66 124" stroke="${toit}" stroke-width="2" fill="none"/><path d="M42 226L52 66L62 226M34 88H70M38 78H66M46 160L60 190M58 160L44 190" stroke="${toit}" stroke-width="3" fill="none"/>
${bat(70, 168, 56, 58)}<path d="M80 184h26v42h-26z" fill="${toit}"/><path d="M95 190l-7 14h7l-4 13 11-17h-7l5-10z" fill="#ffd34d"/>
${bat(145, 116, 96, 110)}${[0, 1, 2].map(i => fen(155 + i * 20, 130) + fen(155 + i * 20, 162)).join('')}<path d="M158 194h18v32h-18z" fill="${toit}"/>
${bassin('M274 300H386V398H274Z', eau(0), 'M274 226V398H386V226')}${[296, 364].map(x => `<path d="M${x - 9} 372h18v22h-18z" fill="${toit}"/><path d="M${x} 372V214H${x == 296 ? 364 : 408}" stroke="${toit}" stroke-width="6" fill="none"/>`).join('')}
<path d="M0 262H274V286H0Z" fill="${eau(0)}"/><path d="M0 258H270M0 290H270" stroke="${bet}" stroke-width="7"/>
${bassin('M408 236H502V268H408Z', eau(.15), 'M408 228V270H502V228')}<path d="M432 214L448 268M440 214L456 268M448 214L464 268" stroke="${toit}" stroke-width="3"/>
<g transform="translate(424 190)"><path d="M0 12h40v18H0z" fill="#d9431f"/><path d="M40 4h16l8 12v14H40z" fill="${toit}"/><path d="M46 9h9l5 8H46z" fill="${vit}"/><circle cx="12" cy="32" r="6" fill="#0a2a34"/><circle cx="52" cy="32" r="6" fill="#0a2a34"/></g>
${bat(524, 172, 86, 54)}${[0, 1, 2].map(i => `<circle cx="${544 + i * 22}" cy="198" r="8" fill="${toit}"/><path d="M${537 + i * 22} 198h14M${544 + i * 22} 191v14" stroke="${mur}" stroke-width="2"/>`).join('')}
${bat(656, 172, 92, 54)}${[0, 1, 2, 3].map(i => `<path d="M${666 + i * 15} 186h12v36h-12z" fill="${toit}"/><circle cx="${672 + i * 15}" cy="194" r="2" fill="#7fe0a8"/>`).join('')}
${bassin('M516 240H766V322H516Z', eau(.4), 'M516 230V322H766V230')}<path d="M566 226V312H740" stroke="light-dark(#e8f4f5,#9dbcc3)" stroke-width="5" fill="none"/>${Array.from({ length: 16 }, (_, i) => `<circle class="bulle" cx="${572 + i * 11}" cy="308" r="${2 + i % 3}" fill="#fff" style="animation-delay:${(-i * .37) % 2.6}s"/>`).join('')}
<path d="M690 226V352M516 352H760" stroke="none"/><path d="M430 344H770V400H430Z" fill="light-dark(#6d5d3e,#171410)" stroke="${bet}" stroke-width="6"/>${[356, 362, 368].map((y, i) => `<path d="M434 ${y + 12}H766" stroke="${['#d9431f', '#0b7f94', '#e9f5f6'][i]}" stroke-width="3"/>`).join('')}<path d="M702 226V346" stroke="${toit}" stroke-width="5"/>
<path d="M790 226V352M774 352h32M780 360h20M786 368h8" stroke="#7a9b2b" stroke-width="4" fill="none"/>
${bassin('M826 242H986L922 326H890Z', eau(.7), 'M826 230V246L890 328H922L986 246V230')}<path d="M836 232H976M906 232V316" stroke="${toit}" stroke-width="5"/>
<path d="M962 226V148M946 148h32v22h-32z" stroke="${toit}" stroke-width="3" fill="${mur}"/><path d="M951 154h12M951 160h20M951 166h8" stroke="#d9431f" stroke-width="2.5"/>
${bat(1012, 166, 110, 60)}<path d="M1022 178h66v24h-66z" fill="${toit}"/><path d="M1028 194l10-8 10 5 12-9 14 7 8-4" stroke="#35bfd2" stroke-width="2.5" fill="none"/>${fen(1098, 178, 16, 20)}
${bassin('M1004 242H1120V290H1004Z', eau(.95), 'M1004 230V290H1120V262')}${[0, 1, 2, 3].map(i => `<path d="M${1020 + i * 10} 250v32" stroke="#b78cff" stroke-width="3"/>`).join('')}
<path d="M1120 254Q1150 258 1168 300T1200 330V430H1112Q1140 380 1130 330Q1128 290 1116 290Z" fill="${eau(1)}"/>
<path d="M1140 226V176h38v50" stroke="${toit}" stroke-width="5" fill="${mur}"/><circle cx="1169" cy="204" r="2.5" fill="${toit}"/>
${pins}</svg>`;
};
