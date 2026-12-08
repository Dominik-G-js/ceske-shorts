#!/usr/bin/env node
// CLI: napíše scénář krátkého filmu s českým dabingem.
//   ceske-shorts "téma" [--delka 45] [--zanr historie] [--styl most] [--vystup ./scenar] [--model claude-opus-5-5]
//   ceske-shorts --napad [--delka 45] [--zanr …] [--styl …]     navrhne téma a rovnou podle něj napíše scénář
//   ceske-shorts --seznam                                        vypíše žánry, styly a délky
//   ceske-shorts … --zkouska                                     bez API a bez klíče (falešné odpovědi)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { LEN, ZANR, STYL, PRAVDA } from '../src/scenar.mjs';
import { napisScenar, napad, markdown, MODEL } from '../src/pipeline.mjs';
import { falesnyKlient } from '../src/zkouska.mjs';

const { values: a, positionals } = parseArgs({ allowPositionals: true, options: {
  delka: { type: 'string', default: '45' }, zanr: { type: 'string', default: '' }, styl: { type: 'string', default: '' },
  vystup: { type: 'string', default: '.' }, model: { type: 'string', default: MODEL },
  napad: { type: 'boolean' }, seznam: { type: 'boolean' }, zkouska: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } } });

if (a.help || (!positionals.length && !a.napad && !a.seznam)) {
  console.log(`Použití:
  ceske-shorts "téma filmu" [--delka 15|30|45|60] [--zanr klíč] [--styl klíč] [--vystup složka]
  ceske-shorts --napad [--delka …] [--zanr …] [--styl …]
  ceske-shorts --seznam
Volby: --model (výchozí ${MODEL}), --zkouska (bez API). Klíč API: proměnná ANTHROPIC_API_KEY.`);
  process.exit(a.help ? 0 : 1);
}
if (a.seznam) {
  console.log('DÉLKY (s → záběrů): ' + Object.entries(LEN).map(([k, v]) => `${k} → ${v}`).join(', '));
  console.log('\nŽÁNRY (s rešerší na webu: ' + PRAVDA.join(', ') + '):');
  for (const [k, v] of Object.entries(ZANR)) console.log(`  ${k}: ${v}`);
  console.log('\nSTYLY:');
  for (const [k, v] of Object.entries(STYL)) console.log(`  ${k}: ${v}`);
  process.exit(0);
}

const delka = +a.delka;
if (!Object.hasOwn(LEN, delka)) { console.error('Délka musí být 15, 30, 45 nebo 60.'); process.exit(1); }
if (a.zanr && !Object.hasOwn(ZANR, a.zanr)) { console.error('Neznámý žánr: ' + a.zanr + ' (ceske-shorts --seznam)'); process.exit(1); }
if (a.styl && !Object.hasOwn(STYL, a.styl)) { console.error('Neznámý styl: ' + a.styl + ' (ceske-shorts --seznam)'); process.exit(1); }

let ai;
if (a.zkouska) ai = falesnyKlient();
else {
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) { console.error('Chybí ANTHROPIC_API_KEY. Bez klíče zkus --zkouska.'); process.exit(1); }
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  ai = new Anthropic({ timeout: 600000, maxRetries: 1 });
}

const FAZE = { reserse: 'Rešerše na webu…', pise: 'Scenárista píše…', dramaturg: 'Dramaturg přepisuje…', slova: 'Dolaďuji počet slov…' };
let text = positionals.join(' ').trim(), zanr = a.zanr, styl = a.styl;
if (a.napad) {
  console.error('Vymýšlím námět…');
  ({ text, zanr, styl } = await napad(ai, { delka, zanr, styl, model: a.model }));
  if (!text) { console.error('Námět se nepodařilo vymyslet.'); process.exit(1); }
  console.error(`Námět (${zanr}, ${styl}): ${text}`);
}
if (text.length < 10 || text.length > 400) { console.error('Téma má mít 10 až 400 znaků.'); process.exit(1); }

const t0 = Date.now();
const o = await napisScenar(ai, { text, delka, zanr, styl, model: a.model, krok: (f) => console.error(FAZE[f] || f) });
if (!o.vhodne) { console.error('Tohle téma model nevzal. Zkus jiné.'); process.exit(2); }

mkdirSync(a.vystup, { recursive: true });
const zaklad = join(a.vystup, 'scenar');
writeFileSync(zaklad + '.json', JSON.stringify({ tema: text, ...o }, null, 2));
writeFileSync(zaklad + '.md', markdown(o) + '\n');
if (o.reserse) writeFileSync(join(a.vystup, 'reserse.md'), o.reserse + '\n');
console.error(`Hotovo za ${Math.round((Date.now() - t0) / 1000)} s: ${zaklad}.json, ${zaklad}.md`);
console.log(markdown(o));
