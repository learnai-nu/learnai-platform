# Produktionsplan – Claude grundkursus

Fra færdigt manuskript til udgivet kursus. Hører til `docs/claude-grundkursus.md`.

**Status ved planens start (21. december 2026):** alt skriftligt indhold er færdigt — 35 lektioner i
otte moduler, standardcase, eksempeldata som kildetekst, quizbank på 24 spørgsmål og en
changelog-review. Intet er fagredaktionelt godkendt, ingen video er optaget, og ingen filer er
konverteret.

**Samlet estimat:** 95-130 persontimer fordelt på fem faser. Realistisk kalendertid 6-8 uger med
delt bemanding, 4 uger hvis video prioriteres.

---

## Fire beslutninger, der blokerer resten

Disse skal træffes, før fase 1 starter. De er billige at træffe nu og dyre at ændre senere.

| # | Beslutning | Blokerer | Anbefaling |
|---|---|---|---|
| B1 | De fire roller i lektion 8.1 | Manuskript til 8.1, videooptagelse | Administration, salg og marketing, projektledelse, faglig specialist |
| B2 | Prispunkt | Betalingsflow, salgsside, intropladser | 299 kr. normal, 199 kr. intro |
| B3 | Overlap mod `ai-i-praksis` | Begge kursers positionering og salgstekst | Gratiskurset svarer "hvad kan AI", dette svarer "hvordan bruger jeg Claude" |
| B4 | Hvem ejer produktionen | Alt nedenfor | Én person med mandat, ikke en arbejdsgruppe |

**B4 er den vigtigste.** En plan på fem faser uden en navngivet ejer bliver til et dokument, ikke et
kursus.

---

## Fase 1 – Fagredaktionel gennemgang (25-35 timer)

**Kan starte nu. Blokerer fase 3 og 4.**

| Opgave | Estimat | Note |
|---|---|---|
| Gennemlæsning af alle 35 lektioner | 12-16 t | Sprog, tone, faglig konsistens |
| **Modul 6: fire faktatjek-bokse** | 6-10 t | Kræver juridisk indsigt. Se nedenfor |
| Validering af quizbankens 24 spørgsmål | 3-4 t | Facit, formuleringer, distraktorer |
| Konsistenstjek af casens tal på tværs | 2-3 t | 120 ansatte, 4.000 medlemmer, 60 henvendelser/uge, §4 |
| CVR- og navnetjek af "Fællesorganisationen Nord" | 1 t | Også personnavnene i mailtråden |
| Ophavsretsgennemgang | 1-2 t | Intet må være kopieret eller oversat fra Claude Academy |

**Modul 6 er fasens kritiske opgave.** De fire bokse kræver:

- Verificering mod Datatilsynets aktuelle vejledning
- **AI-forordningens anvendelsesdatoer slået op på udgivelsesdagen** — de har været genstand for
  ændringsforslag og må ikke gengives fra ældre materiale
- Konservativ, dokumenteret gengivelse af eventuelle krav om AI-kompetence
- Verificering af planforhold mod Anthropics aktuelle vilkår

Har I ikke juridisk indsigt internt, er det den ene post, hvor ekstern bistand er pengene værd.
Alternativet — at udgive uverificerede juridiske udsagn i et betalt kursus — er ikke et alternativ.

**Leverance:** godkendt manuskript, udfyldte faktatjek-bokse med dato, valideret quizbank.

---

## Fase 2 – Produktionsklar casedata (8-12 timer)

**Kan starte nu, uafhængigt af fase 1. Blokerer fase 3.**

| Opgave | Estimat |
|---|---|
| Rejseafregningspolitik → PDF | 1 t |
| Tre infobreve → PDF eller Word | 2 t |
| Ledermødereferat → Word | 1 t |
| Mailtråd → ren tekst og PDF | 1 t |
| Henvendelser og månedstal → CSV og Excel | 1 t |
| Organisationsdiagram → tegnet PDF | 2-3 t |
| Samlet zip-arkiv og download-opsætning | 1-2 t |

**To krav, der er lette at overse:**

1. **Organisationsdiagrammet skal tegnes ordentligt.** Pointen i lektion 4.2 er, at Claude kan læse
   det visuelle i et dokument. En punktliste i en PDF demonstrerer det ikke.
2. **Fælderne må ikke rettes.** Den selvmodsigende dato i referatet, de fem dobbelte henvendelser og
   den uklare §4 er der med vilje. Den, der konverterer filerne, skal vide det.

**Leverance:** alle filer i udgivelsesformat, downloadbare enkeltvis og samlet.

---

## Fase 3 – Videoproduktion (35-50 timer)

**Kræver fase 1 og 2. Fasens største usikkerhed.**

29 videoer på 2-5 minutter, i alt ca. 70 minutter færdig video.

| Opgave | Estimat |
|---|---|
| Forberedelse af optagemiljø og testdata | 4-6 t |
| Optagelse, 29 videoer | 15-20 t |
| Klip og undertekster | 12-18 t |
| Datostempling og kvalitetstjek | 4-6 t |

**Prioriteret rækkefølge, hvis fasen skal deles op:**

1. **Modul 4 og 5 først.** Projekter, artifacts, skills og connectors er sværest at forstå af tekst
   alene. Her gør videoen den største forskel
2. Modul 1 og 2 — de er preview og salgsvindue
3. Modul 3 og 8
4. Modul 6 og 7 kan udgives med tekst alene i version 1

**Tre ting skal verificeres umiddelbart før optagelse:**

