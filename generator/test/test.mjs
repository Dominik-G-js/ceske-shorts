// node --test generator/test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tidy, mereni, overFakta, napisScenar, napad } from '../src/pipeline.mjs';
import { slova, LEN } from '../src/scenar.mjs';
import { falesnyKlient } from '../src/zkouska.mjs';

test('tidy srovná časy záběrů do délky filmu', () => {
  const z = tidy({ zabery: [{ do: 99, dej: 'a' }, { do: 1, dej: 'b' }, { do: 5, dej: 'c' }] }, 15);
  assert.equal(z[0].do, 13); assert.equal(z[1].od, 13); assert.equal(z[1].do, 14); assert.equal(z[2].do, 15);
});

test('slova nepočítají jméno mluvčího', () => {
  assert.equal(slova('Vypravěč: jedna dvě tři'), 3);
  assert.equal(slova('Pan Novák: ahoj'), 1);
  assert.equal(slova('… a dost'), 2);
});

test('mereni hlídá strop, záběry a dolní mez u faktických žánrů', () => {
  const m = mereni({ zabery: [{ do: 2, dej: 'a', hlas: 'Vypravěč: jedna dvě tři čtyři pět šest' }, { do: 4, dej: 'b', hlas: '' }] }, 4);
  assert.equal(m.celkem, 6); assert.equal(m.nad.length, 1); assert.equal(m.nad[0].max, 5);
  const kratky = { zabery: [{ do: 30, dej: 'a', hlas: 'jedna dvě' }, { do: 60, dej: 'b', hlas: 'tři' }] };
  assert.equal(mereni(kratky, 60, 'historie').ok, false);
  assert.equal(mereni(kratky, 60, 'komedie').ok, true);
});

test('overFakta ověří doménu i čísla proti rešerši', () => {
  const f = overFakta({ fakta: [{ tvrzeni: 'Přijelo přes 40 000 lidí', zdroj: 'a.org' }, { tvrzeni: 'Padlo 19 000 mužů', zdroj: 'a.org' }, { tvrzeni: 'Bez čísla', zdroj: 'b.cz' }] }, '- přes 40.000 diváků (a.org)');
  assert.deepEqual(f.map((x) => x.overeno), [true, false, false]);
});

test('celý postup se zkušebním klientem', async () => {
  const faze = [];
  const o = await napisScenar(falesnyKlient(), { text: 'Robot peče vánočku', delka: 30, zanr: 'historie', krok: (f) => faze.push(f) });
  assert.equal(o.vhodne, true);
  assert.equal(o.zabery.length, LEN[30]);
  assert.equal(o.zabery.at(-1).do, 30);
  assert.deepEqual(faze.slice(0, 3), ['reserse', 'pise', 'dramaturg']);
  const n = await napad(falesnyKlient(), { delka: 15 });
  assert.ok(n.text.length > 10);
});

test('skill má stejná pravidla jako generátor', () => {
  const a = readFileSync(new URL('../src/scenar.mjs', import.meta.url), 'utf8');
  const b = readFileSync(new URL('../../skills/naucne-shorts-cz/references/scenar.mjs', import.meta.url), 'utf8');
  assert.equal(a, b, 'skills/naucne-shorts-cz/references/scenar.mjs se liší od generator/src/scenar.mjs – zkopíruj ho');
});
