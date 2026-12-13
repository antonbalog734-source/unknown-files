# UNKNOWN FILES — The Missing Signal
**Release 2.2 (RC)** — Slovenská / English detektívna hra. Fiktívny príbeh, 12 kapitol, 9 zakončení, 16 aplikácií. Bez účtu a platených API.

## Hranie a inštalácia
- PC: rozbaľ ZIP, otvor index.html v prehliadači. Pre PWA obsluhuj súbory cez HTTPS alebo localhost.
- GitHub Pages: v Settings → Pages → Deploy from a branch vyber main a /(root), potom Save. Použi adresu zobrazenú GitHub Pages.
- Android / Chrome: prvýkrát otvor publikovanú adresu online. Po načítaní offline súborov vyber Inštalovať aplikáciu v menu Chrome alebo tlačidlo inštalácie v hre, ak je dostupné.
- iOS / Safari: Zdieľať → Pridať na plochu. Počítač Chrome/Edge: ikona inštalácie v adresnom riadku alebo ponuka.
- Vypni dáta/Wi-Fi, znovu otvor aplikáciu a over pokračovanie. Uložené hry sú lokálne v konkrétnom prehliadači/origine; export JSON slúži ako záloha a prenos.

## Vývoj
Hra nemá externé závislosti. Priložené skripty testovania: `node tests/test.cjs` a `node tests/test-pwa.cjs` (simulovaný DOM a Service Worker, nie fyzické zariadenie).
Pri aktualizácii cache zmeň verziu v service-worker.js a index.html súčasne. Na GitHub Pages nemusíš používať vlastný workflow, nasadenie z main / root postačuje.

## Rozsah a obmedzenia
Táto aktualizácia opravuje existujúcu hru a inštaláciu; nepredstavuje úplnú komerčnú edíciu. Dĺžka 3–5 hodín a kompletnosť všetkých prekladov nie sú overené. Audio, CCTV a operačný systém sú fiktívne simulácie. Hra neobsahuje sledovanie používateľov; ukladá postup lokálne. Obsah je verejne čitateľný v HTML zdrojovom kóde. 
