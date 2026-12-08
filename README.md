# ceske-shorts

**Scénáře a výroba krátkých animovaných videí s českým (a slovenským) dabingem pomocí Claude.**
Skilly pro Claude Code a samostatný generátor scénářů: rešerše s ověřenými fakty → scenárista → přísný dramaturg → měření slov pro dabing.

> **English summary.** `ceske-shorts` is an open-source toolkit for writing and producing short vertical videos (TikTok, YouTube Shorts, Reels) **in Czech and Slovak**: small languages that general-purpose tools serve poorly. It contains Claude Code skills and a standalone script generator built on the Claude API. Pipeline: web research with fact checking, a screenwriter prompt with hard craft rules (hook in 2 s, a beat every 3–4 s, mid-point twist, a rival with a running gag, loop ending), an independent dramaturg pass that scores and rewrites, and a word counter tuned to Czech TTS dubbing speed. The rules come from a production generator that writes scripts for a public Czech gallery of animated shorts. MIT licensed. Contributions from the CZ/SK community are welcome.

## Proč

Návody a nástroje na „virální shorts“ jsou skoro všechny anglické. Čeština a slovenština mají jiné tempo řeči, skloňování, výslovnost cizích jmen a jiné publikum. Tenhle projekt dává česky psaná pravidla, která se dají přímo použít:

- **háček do 2 sekund**, úder každé 3–4 sekundy, otočka v polovině, pointa a smyčka zpět na začátek;
- **fakta jen z rešerše**: u každého tvrzení zdroj, legendy a neověřené údaje se do filmu nedostanou;
- **text pro dabing**: čísla slovy, výslovnost cizích jmen, nejvýš 2,5 slova za sekundu, počítá to kód, ne odhad;
- **záběry s pohybem**: každý záběr má Kameru, Hýbe se, Mimiku, Přechod a Zvuk.

## Co je uvnitř

| Složka | Co to je |
|---|---|
| `generator/` | CLI a knihovna v Node.js: napíše celý scénář přes Claude API (`ceske-shorts "téma"`). |
| `skills/naucne-shorts-cz/` | Skill pro Claude Code: od tématu po hotové MP4, scénář podle stejných pravidel jako generátor. |
| `skills/film-na-tiktok/` | Skill pro Claude Code: výrobní postup (kritika scénáře, pohyb, střih na rytmus, kontrola videa). |
| `skills/yt-dlp/` | Skill pro Claude Code: stažení podkladů, zvuku a titulků přes yt-dlp. |

## Generátor scénářů

Potřebuješ Node.js 20+ a klíč k Claude API (`ANTHROPIC_API_KEY`).

```sh
cd generator
npm install
node bin/ceske-shorts.mjs --seznam                       # žánry, styly, délky
node bin/ceske-shorts.mjs "Jak Baťa prodával boty v Indii" --delka 45 --zanr historie --vystup ./film1
node bin/ceske-shorts.mjs --napad --delka 30 --zanr komedie   # téma vymyslí sám
node bin/ceske-shorts.mjs "cokoli" --zkouska                # bez klíče a bez útraty, falešné odpovědi
```

Výstup: `scenar.json` (strojově, pole `hlas` je doslovný text pro dabing), `scenar.md` (ke čtení a schválení) a u faktických žánrů `reserse.md`.

**Cena:** jeden scénář jsou 2–4 volání modelu Claude Opus (u faktických žánrů navíc rešerše s vyhledáváním na webu). Počítej s desítkami centů až jednotkami dolarů za scénář podle délky. Model změníš přes `--model`.

Jako knihovna:

```js
import Anthropic from '@anthropic-ai/sdk';
import { napisScenar } from './generator/src/pipeline.mjs';
const o = await napisScenar(new Anthropic(), { text: 'Téma filmu', delka: 30, zanr: 'komedie' });
```

## Skilly pro Claude Code

Zkopíruj složky ze `skills/` do `~/.claude/skills/` (Windows: `%USERPROFILE%\.claude\skills\`). Claude Code je pak použije sám, když o krátké video požádáš, nebo je zavoláš jménem (`/naucne-shorts-cz`).

- `naucne-shorts-cz` obsahuje vlastní kopii pravidel (`references/scenar.mjs`) a skripty `prompt.mjs` a `mereni.mjs`, takže funguje i bez generátoru.
- `film-na-tiktok` počítá s tím, že výtvarný styl dodá jiný skill (Remotion, three.js, stick-figure…). Ty v repu nejsou. Dobrý začátek je [claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) (MIT).

## Jak přispět

Hledáme hlavně lidi z Česka a Slovenska: scenáristy, animátory, dabéry, učitele dějepisu, vývojáře. Viz [CONTRIBUTING.md](CONTRIBUTING.md). Nejvíc pomůže:

- slovenská verze pravidel a promptů;
- nové žánry a výtvarné styly;
- ukázkové scénáře (s ověřenými fakty) a hotová videa jako příklady úrovně;
- šablony výroby v Remotion / three.js;
- testy a hlášení chyb.

## Licence

[MIT](LICENSE). Videa, která s nástroji vytvoříš, jsou tvoje. Hlídej licence hlasů, hudby a stažených podkladů (yt-dlp stahuj jen obsah, ke kterému máš právo).
