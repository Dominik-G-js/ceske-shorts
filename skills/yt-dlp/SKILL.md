---
name: yt-dlp
description: Stáhne video, zvuk nebo titulky z YouTube, TikToku, Instagramu, X, Facebooku a dalších webů přes lokální yt-dlp (+ ffmpeg). Použij, když uživatel pošle odkaz na video a chce ho stáhnout, vytáhnout zvuk, titulky nebo podklad pro střih či Remotion.
---

# yt-dlp – stahování videí

Potřeba: `yt-dlp` (`python -m pip install -U "yt-dlp[default]"`), `ffmpeg`/`ffprobe` a `deno` v PATH.
Volitelně: `curl_cffi` (`--impersonate chrome` pro TikTok a weby s ochranou), `AtomicParsley`, `aria2c` (`--downloader aria2c`).
Funguje ve Windows (PowerShell, cmd, Git Bash), v macOS i v Linuxu.

Výchozí nastavení si můžeš dát do konfigurace yt-dlp (Windows `%APPDATA%\yt-dlp\config`, jinde `~/.config/yt-dlp/config`),
například složku pro stahování, nejlepší kvalitu do MP4, metadata, náhled a kapitoly.
Jinou složku dej přes `-P "cesta"`, konfiguraci vypneš přes `--ignore-config`.

## Postup
1. Stahuj do složky, kterou uživatel určí; jinak do `./stazene/` v aktuálním projektu (vytvoř, když chybí).
2. Vyber příkaz níže. Název souboru: `-o "%(title).80s [%(id)s].%(ext)s"`.
3. Po stažení ověř: `ffprobe -v error -show_entries format=duration:stream=codec_name,width,height -of csv=p=0 SOUBOR`.
4. Uživateli napiš cestu k souboru, rozlišení, kodek a délku.

## Příkazy
Nejlepší kvalita do MP4:
    yt-dlp -f "bv*+ba/b" --merge-output-format mp4 URL
MP4 s H.264 + AAC (pro Remotion, střih, přehrávače):
    yt-dlp -f "bv*[vcodec^=avc1]+ba[ext=m4a]/b[ext=mp4]/bv*+ba/b" -S "vcodec:h264,res,acodec:m4a" --merge-output-format mp4 URL
Jen zvuk (MP3):
    yt-dlp -x --audio-format mp3 --audio-quality 0 URL
Titulky bez videa (cs/sk/en, SRT):
    yt-dlp --write-subs --write-auto-subs --sub-langs "cs,sk,en" --convert-subs srt --skip-download URL
Úsek videa (např. 1:00–1:30):
    yt-dlp --download-sections "*1:00-1:30" -f "bv*+ba/b" --merge-output-format mp4 URL
Seznam formátů:
    yt-dlp -F URL

## Problémy
- Chyba „Sign in to confirm“ / vyžaduje přihlášení: `--cookies-from-browser chrome` (jen se souhlasem uživatele).
- Starší verze nebo rozbitý extraktor: `python -m pip install -U "yt-dlp[default]"`.
- Stahuj jen obsah, ke kterému má uživatel právo (vlastní, volná licence, podklad pro komentář); u cizího obsahu upozorni na autorská práva.
