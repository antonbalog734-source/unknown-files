# Test report — Release 2.2 RC
PASS — SK/EN VM test: 80 dátových záznamov, 16 aplikácií definovaných, 10 hlavných hádaniek, 9 samostatných zakončení, relevantné vs. irelevantné stopy, dialóg, obnova dát, vedľajší prípad, validácia a migrácia uloženia.
PASS — Simulácia Service Worker: presné súbory cache, install/activate, oddelenie od inej aplikácie, offline odpovede pri navigácii a načítaní ikon/manifestu.
PASS — Syntax trojice JS skriptov a service workera, validný JSON manifest.
Obmedzenie: lokálny Chromium nepodarilo spustiť (chýba binárka v prostredí). VM testy nie sú koncové testy prehliadača. Fyzická PWA inštalácia, dotykové ovládanie a režim lietadlo na skutočnom zariadení vyžadujú manuálne overenie.
