# Changelog-review – 21. december 2026

Gennemgang af `claude.com/changelog` for perioden 1. september til 19. december 2026, holdt op mod
kursusudkastet til `claude-grundkursus`.

**Baggrund:** kursets dækningsliste blev bygget på en researchoversigt over Claude 101 fra 15.
september 2026. Den er nu tre måneder gammel, og flere af de begreber, kurset er bygget op om,
findes ikke længere i den form. Denne review er den nye sandhed, hvor de to er uenige.

**Forbehold:** changelog-siden er paginering i 14 sider, og alle er gennemgået. Siden dækker dog
ikke alt — Research, virksomhedssøgning og personlige præferencer har ingen poster i hele perioden.
De emner skal verificeres mod Anthropics dokumentation, ikke mod changeloggen.

---

## 1. Kritisk: begreber der ikke længere holder

### Cowork er ikke længere et selvstændigt sted

16. september: Cowork og chat blev slået sammen til ét Claude. Udrullet til Pro, Max og Ultra først,
derefter Enterprise (23. oktober), Team (12. november) og slået til som standard for Enterprise
(16. november). Dispatch i Cowork er nedlagt 11. december.

**Konsekvens:** modul 3's "tre arbejdsformer" kan ikke længere forklares som tre faner i
skrivebordsappen. Formerne findes stadig som *måder at arbejde på* — tur for tur, uddelegering,
byggeri — men uddelegering er nu en måde at bruge den samme chat på, ikke et andet produkt.

Det er faktisk en bedre historie didaktisk. Vi underviste allerede i arbejdsformer frem for faner.
Men teksten skal rettes, og alle skærmoptagelser, der viser en Cowork-fane, er forældede før de er
optaget.

### Skills- og Connectors-fanerne findes ikke længere

20. november: én samlet **Plugins**-side erstatter de tidligere separate faner for Skills,
Connectors og Plugins. Gratis, Pro, Max og Ultra først, Team 30. november, Enterprise 7. december.

**Konsekvens:** alle navigationsanvisninger i modul 4.4 og 5.1 er forkerte. "Indstillinger →
Capabilities → Skills" findes ikke mere.

### Max 20x hedder nu Ultra

30. oktober. Samme pris, automatisk flyttet. Plantabellen i kursuskontrakten mangler Ultra helt.

### Claude Design er flyttet ind i Claude

1. og 14. december. Det selvstændige `claude.ai/design` lukkede 14. december.

**Konsekvens:** modul 8.4's liste over "andre indgange" er forkert. Design er ikke længere en
selvstændig indgang.

---

## 2. Vigtigt: modul 4 skal udvides

Det her er den største indholdsændring, og den rammer kursets tungeste modul.

**8. oktober:** Docs, Slides og Design kom ud af beta og findes på **alle planer, også gratis**.
**10. november:** Claude Data (tidligere Claude Dashboards) blev GA. Claude Sheets og Claude
Whiteboards kom i beta.
**17. december:** Claude Sheets og Claude Whiteboards blev GA. Claude Motion blev GA på Team og
Enterprise.

**Konsekvens for 4.3:** vores skarpe regel — "Word, Excel, PowerPoint og PDF er ikke artifacts" — er
stadig rigtig, men den er ikke længere hele billedet. Der findes nu Claude Docs, Claude Sheets,
Claude Slides og Claude Whiteboards som selvstændige, redigerbare Claude-formater ved siden af
Office-filerne.

Lektionen skal nu skelne mellem **tre** ting, ikke to:

| Type | Hvor det bor | Eksempel |
|---|---|---|
| Claude-formater | I Claude, redigerbare, kan deles | Claude Docs, Sheets, Slides, Whiteboards |
| Klassiske artifacts | I vinduet ved siden af samtalen | Diagrammer, kode, websider, små værktøjer |
| Office-filer | Din downloadmappe | .docx, .xlsx, .pptx, .pdf |

Det er mere nuanceret end den oprindelige regel, men det er sådan produktet ser ud nu. At lade være
med at nævne Claude Docs i et begynderkursus i december 2026 ville være en mangel, ikke en
forenkling.

