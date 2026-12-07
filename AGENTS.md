# AGENTS.md — skynni.pl

Statyczne portfolio Astro 5 (czysty CSS w `src/styles/global.css`, bez frameworka CSS).

## Mapa plików
- `src/pages/index.astro` — układ strony, sekcja „Nowość” i orkiestracja odtwarzaczy audio
- `src/layouts/Layout.astro` — `<head>`, SEO, Open Graph, Twitter Card i JSON-LD (lista ról generowana z `characters.ts`)
- `src/data/` — źródła treści: `characters.ts`, `tracks.ts`, `lektorCards.ts`, `socials.ts`
- `src/components/` — `Hero`, `Navbar`, `CharCard`, `CharModal`, `MusicTrack`, `LektorCard`, `AudioPlayer`, `FloatingPlayer`
- `src/scripts/audioUtils.ts` — formatowanie czasu, seek z klawiatury i bezpieczny `localStorage`
- `public/` — jedyne źródło plików statycznych (`robots.txt`, `sitemap.xml`, `CNAME`, `assets/`)

## Dodawanie realizacji i mediów
- **Dubbing:** dodaj obraz `.webp` (maks. 800 px) do `public/assets/images/characters/` i audio `.mp3` do `public/assets/audio/dubbing/`, wpisz obiekt w `src/data/characters.ts` (z `imageWidth`/`imageHeight` i opcjonalnym `videos` YouTube/TikTok) oraz dopisz obraz do `public/sitemap.xml` (najnowszą rolę podmień w `.latest-production` w `src/pages/index.astro`).
- **Muzyka:** dodaj `.mp3` do `public/assets/audio/muzyka/` i wpis w `src/data/tracks.ts` (pole `acapellaSrc` automatycznie włącza przełącznik wersji).
- **Lektorstwo:** dodaj `.mp3` (`audio/mpeg`) do `public/assets/audio/lektorstwo/` i wpis w `src/data/lektorCards.ts`.

## Konwencje i pułapki
- Odtwarzacze (`index.astro`, `CharModal`, `FloatingPlayer`) synchronizują stan przez zdarzenia `fp:play`, `char-modal-audio-takeover`, `char-modal-closed` oraz natywne `play`/`pause` na `<audio>`.
- Motyw sezonowy działa automatycznie 1.12–6.01 (podgląd `?winter=1`, główny wyłącznik `WINTER_ENABLED` w `src/config/seasonal.ts`, izolowane `winter.css` i `WinterOverlay.astro`).
- W atrybutach meta/OG i JSON-LD zapisuj alias w nawiasie `(skynni)` i stosuj polską wielkość liter (sentence case).

## Weryfikacja
- Uruchamiaj `ASTRO_TELEMETRY_DISABLED=1 npm run check`, `npm run check:assets` i `npm run build` (wyłączenie telemetrii zapobiega `EPERM` w sandboxie Windows).
- CI (`.github/workflows/deploy.yml`) używa `npm ci` — po edycji `package.json` odśwież `package-lock.json` przez `npm install`.
