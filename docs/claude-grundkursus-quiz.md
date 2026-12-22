# Kursusquiz – Claude grundkursus

Den afsluttende quiz. Hører til `docs/claude-grundkursus.md`.

**Omfang:** 12 spørgsmål trukket fra en bank på 24. Ubegrænsede forsøg.
**Bestågrænse:** 9 rigtige ud af 12.
**Forventet tid:** 8-10 minutter.
**Konsekvens:** bestået quiz plus gennemførte lektioner udløser LearnAI.nu-certifikatet.

---

## To ting, der skal besluttes rigtigt fra start

**1. Bestågrænsen er 9 af 12, ikke "70 procent".**

Kontrakten sagde 70 procent. 70 procent af 12 er 8,4, og det findes ikke. Afrundet opad bliver det 9,
altså reelt 75 procent. Det skal stå som **9 af 12** i brugerfladen, ikke som en procentsats
deltageren selv skal regne på.

**2. Ubegrænsede forsøg kræver en bank, ikke en fast quiz.**

Med 12 faste spørgsmål og ubegrænsede forsøg kan en deltager klikke sig igennem indtil det lykkes,
uden at lære noget. Det underminerer certifikatet.

Derfor: **24 spørgsmål i banken, 12 trukket per forsøg, svarmulighederne i tilfældig rækkefølge.** Så
er et nyt forsøg en ny prøve, ikke en gentagelse. Det er stadig venligt — man kan prøve igen — men
man kan ikke huske sig til det.

---

## Udvælgelseskriterier

De 40 spørgsmål i modulerne er skrevet som selvtest undervejs. De 24 i banken er valgt efter fire
krav:

1. **Scenariebaseret.** Spørgsmålet beskriver en situation, ikke en definition. Vi tester handling,
   ikke hukommelse
2. **Selvstændigt.** Det kan besvares uden at have modulets tekst foran sig
3. **Kobler til et læringsmål.** Hvert af kursets ni læringsmål er dækket af mindst to spørgsmål
4. **Ingen fælder.** Det forkerte svar skal være forkert af en grund, deltageren kan lære af — ikke
   på grund af en formulering

Spørgsmål, der ikke kom med, bliver stående i modulerne som selvtest. De er ikke spildt.

---

## Dækningsmatrix

| # | Læringsmål | Spørgsmål i banken |
|---|---|---|
| 1 | Forklare hvad Claude er, og forskellen fra chatbot og søgemaskine | 1, 2, 13 |
| 2 | Skrive en prompt i tre trin og rette den, når svaret rammer skævt | 3, 4, 14, 15 |
| 3 | Vælge arbejdsform: tur for tur, uddelegering, byggeri | 5, 16, 17 |
| 4 | Bruge projekter til viden og skills til proces | 6, 18 |
| 5 | Lave, redigere og dele et artifact eller Claude-format | 7, 19 |
| 6 | Koble værktøjer på og vælge rigtigt mellem informationsveje | 8, 9, 20, 21 |
| 7 | Vurdere hvilke data der må deles, med hvem og på hvilken plan | 10, 11, 22 |
| 8 | Teste pålidelighed med en eval på kendt data | 12, 23 |
| 9 | Lægge en plan for de opgaver, der fremover løses med Claude | 24 |

Læringsmål 8 og 9 er med vilje tungt vægtet i forhold til deres plads i kurset. De er LearnAI's
differentiering, og de er det, certifikatet skal stå inde for.

---

## Spørgsmål 1-12 (kernesættet)

**1.** Hvilken af disse opgaver egner sig bedst til Claude?
- a) Finde dagens valutakurs
- b) Finde ud af, hvornår jeres interne proces sidst blev ændret
- c) Gennemgå 40 henvendelser og finde mønstre ✔
- d) Slå en paragraf op i en lov, du ved hvor ligger

*Claude er stærkest, hvor der er meget materiale eller intet facit. De tre andre har enten ét kendt
svar eller findes kun i jeres egne systemer.*

---

**2.** Hvorfor producerer Claude nogle gange noget forkert i en meget selvsikker tone?
- a) Den er trænet til at virke overbevisende
- b) Den forudsiger det mest sandsynlige næste ord frem for at slå op ✔
- c) Den har en forældet database
- d) Det sker kun, når websøgning er slået fra

