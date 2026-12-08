// Měření scénáře stejně jako generátor (tidy + mereni v generator/src/pipeline.mjs) a pár kontrol navíc.
// Použití: node mereni.mjs <scenar.json> [--tisk]
// scenar.json = výstup scenáristy/dramaturga (pole jako na serveru) a navíc "delka" (15/30/45/60) a "zanr".
// --tisk: vypíše scénář čitelně ke schválení (záběry s časy, hlasem a obrazem).
// Návratový kód 0 = vše v limitu, 1 = něco nesedí.
import { readFileSync } from 'node:fs';
import { LEN, MAX_ZABERU, WPS, SLOVA, SLOVA_MIN, slova, ROLE, PRAVDA } from '../references/scenar.mjs';

const soubor = process.argv[2];
if (!soubor) { console.error('Použití: node mereni.mjs <scenar.json> [--tisk]'); process.exit(1); }
const o = JSON.parse(readFileSync(soubor, 'utf8'));
const delka = +o.delka, zanr = o.zanr || '';
if (!Object.hasOwn(LEN, delka)) { console.error('V JSON chybí "delka" (15, 30, 45 nebo 60).'); process.exit(1); }

// časy srovnané za sebe a do délky filmu, jako tidy() na serveru
const z = (Array.isArray(o.zabery) ? o.zabery : []).slice(0, MAX_ZABERU).filter((x) => x.dej || x.hlas)
  .map((x) => ({ ...x, do: Math.round(+x.do) || 0 }));
let t = 0;
z.forEach((x, i) => { x.od = t; x.do = i === z.length - 1 ? delka : Math.min(Math.max(x.do, t + 1), delka - (z.length - 1 - i)); t = x.do; });

const limit = SLOVA(delka), min = SLOVA_MIN(delka, zanr);
const nad = z.map((x, i) => ({ i: i + 1, slov: slova(x.hlas), max: Math.max(1, Math.floor((x.do - x.od) * WPS)) })).filter((x) => x.slov > x.max);
const celkem = z.reduce((a, x) => a + slova(x.hlas), 0);
const chyby = [];
if (celkem > limit) chyby.push(`Slov je ${celkem}, strop ${limit}. Škrtej.`);
if (celkem < min) chyby.push(`Slov je ${celkem}, minimum ${min} (žánr podle skutečnosti). Doplň doložený fakt, ne vatu.`);
for (const x of nad) chyby.push(`Záběr ${x.i}: ${x.slov} slov, nejvýš ${x.max}.`);

// kontroly navíc (na serveru je hlídá jen prompt)
if (z.length !== LEN[delka]) chyby.push(`Záběrů je ${z.length}, pro ${delka} s má být ${LEN[delka]}.`);
if (z[0] && z[0].do > 2) chyby.push(`Háček (1. záběr) končí ve ${z[0].do}. s, má nejpozději ve 2. s.`);
const vse = z.map((x) => x.hlas || '').join(' ');
const pauzy = (vse.match(/…|\.\.\./g) || []).length;
if (pauzy > 3) chyby.push(`Pauz „…“ je ${pauzy}, nejvýš 3.`);
z.forEach((x, i) => {
  if (/\d|%|Kč|km\b/.test(x.hlas || '')) chyby.push(`Záběr ${i + 1}: v hlasu jsou číslice nebo zkratky, piš slovy.`);
  const chybi = ['Kamera:', 'Hýbe se:', 'Mimika:', i === z.length - 1 ? null : 'Přechod:', 'Zvuk:'].filter((p) => p && !(x.obraz || '').includes(p));
  if (chybi.length) chyby.push(`Záběr ${i + 1}: v obrazu chybí ${chybi.join(', ')}`);
  if (x.role && !ROLE.includes(x.role)) chyby.push(`Záběr ${i + 1}: neznámá role ${x.role}.`);
});
if (z.length && z[0].role !== 'hacek') chyby.push('První záběr má mít roli hacek.');
if (z.length && z.at(-1).role !== 'pointa') chyby.push('Poslední záběr má mít roli pointa.');
if (PRAVDA.includes(zanr) && !(Array.isArray(o.fakta) && o.fakta.length)) chyby.push('Žánr podle skutečnosti, ale pole fakta je prázdné.');

if (process.argv.includes('--tisk')) {
  console.log(`# ${o.nazev || '(bez názvu)'}\n${delka} s · žánr ${zanr || '?'} · styl ${o.styl || '?'} · ${celkem} slov\n`);
  for (const k of ['koncept', 'logline', 'hrdina', 'cil', 'prekazka', 'protihrac', 'smycka', 'proc']) if (o[k]) console.log(`**${k}:** ${o[k]}`);
  console.log('');
  z.forEach((x, i) => console.log(`${i + 1}. ${x.od}–${x.do} s [${x.role || '?'}] ${x.dej}\n   Hlas: ${x.hlas || '—'}\n   Obraz: ${x.obraz || '—'}\n`));
  if (o.vyslovnost) console.log('Výslovnost: ' + o.vyslovnost);
  if (o.fakta?.length) console.log('Fakta:\n' + o.fakta.map((f) => `- ${f.tvrzeni} (${f.zdroj})`).join('\n'));
  if (o.inscenovano) console.log('Inscenováno: ' + o.inscenovano);
  if (o.vynechano) console.log('Vynecháno: ' + o.vynechano);
  console.log('');
}
console.log(`Měření: mluveného textu je ${celkem} slov z nejvýš ${limit}${min ? ` (nejméně ${min})` : ''}.`);
console.log(chyby.length ? 'NESEDÍ:\n- ' + chyby.join('\n- ') : 'OK: vše v limitu.');
process.exit(chyby.length ? 1 : 0);
