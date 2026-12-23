# AluArt – strona internetowa

Strona firmy AluArt (dawniej AluVetra), na wzór jbenergies.com. Podgląd: https://burek-sudo.github.io/aluart/
Odpowiadaj po polsku, prostym językiem.

## Co gdzie jest
- `aluart/` – gotowa strona. Pliki .html powstają automatycznie, NIE edytuj ich ręcznie.
- `aluart/js/ustawienia.js` – cena za m², VAT, transport, telefon i e-mail konfiguratora.
- `aluart/css/styl.css` – wygląd. `aluart/js/konfigurator.js` i `model.js` – konfigurator i model 3D.
- `_aluart-zrodla/tresci.py` – teksty wszystkich podstron. `_aluart-zrodla/buduj.py` – szkielet strony, menu, stopka, telefon.
- Oryginały zdjęć i logo: `_aluart-zrodla/foto/` i `_aluart-zrodla/logo4x.png`. Są tylko na laptopie, w tym folderze (kopii na Dysku Google już nie ma). `.gitignore` nie wpuszcza ich na GitHub, bo repozytorium jest publiczne, a na oryginałach widać tablice rejestracyjne. Nie dodawaj ich do gita. Potrzebują ich tylko `zdjecia.py` i `trasuj.py`; do zwykłych zmian nie są potrzebne.
- `kadry.py` i `zdjecia.py` wymagają biblioteki Pillow (`pip install pillow`).

## Jak pracować
1. Zacznij od `git pull`.
2. Po zmianie treści uruchom z głównego folderu: `python _aluart-zrodla/buduj.py`, potem `node _aluart-zrodla/spr.js` (sprawdza linki i zdjęcia).
3. Podgląd: serwer `aluart` z `.claude/launch.json` (port 8780). Animacja wejścia: adres z `?wejscie`.
4. Publikacja: commit i `git push` na gałąź `main`. Strona odświeża się po około minucie.

## Ustalenia
- Kolejność strony głównej: pierwszy ekran, „Co budujemy” (zadaszenia, zabudowy, systemy przesuwne obok siebie, bez slajdów), osłony, zestaw do montażu, etapy, o nas, realizacje.
- Zdjęcia w równych kadrach 4:3 robi `python _aluart-zrodla/kadry.py` (lista kadrów w środku) do `aluart/img/k/`. Realizacje są podzielone na rodzaje, bez filtra.
- Cena netto zestawu jest zaokrąglana do najbliższych 50 zł (`zaokraglenie` w `ustawienia.js`), brutto liczy się od zaokrąglonej kwoty.
- Przed konfiguratorem jest sekcja „Montujemy my albo Ty”: od A do Z z naszą ekipą albo zestaw do własnego montażu. Cały konfigurator ma się mieścić w jednym ekranie laptopa 15 cali (sprawdzać 1536×730 i 1366×650).
- Stawki za m² ani dopłaty za szkło nie pokazujemy klientowi nigdzie: widać tylko cenę zestawu i informację o transporcie.
- Konfigurator na stronie głównej, pod osłonami: dom z betonową opaską i wnęką. Zestaw składa się sam w ok. 4 s (profile ramowe na boki, tor górny i dolny, szyby), bez osobnych przewijanych kroków. Domek stoi w stałym ujęciu w stylu Simsów: lekko z lewej i z góry, z umeblowanym pokojem i ogrodem, bez obracania (kadr: `az`, `el` w `konfigurator.js`); kliknięcie w szyby, w wybraną stronę otwierania albo w „Otwórz/Zamknij szyby” przełącza je, 490 zł netto/m² za zestaw do własnego montażu + transport. Szerokość do 12 m; od 6 m szyby zawsze rozsuwają się na boki od środka.
- „Inny RAL” w konfiguratorze: profile na modelu zmieniają kolor co chwilę (10 kolorów, lista `POKAZ` w `konfigurator.js`), a klient wpisuje swój numer RAL, który trafia do zamówienia.
- Telefon 669 551 514. Logo: domek ze starego znaku i napis AluArt.
- Zdjęcia: tylko ze strony aluvetra.pl i z Facebooka AluVetra. Nie używać zdjęć ani filmów Salgat i Nexhed.
- Stopka: „Design: Marcin Burek”, kliknięcie otwiera https://burekpromo.pages.dev/ w nowej karcie.
- `PODGLAD=True` w `buduj.py` ukrywa stronę przed Google. Przed wgraniem na docelową domenę ustaw `False` i popraw adres `DOM`.
- Formularze wymagają serwera z PHP (`wyslij.php`). Na GitHubie nie wysyłają i pokazują telefon oraz gotowy e-mail.

## Stan na 23.12.2026
Strona jest skończona i po audycie. Projekt przeniesiony z komputera w firmie na laptop, folder `C:\AluArt`. Następny etap to wrzucenie na serwer: formularze (`wyslij.php`), nowa domena, polityka prywatności (zdanie o wersji roboczej na GitHubie), wyłączenie noindex. Do tego czasu noindex zostaje.

## Ustalone 23.12.2026
- Szkło w zestawie do montażu: VSG 44.2 (ok. 21 kg/m²).
- Klej montażowy nie jest w cenie zestawu i nie informujemy o tym na stronie.
- Transport ustalany indywidualnie (w `ustawienia.js`: `transport: null`).
- Szyba może mieć 1,2 m szerokości, więc 12 m całości jest w porządku.
- Każdy kolor RAL w cenie. Szkło grafitowe, mleczne i brązowe: dopłata 80 zł netto/m², w `ustawienia.js`: `doplataSzklo`.
- Będzie nowa domena, bez pośpiechu.

## Do zrobienia / potwierdzenia
- Aktualny adres i e-mail: strona ma ul. Młyńska 10/6 i aluvetra@interia.pl, a Facebook Bandurskiego 3/105 i wycenyaluvetra@interia.pl.
- Pełna nazwa firmy i przejrzenie polityki prywatności (okres 12 miesięcy to propozycja).
- Czy lista części zestawu się zgadza.
- Po wyborze domeny: `PODGLAD=False` i `DOM` w `buduj.py`, test wysyłki formularzy na serwerze z PHP.
- Przygotować instrukcję montażu zestawu: strona obiecuje, że klient dostanie ją razem z zestawem.
