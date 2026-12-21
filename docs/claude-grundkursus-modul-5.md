# Modul 5 – Træk viden ind udefra

Lektionsindhold, udkast 1. Hører til `docs/claude-grundkursus.md`.
Bruger standardcasen i `docs/claude-grundkursus-case.md`.
Skrevet efter changelog-gennemgangen 21. december 2026.

**Modulets løfte:** deltageren holder op med at kopiere materiale ind i hånden.

**Varighed:** 30 minutter. Fire lektioner. Video i alle fire.

**Forudsætning:** deltageren har et projekt med en videnbase fra modul 4.

**Bemærk:** dette modul rører ved adgang til rigtige data. Det er bevidst placeret **lige før** modul
6 om datasikkerhed, så deltageren har set mekanikken, inden reglerne gennemgås. Rækkefølgen må ikke
byttes om — men hver lektion her skal pege frem mod modul 6.

---

## Lektion 5.1 – Connectors: kobl Claude til dine egne værktøjer

**Varighed:** 8 min. Video: 4 min.

### Læringsmål

Efter lektionen kan deltageren koble ét værktøj til Claude og bruge det i en samtale.

### Brødtekst

Indtil nu har du givet Claude materiale ved at vedhæfte det eller lægge det i en videnbase. Det
virker — men det betyder, at du selv skal finde filen hver gang.

En **connector** kobler Claude direkte til et af dine værktøjer: din mail, din kalender, dine filer,
jeres projektsystem. Så kan Claude selv finde materialet, når det er relevant.

I casen betyder det, at i stedet for at lede efter referatet fra sidste ledermøde og vedhæfte det, kan
du skrive:

> Find referatet fra det seneste ledermøde og træk de punkter ud, der vedrører alle medarbejdere.

**To slags connectors:**

- **Dem, der kører i skyen.** Mail, kalender, fillagring, projektsystemer. Du godkender adgangen én
  gang
- **Dem, der kører lokalt på din computer.** Via skrivebordsappen, til ting der ligger på maskinen

Du finder og tilføjer dem på **Plugins-siden** i indstillingerne. Siden samler skills, connectors og
plugins ét sted.

### Sådan kobler du det til

1. Åbn Plugins-siden
2. Find det værktøj, du vil koble på
3. Log ind og godkend adgangen
4. **Test det med et spørgsmål, du kender svaret på**

Det fjerde trin er ikke pynt. Det er kontrolvane nummer ét fra modul 7, anvendt her: spørg om noget,
du selv kan tjekke, før du stoler på resten.

### Hvad det er værd

Den reelle gevinst er ikke, at du slipper for at vedhæfte. Det er, at **uddelegeringer fra modul 3
pludselig kan række ud i dine værktøjer**. En uddelegering, der selv kan finde materialet, er noget
helt andet end en, hvor du skal levere alt på forhånd.

### To ting, der er nye

Hvis du har både en privat og en arbejdskonto — hvilket mange har — kan du på nogle planer koble
**flere konti af samme type** til den samme samtale. Det løser et irriterende problem, hvor man hele
tiden sad med den forkerte kalender.

Og Claude kan nu ikke bare læse filer fra dine værktøjer, men også **gemme filer tilbage** i dem.

Begge dele er nye. Tjek, at de virker på din plan, før du bygger en arbejdsgang på dem.

### Videomanus (4 min)

1. Vis Plugins-siden. Sig, at skills, connectors og plugins bor samme sted
2. Kobl ét værktøj på fra casen — filarkivet
3. Stil et kontrolspørgsmål, hvor svaret er kendt
4. Stil derefter den rigtige opgave: find referatet, træk punkterne ud

### Øvelse

Kobl ét værktøj til Claude. Vælg det, du bruger mest — typisk mail eller fillager.

Stil først et kontrolspørgsmål, du kender svaret på. Stil derefter et rigtigt spørgsmål.

Notér: fandt den det rigtige, og hvor meget tid sparede du i forhold til selv at lede?

### Refleksion

Hvor meget af din dag går med at finde det dokument, du ved findes?

