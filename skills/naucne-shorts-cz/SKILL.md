---
name: naucne-shorts-cz
description: "Použij, když se dělá český nebo slovenský naučný, historický nebo „co kdyby“ short (TikTok, Shorts, Reels) od scénáře po hotové MP4: rešerše s ověřenými fakty, scénář podle pravidel generátoru ceske-shorts, kritika dramaturga, měření slov pro dabing a lokální výroba."
---

# Naučné shorts česky a slovensky

Postup pro krátké svislé video (9:16, 15–60 s) s dabingem. Scénář se píše podle stejných pravidel jako generátor
`ceske-shorts` (složka `generator/` v repozitáři). Pravidla se nepřepisují ručně, berou se doslova z `references/scenar.mjs`.

## Pevná pravidla
- Celý text filmu je v jednom jazyce: čeština, nebo slovenčina, když o to uživatel požádá. Platí pro scénář, dabing, titulky a text v obraze.
- Scénář se nejdřív napíše, projde kritikou a nechá schválit. Teprve schválený scénář jde do výroby.
- Každý skutečný údaj (jméno, datum, číslo, místo, citát) se ověří na internetu, než se použije. V odpovědi uveď zdroje.
- Placené generování (hlas, obrázky) jen jedním voláním, nic se neopakuje „pro jistotu“. Před dražší akcí se zeptej.
- Každý film má vlastní složku (malá písmena, číslice, pomlčky). Hotové verze se nepřepisují, nová verze jde do `-v2`.
- Nic se nepublikuje. Hotové video se jen předá.

## 1. Zadání
- **Téma:** jedna až tři věty.
- **Délka:** 15, 30, 45 nebo 60 s (výchozí 45; záběrů 6, 10, 13, 16). Strop slov je 2,3 × délka (45 s = 104 slov), v záběru nejvýš 2,5 slova za sekundu.
- **Žánr a styl:** klíč ze seznamu `node scripts/prompt.mjs seznam`, nebo `-` a scenárista vybere sám.
- **Výstup:** 1080×1920, 30 fps, plus mobilní verze (CRF 25).

## 2. Scénář
Skripty spouštěj ze složky skillu (`node scripts/…`). Scénář ukládej do `<film>/scenar/` jako JSON.

1. **Rešerše.** U žánrů podle skutečnosti (`dokument`, `pravdivy`, `historie`, `krimi`, `zivotopis`) vždy, jinak když film obsahuje skutečná fakta. Prompt: `node scripts/prompt.mjs reserse`. Proveď ji přes vyhledávání na webu (nejvýš 12 hledání) a ulož do `scenar/reserse.md`: body s doménou zdroje, LEGENDA, NEOVĚŘENO.
2. **Scenárista (v1).** `node scripts/prompt.mjs scenarista <delka> <zanr> <styl> [--reserse]`. Prompt přečti celý a řiď se jím doslova: nejdřív tři hry filmu, pointa jako první, pak háček, otočka a protihráč, teprve potom záběry. Výstup je JSON s poli z promptu a navíc `delka`. Ulož `scenar/v1.json`.
3. **Měření.** `node scripts/mereni.mjs scenar/v1.json` spočítá slova a vypíše, co nesedí.
4. **Dramaturg (v2).** Nezávislý subagent dostane prompt z `node scripts/prompt.mjs dramaturg …` (stejné argumenty), téma, rešerši, `v1.json` a výstup měření. Verzi oboduje ze 100, pod 80 ji napíše znovu od hry a vrátí celý JSON. Ulož `scenar/v2.json`.
5. **Doladění slov.** Když měření hlásí NESEDÍ, jedno kolo, které jen škrtá v poli `hlas` (u faktických žánrů doplní doložený fakt). Nic jiného neměň.
6. **Schválení.** Uživateli pošli `node scripts/mereni.mjs scenar/vN.json --tisk`, hru jednou větou, body dramaturga a nejslabší místo. Pole `hlas` ze schváleného JSON je doslovný text pro dabing.

Bez Claude Code jde totéž automaticky: `npx ceske-shorts "téma" --delka 45 --zanr historie` (viz `generator/README.md`).

## 3. Hlas
- Celý schválený text jedním voláním TTS. Pro češtinu a slovenštinu funguje například ElevenLabs (placené), Azure TTS (`cs-CZ-AntoninNeural`, `sk-SK-LukasNeural`) nebo jiný hlas s licencí, která dovoluje tvoje použití.
- Pole `vyslovnost` ze scénáře použij pro cizí jména.
- Ověř přepisem (například faster-whisper `--language cs`), že hlas říká schválený text.
- Změř časy vět a slov. **Obraz se časuje podle skutečného zvuku**, ne podle odhadu.

## 4. Záběrový plán a obraz
- Záběry jsou ve scénáři: každý má Kameru, Hýbe se, Mimiku, Přechod a Zvuk. Drž se jich.
- Každý záběr má akci, ne statický obrázek s nápisem. Nová vizuální informace nejpozději každé 2 s.
- Postavy jsou v obraze aspoň ve dvou třetinách záběrů.
- Výroba v kódu (Remotion, three.js, canvas): každý snímek musí jít vykreslit z čísla snímku (žádný čas hodin, náhoda jen se seedem).
- Před celým renderem stilly (začátek, střed, konec záběrů) složené do jedné mřížky, oprava, teprve pak celý film.

## 5. Zvuk a titulky
- Efekty navázané na děj, ne „whoosh“ na každý pohyb. Žádné stažené cizí zvuky bez licence.
- Hudba zhruba 16 LU pod hlasem. Výsledný mix `loudnorm=I=-14:TP=-1.5`.
- Titulky po 1–3 slovech, text ze scénáře, časy z přepisu. Mimo obličeje a mimo spodních 20 % obrazu (ovládání aplikací).

## 6. Kontrola hotového videa
- `ffprobe`: délka, 1080×1920, 30 fps, zvuková stopa, dekódování až do posledního snímku.
- Mřížka snímků celého videa v jednom obrázku: `ffmpeg -v error -y -i video.mp4 -vf "fps=12/<délka v s>,scale=480:-1,tile=4x3" -frames:v 1 -q:v 3 mrizka.jpg`. Hledej černé snímky, chybějící části, titulky přes obsah.
- Pointa odpovídá na háček, obraz neodporuje textu.
- Co nešlo zkontrolovat, napiš přesně. Neříkej „hotovo“ bez skutečného MP4.

## 7. Předání
`CREDITS.md` ve složce filmu: nástroje a hlasy, ověřená fakta se zdroji (pole `fakta`), co je inscenované (pole `inscenovano`), příkazy pro sestavení.
