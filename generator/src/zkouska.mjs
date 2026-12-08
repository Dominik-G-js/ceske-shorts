// Falešný klient API pro zkoušku bez klíče a bez útraty (--zkouska a testy).
// Vrací pevný scénář ve stejném tvaru, jaký vrací model.
import { LEN } from './scenar.mjs';

const scenar = (delka) => ({
  vhodne: true, koncept: 'Robot bere pečení vánočky jako misi na Mars.', jadro: 'Kuchyň na Štědrý den, trouba vzdoruje.', vynechano: '',
  zanr: 'komedie', styl: 'panacci', nazev: 'Zkušební film', logline: 'Robot chce upéct vánočku, ale trouba má vlastní hlavu.',
  hrdina: 'Robot Bertík', cil: 'Upéct první vánočku', prekazka: 'Vzpurná trouba', proc: 'Zná to každý a pointa překvapí.',
  protihrac: 'Trouba: vzdoruje čím dál hlasitěji', smycka: 'Poslední záběr je stejná kuchyň jako první.',
  zabery: Array.from({ length: LEN[delka] }, (_, i) => ({ do: Math.round((i + 1) * delka / LEN[delka]), dej: 'Krok ' + (i + 1),
    hlas: i % 3 ? 'Vypravěč: Tohle je zkušební věta.' : '',
    obraz: 'Kamera: nájezd. Hýbe se: pára. Mimika: úsměv. Přechod: švih. Zvuk: cinknutí.', role: i ? (i === LEN[delka] - 1 ? 'pointa' : 'stupnovani') : 'hacek' })),
  vyslovnost: 'Bertík = bertík', fakta: [], inscenovano: 'Celý film je zkušební.',
});

export function falesnyKlient() {
  const odpoved = (text) => ({ stop_reason: 'end_turn', content: [{ type: 'text', text }] });
  const delka = (system) => +((/dlouhý přesně (\d+) sekund/.exec(system) || [])[1] || 45);
  return {
    messages: {
      create: async ({ system }) => odpoved(/rešeršista/.test(system) ? '- Zkušební fakt (example.org)' : 'Zkušební námět: robot Bertík peče vánočku.'),
      stream: ({ system }) => ({ finalMessage: async () => odpoved(JSON.stringify(scenar(delka(system)))) }),
    },
  };
}
