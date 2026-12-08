---
name: film-na-tiktok
description: Výrobní postup pro krátké svislé video (TikTok, Shorts, Reels), které má lidi zastavit a udržet. Výchozí je RYCHLÝ REŽIM (vždy nová scéna, technika ze šablony, jedna kritika, jedna kontrola, cíl 25–35 min na 30–60s film); PEČLIVÝ REŽIM jen na výslovné přání. Spojuje scénář s kritikou, pohyb podle 12 Disneyho pravidel (skill disney-animation-rule-skill se spouští vždy) a střih na rytmus hudby. Použij pokaždé, když se píše nebo předělává scénář krátkého videa, když uživatel řekne, že video není poutavé nebo zajímavé, a před výrobou i kontrolou filmu v jakémkoli stylu (zach-d-films, stick-figure, cartoon-3d-short, lemo-opuscar a další).
---

# Film na TikTok

Tenhle skill neurčuje výtvarný styl. Styl dodá jiný skill (`zach-d-films`, `stick-figure`, `cartoon-3d-short`…). Tady je to, co musí platit v každém stylu: příběh, kritika, zvuk, pohyb, kontrola.

Pořadí je závazné. Nic se nekreslí, dokud uživatel neschválí scénář, a scénář se mu neukáže, dokud neprošel kritikou.

## 0. Režim: výchozí je rychlý

**Rychlý režim platí vždy**, pokud uživatel výslovně neřekne „pečlivý režim“, „pečlivě“ nebo „vlajkový film“. Cíl: 30–60s film za 25–35 min od schváleného scénáře. Na začátku jednou větou řekni, ve kterém režimu jedeš.

V rychlém režimu platí oddíly 1–5 s těmito změnami. Co tu není změněné, platí beze změny (hlavně tvrdá pravidla scénáře, ověřování faktů a pravidla pohybu).

**Scénář (oddíl 1):**
- 3 náměty místo 10, vyber 1. Pak hra, draft, pointy (2–3 varianty), zkouška postav a obrazová zkouška.
- Fakta ověř na internetu vždy, i v rychlém režimu.

**Kritika (oddíl 2): jedna kritika, jedno kolo.**
- Jeden subagent (`model: "opus"`) dostane všechny tři role najednou (divák po vteřinách, dramaturg, výroba ve stylu) a dá body.
- Oprav jen to, co je pod 7, a bez další kritiky pošli uživateli scénář, hru jednou větou, body a co jsi změnil.

**Scéna je vždy nová, technika ze šablony:**
- Každý film má **vlastní novou scénu** postavenou podle svého příběhu: prostředí a místa, rekvizity, postavy (vzhled, oblečení, proporce), rozestavení, záběry a kamerové jízdy. Nikdy nepoužívej scénu, svět, postavy ani záběry z jiného filmu, ani když je téma podobné (výsledek pak vypadá divně). Platí u každého filmu.
- Ze šablony se bere jen **technika**, ne scéna: projekt (Remotion, three.js, `package.json`), kód vzhledu (shadery, ink, grade, lens, toon, světelný model), stavebnice a pomocné funkce pro postavy a kameru, renderovací a kontrolní skripty (`*-stills.mjs`, `short_qa.py`). Vezmi je z nejpodobnějšího hotového filmu ve stejném stylu ve tvé pracovní složce, nebo z ukázky stylového skillu.
- Zkopíruj do nové složky filmu jen tu techniku (bez `node_modules`, `out`, MP4, dabingu a bez souborů scény: `story`, `set`, `world`, `cast`, `build` apod.). Soubory scény napiš pro tenhle film nově. Původní scénu otevři nanejvýš jako ukázku API, ne jako podklad k úpravě.
- Kód vzhledu (shadery, ink, grade, lens) neměň, aby styl zůstal stejný.
- Rychlost se nezískává převzetím scény, ale úsporou jinde: jedna kritika, žádné tabulky fází, jedno kolo náhledů, render na pozadí, jedna kontrola. Počítej asi s 25–35 min od schváleného scénáře.
- `node_modules` nekopíruj ani neinstaluj znovu: udělej na ně odkaz (junction) ze šablony. Do `CREDITS` nebo `SCRIPT.md` filmu zapiš, ze které šablony film vznikl, a uživateli řekni, že bez šablony film nepůjde přerenderovat.
- Rychlý režim má přednost před postupem stylového skillu: v `cartoon-3d-short` se nepouštějí vlastníci oblastí v sandboxech (cam/world/mat/char/post), slučování ani kola hodnocení „Verify“ s porovnáním proti referenci. Ze stylového skillu platí jen vzhled, technika renderu (TEMP, `--gl angle`, `*-stills.mjs`) a automatická QA (`short_qa.py`).