---

## Lektion 5.2 – Adgang, samtykke og hvordan du kobler fra igen

**Varighed:** 7 min. Video: 3 min.

### Læringsmål

Efter lektionen kan deltageren gennemskue, hvad en connector faktisk fik adgang til, og fjerne den
igen.

### Brødtekst

Da du koblede værktøjet på, klikkede du på en knap, der sagde "godkend". Her er, hvad du godkendte.

**Grundprincippet er vigtigt og beroligende:** Claude får adgang til det, **du** har adgang til. Ikke
mere. Den kan ikke se kollegernes mapper, du ikke selv kan se, og den får ikke flere rettigheder, end
din egen konto har.

Det er den rigtige mentale model: connectoren handler **på dine vegne**, med dine rettigheder.

**Men to ting følger af det:**

1. Har du selv adgang til noget, du egentlig ikke burde have, har Claude det nu også
2. Alt, hvad Claude henter, bliver en del af samtalen. Derfor hører modul 6 til lige efter

### Læs, hvad der står

Når du godkender en connector, står der, hvad den må. Det er værd at læse langsomt én gang. Vær særligt
opmærksom på forskellen på:

- **Læse** — Claude kan se og bruge indholdet
- **Skrive** — Claude kan oprette, ændre eller sende noget

Forskellen er stor. En connector med skriveadgang til din mail kan sende mails.

**Aktuelt og vigtigt:** for Microsoft 365 er skrivefunktionerne gradvist blevet slået til som
standard fra december 2026. Er din connector tilføjet før november 2026, står den formentlig stadig
på "spørg altid". Det er værd at tjekke, hvilken af de to du sidder med — for det afgør, om Claude kan
ændre i jeres dokumenter eller kun læse dem.

### Sådan kobler du fra

Du kan altid fjerne en connector igen. Adgangen ophører, og du kan koble på igen senere.

**Gør det til en vane at rydde op**: en connector, du prøvede af for tre måneder siden og ikke har
brugt siden, er adgang uden formål.

### Hvis du ikke bestemmer selv

I en Team- eller Enterprise-organisation er det ofte en administrator, der afgør, hvilke connectors
der må bruges. Kan du ikke tilføje den, du vil have, er det typisk derfor — og så er det en samtale
med IT, ikke en fejl, du skal fejlsøge.

### Videomanus (3 min)

1. Gennemgå godkendelsesskærmen linje for linje
2. Peg på forskellen mellem læse- og skriveadgang
3. Vis, hvor man ser sine aktive connectors, og hvordan man fjerner en

### Øvelse

Gennemgå de connectors, du har koblet på — også dem fra tidligere.

For hver: hvad må den, læse eller skrive? Bruger du den stadig?

Fjern mindst én, du ikke bruger.

### Refleksion

Hvis en kollega kunne se listen over, hvad du har givet adgang til — ville du kunne forklare hvert
punkt?

---

## Lektion 5.3 – Research: systematisk undersøgelse med kilder

**Varighed:** 8 min. Video: 4 min.

### Læringsmål

Efter lektionen kan deltageren køre en grundig undersøgelse med kildehenvisninger og kontrollere
resultatet.

### Brødtekst

Nogle gange skal du ikke have et svar. Du skal have et **overblik** — over et område, du ikke kender,
med kilder du kan gå videre med.

Research er Claudes grundige tilstand. I stedet for at svare med det samme lægger den en plan, søger
mange gange, bygger videre på det, den finder, og samler til sidst et svar med henvisninger.

Det tager minutter, ikke sekunder. Til gengæld får du noget, der ligner en researchrapport frem for
et chatsvar.

**Det kræver, at websøgning er slået til.**

### Hvornår det er det rigtige valg

Fra casen: du skal forberede et oplæg til direktionen om, hvad andre organisationer gør på et område,
I overvejer. Du ved ikke, hvor du skal starte, og du skal kunne henvise til noget.

Det er en researchopgave. "Hvad er momssatsen" er det ikke.

### Sådan skriver du en god researchopgave