*Mekanismen er forudsigelse, ikke opslag. Websøgning reducerer problemet, men fjerner det ikke.*

---

**3.** Du får et svar, der er velskrevet, men som kunne være sendt til hvem som helst. Hvad mangler i
din prompt?
- a) En længdeangivelse
- b) Målgruppe og kontekst ✔
- c) En kraftigere model
- d) Et tydeligere udsagnsord

*Generiske svar er næsten altid et kontekstproblem. Claude gætter på en bred læser, når du ikke
fortæller, hvem der skal læse det.*

---

**4.** Hvad er den mest effektive måde at få Claude til at ramme jeres skrivestil?
- a) Beskrive tonen grundigt i prompten
- b) Bede om "professionel tone"
- c) Vedhæfte et eksempel på noget, I selv har skrevet, og bede om samme stil ✔
- d) Rette til bagefter

*Ét godt eksempel slår tre afsnit om tone.*

---

**5.** Hvad er det afgørende spørgsmål, når du vælger mellem at arbejde tur for tur og at uddelegere?
- a) Hvor lang tid opgaven tager
- b) Om du vil se det blive til undervejs, eller vil have det færdigt ✔
- c) Hvilken plan du er på
- d) Hvor meget materiale der er

*Formerne adskiller sig ved, hvor meget styring du vil have undervejs.*

---

**6.** Hvad er forskellen på et projekt og en skill?
- a) Projekter er til organisationer, skills er til enkeltpersoner
- b) Projekter indeholder viden, skills indeholder fremgangsmåde ✔
- c) Skills er projekter, man har delt med andre
- d) Projekter er til tekst, skills er til filer

*Ringbindet mod opskriften. Viden mod metode.*

---

**7.** Du skal lave en oversigt, som du og en kollega skal rette i hen over ugen. Hvad beder du om?
- a) Et Claude-format, I begge kan arbejde videre i ✔
- b) En Excel-fil
- c) En PDF
- d) En tabel i svaret

*Skal der arbejdes videre i det, bliver det i Claude. Filer er til det, der skal ud af huset.*

---

**8.** Hvad får en connector adgang til?
- a) Alt i det tilkoblede værktøj
- b) Det, du selv har adgang til ✔
- c) Kun det, du vedhæfter manuelt
- d) Det, administratoren har udpeget

*Connectoren handler på dine vegne med dine rettigheder. Det gælder også omvendt.*

---

**9.** Du skal bruge den aktuelle sats for skattefri kørselsgodtgørelse. Hvad vælger du?
- a) En grundig research-undersøgelse
- b) En websøgning ✔
- c) Udvidet tænkning
- d) Du spørger uden at slå noget til

*Ét aktuelt faktum er en websøgning. Svar fra hukommelsen er risikabelt på satser, der ændrer sig
årligt.*

---

**10.** Du skal have Claude til at kategorisere 40 henvendelser fra fællespostkassen. Hvad gør du?
- a) Vedhæfter dem som de er — det er jo interne data
- b) Fjerner afsendernes navne og kontaktoplysninger først ✔
- c) Lader være, fordi henvendelser altid indeholder personoplysninger
- d) Spørger IT, før du gør noget

*Opgaven kræver ikke navnene. Fjerner du det, opgaven ikke bruger, bliver gult til grønt.*

---

**11.** Et tal, du fik fra Claude, viser sig at være forkert, efter du har sendt det til direktionen.
Hvem har ansvaret?
- a) Leverandøren af værktøjet
- b) Den IT-afdeling, der godkendte værktøjet
- c) Dig ✔
- d) Delt, afhængigt af om du bad om kilder

*Det gik ud med dit navn på. Hvordan fejlen opstod, er en teknikalitet.*

---

**12.** Du vil bruge en prompt til at kategorisere henvendelser fremover. Hvad gør du, før du sætter
den i drift?
- a) Kører den på ti gamle henvendelser, du selv har kategoriseret ✔
- b) Beder Claude vurdere, hvor pålidelig prompten er
- c) Kører den på ti nye henvendelser og læser svarene igennem
- d) Beder en kollega læse prompten