**Pohyb (oddíl 4): skill `disney-animation-rule-skill` se používá vždy.**
- Než začneš programovat pohyb, spusť skill `disney-animation-rule-skill` (nástrojem Skill) a přečti jeho `references/twelve-principles.md`. Platí v obou režimech.
- V rychlém režimu použij jeho postup (Workflow, kroky 2–4 a 6) zkráceně jen pro 3–5 hlavních akcí filmu. Ke každé napiš jednu větu (kdo, co chce, jakou silou, kam, s jakým pocitem), řadu klíčových póz (klid → nápřah → akce → kontakt → přestřelení → usazení, s časy v sekundách) a 2–4 vybrané principy, které akci nejvíc pomůžou. Plnou tabulku fází se všemi sloupci nepiš.
- Pro ostatní pohyb platí pravidla z oddílu 4 jako kontrolní seznam (nápřah, rozložení do 4–5 snímků, druhotný pohyb, drobný pohyb v klidu, `stav = f(t)`).
- Kontrolor dostane seznam hlavních akcí s vybranými principy a ověří je na mřížkách.

**Zvuk (oddíl 3):** celý dabing jedním voláním (OmniVoice, nebo ElevenLabs jen když jsou kredity), ověřit přepisem jednou. Žádné opakované generování „pro jistotu“.

**Výroba (oddíl 5):**
- Vyrábí hlavní model sám, bez výrobních subagentů.
- Nezávislé příkazy spouštěj souběžně (víc volání v jedné zprávě).
- Před prvním renderem si projdi tyhle chyby, které kontrolor vracel nejčastěji (Chufuovi kámoši, 6. 12. 2026), ať se nemusí opravovat po renderu:
  - titulky v celcích po 2–4 slovech, každý aspoň 0,8 s a drží ještě 0,5–0,8 s po replice; žádné blikání po jednom slovu;
  - každé gesto (poplácání, ukázání, hod) má jeden nápřah a jeden dopad, ne kmitání; ruka končí tam, kam míří (rameno, předmět), ne u obličeje;
  - posledních 1,5–2 s není prázdných: reakce postavy a pomalé najetí kamery;
  - slzy, efekty a výrazy se mění plynule (aspoň 0,3–1 s), ne skokem v jednom snímku;
  - postava, která něco drží (mobil, sklenice, madlo), to drží po celou dobu; poloha těla odpovídá akci (kdo leze, je skloněný);
  - nápis nebo předmět důležitý pro pointu je celý v záběru, rovně a čitelný na mobilu.
- Jedno kolo náhledů: snímky v polovičním rozlišení z klíčových momentů (asi 1 snímek na beat) slož do jedné mřížky a oprav, co je špatně. Žádná další kola náhledů.
- Plný render jen jednou a vždy na pozadí (`run_in_background`). Nečekej v popředí smyčkou `until … sleep`. Během renderu dodělej mix zvuku, titulky a mobilní export.

**Kontrola: jedna kontrola místo kol.**
- Po plném renderu jeden kontrolor na Sonnetu (`model: "sonnet"`) projde hotový film jednou, celý kontrolní seznam z oddílu 5 najednou: mřížka celého videa, mřížky okolí střihů, titulky, zvuk proti obrazu, pohyb, udržení, závěr.
- Opravy udělej najednou v jednom kole, pak jeden finální render. Opravená místa ověř sám mřížkou jen z těch úseků (`-ss`, `-t`). Druhý kontrolor se nepouští.
- Když kontrolor najde zásadní problém (rozbitý příběh, nefunkční střih v celém filmu), řekni to uživateli a zeptej se, jestli přejít na pečlivý režim.

**Další:** každý film doporuč dělat v nové relaci. Dlouhá relace přes víc filmů zpomaluje každý krok. Na konci uveď čas výroby (od zadání, od schválení scénáře, délku renderů).

