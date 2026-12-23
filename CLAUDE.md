# AluArt – strona internetowa

Strona firmy AluArt (dawniej AluVetra), na wzór jbenergies.com. Podgląd: https://burek-sudo.github.io/aluart/
Odpowiadaj po polsku, prostym językiem.

## Co gdzie jest
- `aluart/` – gotowa strona. Pliki .html powstają automatycznie, NIE edytuj ich ręcznie.
- `aluart/js/ustawienia.js` – cena za m², VAT, transport, telefon i e-mail konfiguratora.
- `aluart/css/styl.css` – wygląd. `aluart/js/konfigurator.js` i `model.js` – konfigurator i model 3D.
- `_aluart-zrodla/tresci.py` – teksty wszystkich podstron. `_aluart-zrodla/buduj.py` – szkielet strony, menu, stopka, telefon.
- `zdjecia.py` i `trasuj.py` potrzebują oryginalnych zdjęć i logo, których tu nie ma (repozytorium jest publiczne). Do zwykłych zmian nie są potrzebne.

## Jak pracować
1. Zacznij od `git pull`.
2. Po zmianie treści uruchom z głównego folderu: `python _aluart-zrodla/buduj.py`, potem `node _aluart-zrodla/spr.js` (sprawdza linki i zdjęcia).
3. Podgląd: serwer `aluart` z `.claude/launch.json` (port 8780). Animacja wejścia: adres z `?wejscie`.
4. Publikacja: commit i `git push` na gałąź `main`. Strona odświeża się po około minucie.

## Ustalenia
- Konfigurator na stronie głównej, zaraz pod pierwszym ekranem: dom z betonową opaską i wnęką. Zestaw składa się sam w ok. 4 s (profile ramowe na boki, tor górny i dolny, szyby), bez osobnych przewijanych kroków, 490 zł netto/m² za zestaw do własnego montażu + transport. Szerokość do 12 m; od 6 m szyby zawsze rozsuwają się na boki od środka.
- Telefon 669 551 514. Logo: domek ze starego znaku i napis AluArt.
- Zdjęcia: tylko ze strony aluvetra.pl i z Facebooka AluVetra. Nie używać zdjęć Salgat.
- Stopka: „Projekt i opracowanie: Marcin Burek”, kliknięcie otwiera e-mail.
- `PODGLAD=True` w `buduj.py` ukrywa stronę przed Google. Przed wgraniem na docelową domenę ustaw `False` i popraw adres `DOM`.
- Formularze wymagają serwera z PHP (`wyslij.php`). Na GitHubie nie wysyłają i pokazują telefon oraz gotowy e-mail.

## Do zrobienia / potwierdzenia
Nowy e-mail i domena, lista części zestawu (klej montażowy?), dopłaty za kolor i szkło, koszt transportu, przejrzenie polityki prywatności (pełna nazwa firmy, okres 12 miesięcy), szerokość skrzydła przy 12 m (1,2 m, a karta systemu podaje 1,1 m), film z montażu pochodzi z Salgat (logo podmienione).
