# Jak přispět

Díky, že chceš pomoct. Projekt je pro českou a slovenskou komunitu, takže issues, pull requesty i diskuse můžou být česky nebo slovensky (anglicky taky).

## Postup

1. Založ issue s tím, co chceš změnit (chyba, nový žánr, styl, ukázkový scénář…). U menších oprav rovnou pull request.
2. Udělej fork a větev, změnu a pull request s krátkým popisem: co a proč.
3. Před odesláním spusť testy: `cd generator && npm test`.

## Pravidla

- **Pravidla scénářů jsou v jednom souboru:** `generator/src/scenar.mjs`. Skill má jeho přesnou kopii v `skills/naucne-shorts-cz/references/scenar.mjs`. Když změníš jedno, zkopíruj to i do druhého (test to hlídá).
- **Fakta:** ukázkové scénáře a příklady v promptech musí stát na ověřených zdrojích. Ke každému číslu, jménu a datu přidej odkaz.
- **Žádné cizí autorské dílo:** nepřidávej stažená videa, hudbu, zvuky ani obrázky bez licence, která to dovoluje.
- **Žádné osobní údaje:** žádné klíče API, hesla, cesty z tvého počítače, e-maily ani adresy serverů.
- **Čeština v promptech:** mluvená, krátké věty, bez anglicismů tam, kde je běžné české slovo.

## Nápady, kde začít

- slovenská verze promptů (`ZANR`, `STYL`, `remeslo`, `UKAZKY` v `scenar.mjs`) a přepínač jazyka v CLI;
- ukázkové scénáře do `examples/`;
- šablona výroby (Remotion) pro jeden výtvarný styl;
- odhad ceny volání a souhrn spotřeby tokenů v CLI.