Měřeno: „Chufuovi kámoši“ (35 s, cartoon-3d-short, 6. 12. 2026) trval 21,5 min od zadání (scénář s kritikou 3,5 min, výroba 18 min, z toho dva rendery 3,5 a 4 min). Převzal ale scénu ze šablony a podle zadavatele to vypadalo divně, proto od té doby platí „scéna je vždy nová“.

**Pečlivý režim** = oddíly 1–5 přesně tak, jak jsou napsané níže (10 námětů, tři kritici a až tři kola, tabulky fází, výrobci a kontrolor v cyklu, opakovaná kontrola).

## 1. Scénář

Před psaním přečti `references/komedie.md` (vtipné formáty) nebo `references/pribeh.md` (ostatní).

1. **Deset námětů.** Deset vět „co kdyby“: běžný svět + jedna neobvyklá věc. Obecné škrtni, nech tři nejkonkrétnější a nejvíc obrazové.
2. **Hra.** Jedna věta: „Hra je: ___.“ Když to nejde jednou větou, hra tam není. K ní tři stupňování („když platí tohle, co dalšího platí?“), největší poslední.
3. **Rychlý draft** celého scénáře bez zastavování.
4. **Pointy.** Ke každé pointě 3–5 variant, nech nejvtipnější. Nejvtipnější slovo je poslední ve větě. Konkrétní slovo místo obecného.
5. **Zkouška postav.** Když větu nebo akci může udělat i jiná postava, přepiš ji.
6. **Obrazová zkouška.** První 1,5 s funguje jako zmrazený snímek. Každý beat má viditelnou akci. Konec je čitelný bez zvuku.

Tvrdá pravidla:
- Jedna postava, jeden cíl, jedno místo, jedna pointa, která plyne z příběhu. Nejvýš 3 postavy nebo skupiny.
- Háček v 0–1,5 s: obraz, který nutí k otázce, plus otevřená otázka. Žádné logo, žádný úvod.
- Beaty se spojují přes „ale“ a „proto“. „A pak“ znamená výčet, ne příběh.
- Každých 5–8 s se něco změní: nová informace, zvrat, stupňování, reakce.
- Co háček slíbil, splní film do 70 % délky. Pak už jen pointa.
- Každá postava z prvních 10 s se vrátí v posledních 5 s, nebo ve filmu nemá být.
- Věta vypravěče má nejvýš 12 slov a neříká to, co je vidět. Asi 2 slova za vteřinu, celý čas vyplněný dějem.
- Zvolená délka řídí rozsah: 30 s = jedna hra, 3 stupňování, pointa.
- Fakta ověř na internetu dřív, než je napíšeš do scénáře.

## 2. Kritika (povinná, vždy; v rychlém režimu jedna kritika podle oddílu 0)

Scénář se před uživatelem vždy zkritizuje. Nikdy ho neposílej bez kritiky, ani když vypadá dobře.

Pusť souběžně tři nezávislé kritiky (subagenti, `model: "opus"`), každý dostane jen scénář, délku, styl a svoji roli:

1. **Divák po vteřinách.** Cizí člověk na TikToku, zvuk vypnutý. Vteřinu po vteřině: co vidí, co si myslí, kde by odjel palcem a proč. Rozumí háčku za 1,5 s?
2. **Dramaturg.** Jaká je hra jednou větou? Stupňuje se, nebo se opakuje? Která věta jen vysvětluje? Která postava zmizí? Kde je „a pak“ místo „ale/proto“? Je pointa překvapivá, nebo ji divák čeká?
3. **Výroba ve stylu.** Dá se každý beat ukázat ve zvoleném stylu čitelně na mobilu? Co je moc malé, moc rychlé, moc věcí naráz? Kolik akcí připadá na vteřinu? Vejdou se věty do svých záběrů?

Každý kritik oboduje 1–10: námět, hra, věty, postavy, obraz bez zvuku, pointa, vyrobitelnost. Hranice: průměr aspoň 8 a žádné kritérium pod 7. Jinak přepiš a pusť kritiku znovu, nejvýš tři kola.

Kritiky nevyřizuj jako seznam úkolů. Když kritik chce přidat prvek, který z příběhu neroste, nepřidávej ho. Cílem je jeden silnější příběh, ne splněný dotazník.