Det er den samme disciplin som en uddelegering i 3.2 — og af samme grund: den arbejder længe uden at
spørge dig.

- **Sig hvad målet er**, ikke bare emnet. "Jeg skal kunne svare direktionen på, om vi bør …"
- **Bed om en bestemt struktur.** Hvilke afsnit vil du have?
- **Sæt rammer.** Hvilke lande, hvilken periode, hvilken type kilder
- **Sig, hvad du allerede ved**, så du ikke får en halv side om noget, du kender

Et godt trick: bed Claude om at hjælpe dig med at formulere researchopgaven først. Det tager et minut
og giver en markant bedre undersøgelse.

### Kildekontrollen er ikke valgfri

Et researchsvar ser autoritativt ud. Det har en struktur, afsnit og henvisninger — og det er præcis
derfor, det er farligere end et almindeligt svar.

**Åbn mindst to kilder.** Hver gang. Og tjek to ting:

1. Findes kilden, og siger den det, der står i svaret?
2. Er kilden god nok til dit formål? En blogpost og en brancheanalyse er ikke det samme

Det er her, kurset adskiller sig fra en funktionsgennemgang. Enhver kan trykke på knappen. At kunne
vurdere resultatet er kompetencen.

### Videomanus (4 min)

1. Skriv en vag researchopgave. Vis det brede, lidt intetsigende resultat
2. Skriv den om med mål, struktur og rammer. Kør igen
3. Vis henvisningerne, og **åbn to af dem på skærmen**
4. Find et sted, hvor kilden kun delvist understøtter påstanden. Det er lektionens vigtigste øjeblik

### Øvelse

Kør en researchopgave på noget, du reelt skal vide noget om.

Skriv opgaven med mål, struktur og rammer.

Åbn derefter mindst to kilder, og notér for hver: findes den, siger den det samme, og er den god nok?

### Refleksion

Hvornår har du sidst videregivet et tal, du ikke selv havde set kilden til?

---

## Lektion 5.4 – Vælg rigtigt: fire måder at få information på

**Varighed:** 7 min. Video: 3 min.

### Læringsmål

Efter lektionen kan deltageren vælge det rigtige værktøj til en informationsopgave.

### Brødtekst

Du har nu fire måder at skaffe information på, og de ligner hinanden udefra. Her er, hvornår du
bruger hvad.

| Du skal … | Brug | Tager |
|---|---|---|
| grave dybt i mange kilder og have noget med henvisninger | Research | Minutter |
| tjekke ét aktuelt faktum | Websøgning | Sekunder |
| tænke en svær beslutning igennem uden ny information | Udvidet tænkning | Sekunder til minutter |
| finde noget, din egen organisation ved | Intern søgning | Sekunder |

**Den mest almindelige fejl** er at bruge Research på noget, en websøgning klarer. Du venter fem
minutter på et svar, du kunne have fået med det samme — og får en rapport, hvor du havde brug for et
tal.

**Den næstmest almindelige** er at bede om et faktum uden at slå noget til overhovedet. Så svarer
Claude fra hukommelsen, og vi er tilbage i 1.4: den forudsiger. Se modul 7.

### Om intern søgning

Nogle organisationer har en funktion, hvor Claude kan søge i organisationens egen viden — mails,
dokumenter, kanaler — og svare med henvisninger til, hvor noget står.

Det kræver Team eller Enterprise, og at en administrator har sat det op. Har du det, er det ofte det
hurtigste svar på "hvad blev der egentlig besluttet dengang".

Har du det ikke, er alternativet en connector til der, hvor materialet ligger. Det dækker det meste.

### En vigtig ændring at kende

Fra midten af januar 2027 bliver websøgning slået til som standard for de Enterprise-organisationer,
der ikke selv har taget stilling.

Det betyder i praksis, at deltagere fra store organisationer kan opleve, at Claude pludselig begynder
at søge på nettet, hvor den før svarede fra hukommelsen. Det er en forbedring — men det er også værd
at vide, at adfærden kan ændre sig uden at nogen har rørt noget.

### Videomanus (3 min)

