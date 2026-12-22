# Opsigelsesperioden: hvad er skjult, og hvordan det gendannes

Baggrund: aftalen om opsigelse af 1. december 2026. I opsigelsesperioden må LearnAI ikke indeholde AI-rådgivning eller indhold, der henvender sig til virksomheder og ledere eller til erhvervsmæssig brug af AI. AI-nyheder fra offentlige kilder, generel vejledning i AI-værktøjer og et kursus til private, der ikke handler om arbejde, er inden for rammen.

Alt er skjult i stedet for slettet. Hver ændret række ligger med sine oprindelige værdier i `private.notice_period_backup` (`table_name`, `row_id`, `data`, `reason`). Tabellen er ikke eksponeret via API'et.

## Database

| Tabel | Ændring | `reason` |
| --- | --- | --- |
| `use_cases` | Alle 62 er sat til `published = false` | `unpublish` |
| `events` | Alle er sat til `published = false` | `unpublish` |
| `resources` | Bøger og podcasts rettet mod virksomheder og ledere er sat til `published = false` | `unpublish` |
| `content_items` | 45 arbejdsrettede prompts, alle 15 artikler og guides samt business-, marketing- og rådgivende nyheder er sat til `status = 'draft'` | `unpublish` |
| `content_items` | Afsnittene "Hvad det betyder for jer" og "Hvad man kan gøre nu" (og de engelske versioner) er fjernet fra de nyheder, der er tilbage | `strip-advice` |
| `content_items` | Sikkerhedsteksten på prompts nævner ikke længere organisation og virksomhedsdata, og fem prompts har fået enkelte ord ændret | `privacy-notice`, `prompt-wording` |
| `content_tags` | Tagget "AI for ledere" er fjernet fra de prompts, der er tilbage | `untag` |
| `tools` | Taglines, beskrivelser, nøglefunktioner og priser er skrevet til privat brug | `consumer-copy` |
| `lessons`, `course_modules` | Det gratis kursus er omskrevet til privat brug | `consumer-course` |

Fuld gendannelse (kun hvis privat-udgaven skal opgives): For hver række i backuppen, nyeste `id` først, skrives felterne i `data` tilbage på `row_id` i `table_name`. For `reason = 'untag'` indsættes rækken i `content_tags` igen.

## Kode

- `src/lib/demo-site/notice-period.ts` lukker `/use-cases`, `/events`, `/arbejdskompas`, `/mentor`, `/virksomheder`, hele `/en` og `/api/ai`. `src/middleware.ts` sender lukkede sider til forsiden (`/demo-site` med demo-adgang).
- Menu, mobilbjælke, footer og forside peger på nyheder, podcast, ugebrief, prompts, værktøjer og det gratis kursus.
- `src/lib/content/tool-guide-links.ts`: kun Work-indgangen linker til guides, så værktøjerne ikke linker til de skjulte guides.
- `src/lib/podcast/latest-episode.ts`: `visibleTopics()` viser kun sporene Business og Marketing i Work-indgangen.
- `scripts/prepare-weekly-news-import.mjs` springer Business og Marketing over og fjerner rådgivende afsnit, så nye uger ikke bringer dem tilbage.

## To indgange: Private og Work

Alle rækker i `content_items`, `use_cases`, `tools`, `resources`, `events` og `courses` har feltet `audience` med `private`, `work` eller begge. Nye rækker er `work`, indtil nogen vælger andet, så glemt opmærkning skjuler indholdet i stedet for at vise det. Feltet vælges i admin på hver formular. Importscripts, der ikke sætter feltet, giver derfor skjult indhold.

- `/privat` er den private indgang. Demo-forsiden viser det samme, så længe Work er lukket.
- `/arbejde` er Work-indgangen med egen menu. Fælles sider beholder valget med `?til=arbejde`.

Work er lukket med to uafhængige låse:

1. `WORK_AUDIENCE_ENABLED = false` i `src/lib/content/audience.ts` lukker ruter, menu og links.
2. `private.audience_settings.work_enabled = false` får RLS til at skjule rent Work-indhold, også ved direkte kald til Supabase.

**Work må først åbnes, når opsigelsesperioden er slut, eller TEKNIQ har godkendt det skriftligt.** Sådan åbnes det:

1. Gendan `published` og `status` for rækkerne med `reason = 'unpublish'` i `private.notice_period_backup`. Skriv kun de to felter tilbage.
2. Kør `update private.audience_settings set work_enabled = true, updated_at = now();`.
3. Sæt `WORK_AUDIENCE_ENABLED` til `true` i en PR, og fjern spærren for Business og Marketing i `scripts/prepare-weekly-news-import.mjs`.

Rul ikke hele backuppen tilbage: Værktøjer, det gratis kursus og de 15 prompts er skrevet til privat brug, og de gamle tekster ville overskrive dem.

Tre guides er skrevet til den private indgang og er ikke omfattet af backuppen: madplan, træningsmakker og spil til børn (`20261222120000_everyday_guides.sql`).

## Ikke dækket

- Podcastens lydfil kan stadig nævne business- og marketingnyheder, fordi `scripts/generate-weekly-podcast.mjs` bygger på hele nyhedspakken. Pakken skal laves uden de to spor, eller manuskriptet skal tjekkes, før lyden genereres.
- De skjulte guides ("Hvad er ChatGPT/Claude/Gemini" og flere) kan genudgives, når de er omskrevet til privat brug. De er tilladt som generel vejledning, men er i dag skrevet med arbejdseksempler.