uživateli pošli: scénář, hru jednou větou, body kritiků, co se po kritice změnilo a co zůstává nejslabší místo.

## 3. Zvuk dřív než obraz

1. Hlas (dabing přes ElevenLabs), změřit časy slov, ověřit přepisem (`--lang cs`).
2. Hudba: změř tempo a mřížku dob podle `references/strih-na-rytmus.md` (kód je použitelný beze změny; text je čínsky). Střihy a klíčové akce patří na doby.
3. Velké rány přes celý obraz (otřes, záblesk, skok měřítka) nejvýš 2–3 za film, na nejsilnější doby. Ostatní doby řídí jen čas střihu, ne sílu pohybu.
4. Zvukové efekty podle `references/zvukovy-design.md`: jen na akce, které v obraze opravdu jsou, zarovnané na špičku zvuku, ne na začátek souboru.

## 4. Pohyb

Ke každé důležité akci (ne ke každému snímku) napiš před programováním:

- Jednu větu: kdo, co chce, jakou silou, kam, s jakým pocitem.
- Tabulku fází: klid → nápřah → akce → kontakt → přestřelení → usazení. U každé délka, poloha, rychlost na hranici.

Pravidla, která kontrolor vrací nejčastěji:
- Nápřah míří proti směru akce a je vidět. Gesto trvá aspoň 0,35 s.
- Rychlá akce je rozložená aspoň do 4–5 snímků. Přesun za jeden snímek je skok, ne rychlost.
- Zmáčknutí a protažení jen kolem zrychlení a dopadu. Kontaktní bod při tom stojí.
- Druhotný pohyb (vlasy, čepice, řetěz, sníh) začíná později a usazuje se později než hlavní.
- Stání není zamrznutí: v klidu zůstává drobný pohyb.
- Stoupání a klesání nejsou stejně dlouhé. Stejné křivky na všem vypadají strojově.
- Efekt (částice, otřes, rozmazání) neschovává slabou pózu. Akce musí fungovat i bez něj.
- Stav je funkce času: `stav = f(t)`. Nic si nepamatuje minulý snímek.

Před programováním pohybu vždy spusť skill `disney-animation-rule-skill` (nástrojem Skill) a postupuj podle jeho Workflow. Podrobnosti: `~/.claude/skills/disney-animation-rule-skill/references/twelve-principles.md` a `implementation-patterns.md`.

## 5. Výroba a kontrola

V rychlém režimu: vyrábí hlavní model, jedno kolo náhledů, jeden render na pozadí a jedna kontrola (oddíl 0). Kontrolní seznam níže platí v obou režimech, v rychlém ho kontrolor projde jednou.

- Výrobu dělají subagenti na Opusu (`model: "opus"`), kontrolu subagent na Sonnetu (`model: "sonnet"`). Hlavní model zadává a ověřuje. Výrobce → nezávislý kontrolor → opravy → kontrola znovu.
- Obraz se kontroluje přes mřížky snímků, ne přes jednotlivé snímky (globální `CLAUDE.md`, oddíl Kontrola videa).
- Kontrolor nedostane zprávu výrobce, jen zadání a video. Kromě bodů zadání vždy prověří:
  - každý střih na mřížce z okolí střihu (např. 1 s, `fps=12`, `tile=4x3`): nic nepřeskočí, nezmizí, neprolíná se;
  - čitelnost po zmenšení na šířku 360 px;
  - titulky: přesný text, diakritika, bezpečná zóna, nezakrývají obličej ani akci, aspoň 1,8 s na větu;
  - zvuk proti obrazu měřením špiček z vlny;
  - pohyb podle oddílu 4: má akce nápřah, váhu a usazení?
  - udržení: je mezi 5. a 8. vteřinou a pak v každém dalším úseku změna?
  - závěr podle `references/zaverecna-kontrola.md`.
- Po kontrole porovnej hotový film se scénářem: je v něm hra, všechna stupňování a pointa tak, jak byly schválené?

## Zdroje

- `references/komedie.md`, `references/pribeh.md`: Video Factory (LordVayron/video-factory, MIT).
- `references/strih-na-rytmus.md`, `zvukovy-design.md`, `zaverecna-kontrola.md`: video-shotcraft (Vincentwei1021/video-shotcraft, Apache 2.0).
- Pravidla pohybu: disney-animation-rule-skill (vibe-motion/skills).