- **Dansk diktering** før 8.2. Virker det ikke tilfredsstillende, omskrives eller udskydes lektionen
  — den udgives ikke med et forbehold i brødteksten
- **Claude Sheets** før 4.6. Funktionen blev GA 17. december 2026
- **Tabellen over planafhængige funktioner** mod live produkt

**Fire optageregler fra manuskriptet:**

- Én opgave per video. Aldrig lange sammenhængende optagelser
- Hver video dateres synligt i billedet
- Roller frem for modelnavne på skærmen
- Kun casens testdata. Intet ægte materiale

**Leverance:** 29 videoer med undertekster, tekstresuméer og synlig dato.

---

## Fase 4 – Platform og flow (20-25 timer)

**Kan køre parallelt med fase 3.**

| Opgave | Estimat | Note |
|---|---|---|
| Kursus, moduler og lektioner oprettet i CMS | 6-8 t | 35 lektioner med progression |
| Quizbank med tilfældigt træk | 4-6 t | Eller forsøgsbegrænsning, hvis trækning ikke kan bygges |
| Certifikat: skabelon, verifikations-ID, LinkedIn-deling | 4-5 t | Udstedes af LearnAI.nu |
| Betalings- og adgangsflow på valgt prispunkt | 3-4 t | Inkl. intropris og eventuelt loft |
| Tilgængelighed: mobil, tastatur, skærmlæser | 3 t | |

**To ting, der skal bygges rigtigt første gang:**

1. **Bestågrænsen vises som "9 af 12"**, ikke som procent. 70 procent af 12 findes ikke
2. **Quizbanken skal være på plads, før quizzen går i luften.** En fast quiz med ubegrænsede forsøg
   er ikke en prøve, og certifikatet bliver tilsvarende lidt værd

**Leverance:** kurset gennemførbart fra ende til anden i et testmiljø.

---

## Fase 5 – Lancering (10-15 timer)

| Opgave | Estimat |
|---|---|
| Salgsside og positionering mod `ai-i-praksis` | 4-5 t |
| Cover, SEO og metadata | 2-3 t |
| Changelog-review umiddelbart før udgivelse | 2 t |
| Pilottest med 3-5 deltagere | 3-4 t |
| Rettelser efter pilottest | 2-4 t |

**Pilottesten er ikke valgfri.** Mindst én deltager skal sidde på gratisplanen, så
alternativøvelserne bliver afprøvet rigtigt. Det er her, vi opdager, om de planafhængige lektioner
fungerer for dem, der ikke betaler for Claude.

**Salgssiden skal nævne Anthropics gratis engelske kursus åbent.** Vi konkurrerer på sprog, kontekst
og jura.

---

## Kritisk vej

```
B1-B4 → Fase 1 (fagredaktion) ─┐
                                ├→ Fase 3 (video) → Fase 5 (lancering)
        Fase 2 (casedata) ─────┘        │
                                         │
        Fase 4 (platform) ───────────────┘
```

**Den kritiske vej går gennem fase 1 og 3.** Fase 2 og 4 kan køre parallelt og er ikke flaskehalse.

**Den længste enkeltopgave er modul 6's faktatjek**, fordi den kræver en kompetence, resten af
produktionen ikke bruger. Start den i dag, ikke når resten er klar.

---

## Risici

| Risiko | Konsekvens | Håndtering |
|---|---|---|
| **Produktet ændrer sig under produktionen** | Videoer forældet før udgivelse | Changelog-review hver sjette uge. Én opgave per video, så enkeltlektioner kan genoptages |
| **Modul 6's faktatjek trækker ud** | Hele udgivelsen udskydes | Start fase 1 med modul 6, ikke med gennemlæsningen. Overvej ekstern bistand |
| **Dansk diktering virker ikke godt nok** | Lektion 8.2 kan ikke udgives | Test før optagelse. Lektionen kan udgå uden at kurset falder fra hinanden |
| **Ingen navngiven ejer** | Planen bliver et dokument | B4 træffes først |
| **Overlap mod `ai-i-praksis` uafklaret** | To kurser konkurrerer internt | B3 træffes før salgssiden skrives |
| **Quizbanken bygges ikke** | Certifikatet kan brute-forces | Forsøgsbegrænsning som fallback |
| **Videoproduktionen undervurderes** | Lancering skrider | Fasen kan deles op. Modul 6 og 7 kan udgives med tekst alene |

---

## Anbefalet rækkefølge, de første to uger

**Uge 1**

1. Træf B1-B4. En time på et møde
2. Sæt modul 6's faktatjek i gang. Det er den længste opgave
3. Start konverteringen af casedata. Den er uafhængig af alt andet
4. Afklar, hvem der optager video, og book tiden

**Uge 2**

5. Fagredaktionel gennemlæsning af modul 1-4
6. Forbered optagemiljø og verificér dansk diktering og Claude Sheets
7. Begynd opsætningen i CMS med modul 1 og 2

Første leverance, der kan vises frem: **modul 1 med video**, som også er kursets gratis preview. Det
er et godt internt milepælsmål, fordi det tvinger hele kæden igennem — manuskript, casedata, video,
platform — på et lille udsnit.

---

## Hvad der ikke er med i estimatet

- Oversættelse til andre sprog
- Markedsføringsmateriale ud over salgssiden
- Løbende vedligehold efter udgivelse. **Regn med 4-6 timer per changelog-review hver sjette uge**,
  plus genoptagelse af enkeltvideoer et par gange om året
- Support og deltagerhenvendelser
- Eventuel udvidelse af lektion 8.1 med flere roller