1. Samme spørgsmål kørt tre måder: websøgning, Research, udvidet tænkning
2. Vis tidsforbrug og resultat side om side
3. Sig reglen: fakta hurtigt, overblik grundigt, beslutninger gennemtænkt

### Øvelse

Tag fire informationsopgaver fra din egen hverdag og placér dem i tabellen.

Kør mindst to af dem med det værktøj, du valgte. Ramte du rigtigt?

### Refleksion

Hvilket af de fire bruger du i dag til alt?

---

## Quizspørgsmål fra modul 5

**1.** Hvad får en connector adgang til?
- a) Alt i det tilkoblede værktøj
- b) Det, du selv har adgang til ✔
- c) Kun det, du vedhæfter manuelt
- d) Det, administratoren har udpeget

*Forklaring: connectoren handler på dine vegne med dine rettigheder. Derfor gælder det også omvendt:
har du adgang til noget, du ikke burde, har Claude det nu også.*

**2.** Du har lige koblet et nyt værktøj til. Hvad gør du først?
- a) Stiller den opgave, du koblede det på for
- b) Stiller et kontrolspørgsmål, du selv kender svaret på ✔
- c) Tjekker, om der findes en skill til det
- d) Kobler flere værktøjer på, så du kan sammenligne

*Forklaring: kontrolvane nummer ét fra modul 7 anvendt på en ny forbindelse. Du skal vide, at den
henter det rigtige, før du bygger videre.*

**3.** Du skal bruge den aktuelle sats for skattefri kørselsgodtgørelse. Hvad vælger du?
- a) Research
- b) Websøgning ✔
- c) Udvidet tænkning
- d) Spørger uden at slå noget til

*Forklaring: ét aktuelt faktum er en websøgning. Research er overkill, og svar fra hukommelsen er
risikabelt på netop satser, der ændrer sig årligt.*

**4.** Hvad er det vigtigste, du gør med et researchsvar?
- a) Læser konklusionen
- b) Beder om en kortere version
- c) Åbner mindst to af kilderne og tjekker dem ✔
- d) Kører det igen med en anden model

*Forklaring: et researchsvar ser autoritativt ud. Strukturen og henvisningerne er netop grunden til,
at det skal kontrolleres grundigere end et almindeligt svar.*

**5.** En connector har skriveadgang til din mail. Hvad betyder det?
- a) Den kan læse dine mails
- b) Den kan oprette, ændre eller sende noget ✔
- c) Den gemmer en kopi af dine mails
- d) Den kan dele dine mails med kolleger

*Forklaring: forskellen på læse- og skriveadgang er den vigtigste linje på godkendelsesskærmen.*

---

## Redaktionelle noter

- **Changelog-kritisk modul.** Navigationen peger på Plugins-siden, som samlede de tidligere faner i
  november 2026. Flere connectors, filoverførsel og standard-websøgning for Enterprise er alle fra
  december 2026. Tjek hele modulet ved hvert review. Se
  `docs/claude-grundkursus-changelog-review.md`.
- **Research, intern søgning og personlige præferencer har ingen poster i changeloggen.** De kan
  altså ikke verificeres der. Modulet skal faktatjekkes mod Anthropics dokumentation, med dato.
- 5.2 og 5.4 indeholder begge tidsfølsomme udsagn (Microsoft 365-skriveadgang, websøgning som
  standard fra januar 2027). Begge skal dateres i teksten eller fjernes, hvis de er overhalet.
- Lektion 5.2 er reelt en forberedelse til modul 6. Den må ikke udvides til at forklare GDPR — det
  ødelægger begge moduler. Hold den på mekanik og adgang.
- 5.3's video kræver en researchopgave, hvor mindst én kilde kun delvist understøtter påstanden. Det
  skal findes på forhånd, ikke improviseres. Det er modulets vigtigste øjeblik.
- Øvelsen i 5.1 beder deltageren koble et rigtigt værktøj på. Der skal stå tydeligt, at man starter
  med det værktøj, der indeholder mindst følsomme data — ikke mailen, hvis man er i tvivl.