*En eval kræver kendt facit. Nye henvendelser har ikke et facit at måle mod.*

---

## Spørgsmål 13-24 (resten af banken)

Formuleret færdigt i modulernes egne quizafsnit. Henvisningerne her er til kilden, så de to steder
ikke kommer til at sige forskellige ting.

| # | Spørgsmål | Kilde |
|---|---|---|
| 13 | Det vigtigste krav til din gennemgående opgave | Modul 1, spm. 3 |
| 14 | Du glemte målgruppen — ny besked eller redigér den gamle? | Modul 2, spm. 3 |
| 15 | Hvilken formulering hjælper mest ved forkert tone | Modul 2, spm. 4 |
| 16 | Hvilken del glemmer folk oftest i en uddelegering | Modul 3, spm. 2 |
| 17 | Hvad gør du først med en opgave, der skal køre hver uge | Modul 3, spm. 3 |
| 18 | 40 dokumenter i videnbasen, og Claude henter det forkerte | Modul 4, spm. 4 |
| 19 | En kollega sender dig en skill, de har hentet et sted fra | Modul 4, spm. 5 |
| 20 | Du har lige koblet et nyt værktøj til — hvad gør du først | Modul 5, spm. 2 |
| 21 | Hvad er det vigtigste, du gør med et researchsvar | Modul 5, spm. 4 |
| 22 | Du bruger din private konto til arbejdsopgaver | Modul 6, spm. 3 |
| 23 | Din eval viser 6 af 8, og fejlene har et mønster | Modul 7, spm. 4 |
| 24 | Du skal vælge din første opgave efter kurset | Modul 8, spm. 2 |

---

## Spørgsmål, der bevidst ikke kom i banken

Værd at kende begrundelserne, så de ikke bliver tilføjet igen ved en senere revision.

**Alt om planer og funktionsnavne.** Et spørgsmål om, hvad der kræver Team frem for Pro, er forældet
ved næste produktopdatering. Planforhold undervises, men testes ikke.

**Modul 3's spørgsmål om den manglende modelvælger.** Godt spørgsmål, dårligt quizspørgsmål: svaret
afhænger af, hvilken organisation deltageren sidder i, og et forkert svar lærer dem ikke noget
brugbart.

**Modul 6's spørgsmål om, hvornår man skal have fat i en jurist.** Udeladt indtil faktatjekket af
modul 6 er gennemført. Et quizspørgsmål med et juridisk facit kræver, at facit er verificeret.

**Modul 8's spørgsmål om de fire opgavetyper.** For tæt på ren udenadslære.

---

## Redaktionelle noter

- **Bestågrænsen skal vises som "9 af 12"** i brugerfladen. Ikke som procent.
- **Banken skal være på plads, før quizzen går i luften.** En fast quiz med ubegrænsede forsøg er
  ikke en prøve. Kan platformen ikke trække tilfældigt fra en bank, skal forsøgene i stedet
  begrænses — for eksempel tre forsøg og derefter 24 timers karantæne.
- Svarmulighedernes rækkefølge skal randomiseres per forsøg. Det er billigere at implementere end
  bank-trækning og giver en del af effekten.
- Forklaringerne vises **efter** besvarelsen, ikke før, og vises for både rigtige og forkerte svar.
  Forklaringen er en del af undervisningen, ikke en dom.
- Ved dumpet quiz skal deltageren se, hvilke læringsmål de manglede — ikke hvilke spørgsmål de tog
  fejl af. Det peger tilbage på et modul frem for på et svar.
- Spørgsmål 12 og 23 handler begge om evals, og mindst ét af dem skal altid være med i et træk. Det
  er kursets vigtigste tekniske kompetence, og certifikatet skal kunne stå inde for den.
- **Spørgsmål 10, 11 og 22 må ikke ændres uden fagredaktionel gennemgang.** De rører
  databeskyttelse og ansvar.
- Når modul 6's faktatjek er gennemført, skal det vurderes, om banken skal udvides med et verificeret
  spørgsmål om, hvornår juridisk vurdering er nødvendig. Det er et reelt hul i dækningen af
  læringsmål 7.