**Andre tilføjelser til modul 4:**

- **14. december:** "Dit bibliotek" samler chats og artifacts ét sted på alle planer inkl. gratis
- **30. november (beta):** du kan bede Claude om ændringer inde fra et artifact
- **24. november (beta):** et artifact kan installeres som skrivebordsapp på Mac og Windows
- **9. december (beta):** Explore-side med artifacts, kolleger har delt
- **18. december:** skills fra MCP-servere blev GA, slået til som standard på Pro, Max og Ultra.
  Vores sikkerhedspointe i 4.4 om kun at installere skills fra betroede kilder er blevet mere
  relevant, ikke mindre
- **14. december (beta, Pro/Max/Ultra):** flyt eksisterende chats ind i et projekt
- **13. november (beta):** del en tråd fra et personligt projekt via link
- **30. november (beta, Team/Enterprise):** parallelle tråde i projekter

---

## 3. Modelnavne og modelvalg

Aktuelle modeller pr. 19. december 2026:

| Model | Rolle ifølge changeloggen |
|---|---|
| Claude Opus 5.5 | Udgivet 22. september |
| Claude Sonnet 5.5 | Udgivet 28. september, hurtigere og billigere makker til Opus 5.5 |
| Claude Haiku 5.5 | Udgivet 7. oktober, mindste og hurtigste |
| Claude Fable 5.2 | 9. november, til det tungeste tekniske arbejde |
| Claude Mythos 5.2 | 9. november, til cyber- og life science-organisationer i verifikationsprogrammer |

Udgåede i perioden: Haiku 4.5 (29. oktober), Sonnet 4.6 (8. december), Opus 4.8 fast mode
(30. november). Opus 4.5 er deprecated med API-udløb 22. januar 2027.

**Vores beslutning om at undervise i modelroller frem for versionsnumre var rigtig.** Fem modelnavne
er skiftet på tre måneder. Havde lektionsteksten nævnt "Sonnet 4.6", var den forældet efter otte
uger.

**Nyt, der skal nævnes i 3.3:** 14. december kom en **model router ("Auto")** i beta, som Enterprise-
administratorer kan slå til. Den vælger selv model og effort-niveau for hver ny chat. For deltagere
i en Enterprise-organisation kan modelvælgeren altså være væk — og det er ikke en fejl.

---

## 4. Plantabellen skal skrives om

Ændringer, der rammer tabellen over planafhængige funktioner direkte:

| Funktion | Var i udkastet | Er nu |
|---|---|---|
| Max 20x | Nævnt som Max | Hedder Ultra |
| Cowork | Pro/Max/Team/Enterprise som eget produkt | Del af samlet Claude, udrullet på alle betalte planer |
| Claude i Chrome | "Ikke på gratisplan, Enterprise som udgangspunkt slået fra" | Generelt tilgængelig på **alle betalte planer** (26. august) |
| Docs, Slides, Design | Ikke nævnt | Alle planer, også gratis (8. oktober) |
| Microsoft 365 (privat konto) | Ikke nævnt | Outlook og OneDrive kan kobles på gratisplanen (2. november) |
| Claude for Outlook | Ikke nævnt | GA på alle betalte planer (17. november) |
| Claude Tag i Slack | Nævnt som indgang | GA på Team og Enterprise (8. december) |
| Skills fra MCP-servere | Ikke nævnt | GA, standard til på Pro, Max og Ultra (18. december) |

**Vigtig datoadvarsel:** 15. januar 2027 slås websøgning til som standard for de Enterprise-
organisationer, der ikke har gemt en indstilling. Det kan ændre, hvad deltagere fra Enterprise-
organisationer oplever, midt i kursets levetid. Modul 5 skal ikke antage, at websøgning er slået fra.

**Microsoft 365-connectorens skrivefunktioner** er gradvist slået til som standard fra 9. december.
Hvor connectoren blev tilføjet før 9. november, står den på "spørg altid". Det er værd at nævne i
modul 6, fordi det er forskellen på, om Claude kan ændre i jeres dokumenter eller kun læse dem.

