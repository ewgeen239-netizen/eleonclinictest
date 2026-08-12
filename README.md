# Eleon Clinic — prototyp strony i systemu rezerwacji

Demo produktowe: strona kliniki medycyny estetycznej w Warszawie, rezerwacja widoczna wprost na
stronie oraz panel recepcji. Wszystkie dane (pacjenci, rezerwacje, statystyki) są fikcyjne.

## Uruchomienie

```bash
npm install && npm run dev
```

Podgląd na `http://localhost:5173`. Build produkcyjny: `npm run build` → katalog `dist/`.

## Śledzenie źródeł

Adres przyjmuje parametr `?src=` — tym samym mechanizmem oznacza się linki w kampaniach:

- `?src=ig_bio` — Instagram Bio
- `?src=ig_story` — Instagram Story
- `?src=ig_ads` — kampania płatna
- `?src=google`, `?src=polecenie`, brak parametru → wejście bezpośrednie

Źródło widać na stronie (przy widgecie rezerwacji), zapisuje się w rezerwacji i trafia do panelu
kliniki razem ze statystyką 30-dniową.

## Struktura

| Ścieżka | Zawartość |
| --- | --- |
| `src/App.jsx` | Przełączanie widoków (strona / panel), stan rezerwacji, wpięcie modułu rezerwacji |
| `src/data.js` | Katalog w 7 kategoriach, FAQ zabiegów, zespół, rezerwacje z historią klienta, źródła, statystyki |
| `src/lib/utils.js` | Ceny, daty (klucz dnia w czasie lokalnym), generator terminów, plik `.ics`, odczyt źródła z adresu |
| `src/lib/ui.jsx` | Ikony liniowe, przyciski, **segmentowane pigułki kategorii**, chipy metadanych, nagłówki sekcji, neutralne wypełniacze obrazowe |
| `src/lib/motion.jsx` | `Reveal` (odsłanianie sekcji przy przewijaniu, z bezpiecznikiem czasowym) i `CountUp` (liczniki w panelu) |
| `src/components/Landing.jsx` | Nawigacja, hero z wejściem kaskadowym, pas zaufania, **widget rezerwacji na stronie**, katalog z pigułkami, „Jak wygląda wizyta”, zespół, dokumentacja efektów, FAQ, pas dla kliniki, stopka, przyklejone CTA mobilne |
| `src/components/Booking.jsx` | Rezerwacja: krok 1 zabieg + FAQ zabiegu, krok 2 specjalista/data/godzina, krok 3 dane, zgody i przeciwwskazania, ekran potwierdzenia z `.ics` |
| `src/components/Dashboard.jsx` | Panel kliniki: KPI z licznikami, oś dnia z historią klienta, kanban statusów, podsumowanie dla recepcji, kolejka kontaktów, źródła, popularność zabiegów |
| `src/index.css` | Paleta (porcelana, len, grafit, róż, szampan, akcent medyczny), cienie, typografia, animacje |

## Kategorie katalogu

Segmentowany wybór (pigułki, nie zwykłe przyciski) z licznikiem pozycji:
Konsultacja · Skóra · Anti-aging · Modelowanie · Regeneracja · Laser · Promocje.
Karty filtrują się natychmiast, aktywna pigułka sama wjeżdża w kadr na mobile.

Na każdej karcie chipy metadanych: czas trwania, cena od, rekonwalescencja, „Popularne”,
„Konsultacja wymagana”, oznaczenie zaliczki.

## Co pokazuje demo

- rezerwacja widoczna wprost na stronie (zabieg → dzień → godzina) i domykana w jednym kroku;
- rezerwacja z witryny trafia natychmiast do panelu, ze znacznikiem źródła i notatką pacjenta;
- katalog grupowany po problemie klienta, nie po nazwie preparatu;
- FAQ zabiegu wyświetlane przed rezerwacją — ogranicza powtarzalne pytania w wiadomościach;
- zaliczka przy droższych zabiegach, tag VIP, ryzyko no-show, kolejka kontaktów (DM i nieodebrane);
- notatka wewnętrzna o przeciwwskazaniach, historia klienta: ostatnia wizyta, preferowany
  specjalista, suma wizyt, liczba notatek;
- zmiana terminu bez utraty historii, przypomnienie SMS, podsumowanie dnia dla recepcji;
- kanban statusów: Nowe → Potwierdzone → Do przełożenia → Zakończone (kliknięcie karty przesuwa dalej).

System można połączyć z Booksy albo zastąpić prostszym własnym systemem — decyzja należy do kliniki.

## Motion

Kaskadowe wejście hero, odsłanianie sekcji przy przewijaniu, miękkie unoszenie kart zabiegów,
animowane przejścia kroków rezerwacji, liczniki KPI i podświetlenie wiersza przy zmianie statusu.
Wszystko wyłącza się przy `prefers-reduced-motion: reduce`.

## Ograniczenia prototypu

Brak backendu — stan żyje w pamięci przeglądarki i znika po odświeżeniu. Grafik terminów jest
generowany deterministycznie z daty i specjalisty. Brak zdjęć pacjentów i obietnic efektu
medycznego; miejsca na fotografie to neutralne wypełniacze.