---

## 5. Nyt, der bør overvejes til kurset

Ikke alt skal med. Vurderingen her er, hvad en administrativ medarbejder realistisk får gavn af.

**Bør med:**

- **Stemme og diktering.** 11. december: stemmetilstand kan oprette og opdatere dokumenter, slides og
  regneark. 17. december: diktering i andre programmer på Mac, Windows og Linux, samt flere sprog på
  alle planer. For administrativt arbejde er diktering en af de største tidsbesparelser overhovedet,
  og det er noget, målgruppen reelt vil bruge. Overvej en lektion i modul 8.
- **Flere konti i samme chat.** 16. december, beta: flere Gmail-, Kalender- eller Drive-konti i én
  samtale. Relevant for alle, der har både en privat og en arbejdskonto.
- **Filoverførsel med connectors.** 18. december, GA: send og gem filer i tilkoblede apps.

**Kun som omtale i 8.4:**

- **Claude Duet** (10. december, ude af preview, Pro/Max/Ultra/Team): en proaktiv agent, der selv
  holder øje med tilkoblede værktøjer som mail og kalender. Spændende, men for nyt til et
  begynderkursus.
- **Claude for Apple Watch** (1. december, alle planer)
- **Hjemmeskærmswidgets** (14. december, beta, betalte individuelle planer)

**Hører ikke til i dette kursus:**

Security Center, Compliance API, Managed Agents, Terraform-provider, Claude Code-mods, SSH-sessioner
og hele administrator- og udviklerdelen. Det fylder størstedelen af changeloggen, men intet af det
vedrører målgruppen.

---

## 6. Handlingsliste

Rettes nu:

- [x] Plantabellen i `claude-grundkursus.md`: Ultra, Chrome, Docs/Slides/Design, Microsoft 365
- [x] Modul 3 omformuleres, så arbejdsformerne ikke bindes til faner i skrivebordsappen
- [x] Modul 4.3 udvides til tre kategorier: Claude-formater, artifacts, Office-filer
- [x] Modul 4.4 og 5.1: navigationsanvisninger peger på den samlede Plugins-side
- [x] Modul 3.3: model router nævnes
- [x] Modul 8.4: Design fjernes som selvstændig indgang
- [x] Dækningstabellen mod Claude 101 markeres som bygget på et tre måneder gammelt grundlag

Besluttet 21. december 2026:

- [x] Diktering og stemme får en egen lektion. Tilføjet som **8.2**, og modul 8's øvrige lektioner
      er rykket et nummer ned
- [x] Claude Sheets får en kort lektion. Tilføjet som **4.6** med fuldt lektionsindhold
- [ ] Skal kurset nævne Claude Duet? Anbefaling: kun som én linje i 8.5

Kurset er dermed 24 lektioner og ca. 222 minutter.

Processændring:

- [ ] **Changelog-review skal være fast.** Anbefaling: hver sjette uge, ikke kvartalsvist. Tre
      måneder gav fire ødelagte kernebegreber i et kursus, der ikke engang er udgivet endnu
- [ ] Alle skærmoptagelser skal dateres i billedet, ikke kun i metadata
- [ ] Før hver optagedag: tjek changeloggen for den uge

---

## 7. Konklusion

Kursets **struktur** holder. Rækkefølgen, de didaktiske valg, casen, evals-lektionen og
kontrolvanerne er uberørte af alle tre måneders ændringer, fordi de handler om metode frem for
knapper.

Kursets **produktspecifikke lag** var forældet fire steder på tolv uger. Det bekræfter to tidligere
beslutninger: modelroller frem for versionsnumre, og én opgave per video, så en enkelt lektion kan
genoptages.

Den væsentligste lære er, at produktnavne og navigationsveje skal holdes i så få afsnit som muligt.
Hvert sted, et produktnavn står i brødteksten, er et sted, der skal rettes hver sjette uge.
