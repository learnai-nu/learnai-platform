# Modul 6 – Data, sikkerhed og ansvar

Lektionsindhold, udkast 1. Hører til `docs/claude-grundkursus.md`.
Bruger standardcasen i `docs/claude-grundkursus-case.md`.
Skrevet efter changelog-gennemgangen 21. december 2026.

**Modulets løfte:** deltageren kan selv afgøre, hvad der må deles — uden at ringe til nogen.

**Varighed:** 30 minutter. Fire lektioner. Video i 6.1 og 6.2. 6.3 og 6.4 er tekst.

---

## ⚠️ Redaktionel advarsel: skal faktatjekkes før publicering

**Dette modul indeholder juridiske udsagn, og de er skrevet som pladsholdere, ikke som
faktatjekkede påstande.**

Teksten herunder underviser i **principper og vurderingsevne**, som er stabile. Hver gang en konkret
regel, dato, frist eller myndighedsvejledning skal nævnes, står der en **faktatjek-boks**, som en
dansk fagredaktør skal udfylde og datere mod primærkilden, før kurset udgives.

Pladsholderne må **ikke** optages på video eller publiceres som de står.

Primærkilder, der skal konsulteres:

- Datatilsynets temaside om kunstig intelligens
- Datatilsynets vejledninger om behandling af personoplysninger
- EU-Kommissionens oversigt over AI-forordningen, inklusive den aktuelle status for
  anvendelsesdatoer — de har været genstand for ændringsforslag og må ikke gengives fra hukommelsen
- Anthropics egne vilkår og databehandlingsbetingelser for den relevante plan
- Organisationens egen databehandleraftale, hvis der er en

**Kurset er undervisning, ikke juridisk rådgivning.** Det skal stå i modulets indledning, i
kursusbetingelserne og på salgssiden.

---

## Lektion 6.1 – Hvad må du dele?

**Varighed:** 9 min. Video: 4 min.

### Læringsmål

Efter lektionen kan deltageren klassificere et dokument fra sin egen hverdag i tre kategorier og
handle derefter.

### Brødtekst

Du har nu vedhæftet filer, bygget videnbaser og koblet værktøjer på. Spørgsmålet, vi har udskudt i
fem moduler, er: hvad må der egentlig ligge i det?

Svaret er ikke "ingenting", og det er ikke "det hele". Det er en vurdering, og den kan læres.

**Tre kategorier. Lær dem, og du har dækket 95 procent af din hverdag.**

**Grøn: del frit**

Materiale, der allerede er offentligt eller internt uden følsomhed. Publicerede nyhedsbreve,
offentliggjorte politikker, dine egne udkast, mødereferater uden personsager, åbne data.

I casen: rejseafregningspolitikken, infobrevene, organisationsdiagrammet.

**Gul: tænk dig om, og anonymisér**

Materiale, der indeholder oplysninger om identificerbare personer eller forretningsforhold, men hvor
selve opgaven ikke kræver, at de står der.

Her er den vigtige indsigt: **du behøver sjældent de følsomme detaljer for at løse opgaven.** Skal
Claude kategorisere 40 henvendelser, har den ikke brug for afsendernes navne. Skal den opsummere et
referat, har den ikke brug for personsagen under punkt 7.

Fjern det, og materialet bliver grønt. Det tager to minutter.

**Rød: lad være**

- Personfølsomme oplysninger: helbred, fagforening, religion, etnicitet, seksuelle forhold,
  politisk overbevisning, strafbare forhold
- Personalesager, sygdom, klager, afskedigelser
- CPR-numre, kontooplysninger, adgangskoder
- Kundeoplysninger, du er betroet
- Materiale, der er omfattet af tavshedspligt eller en aftale, der forbyder videregivelse
- Alt, hvor du ville tøve, hvis en kollega spurgte "hvad har du lige lagt derind?"

> **📋 FAKTATJEK 6.1-A:** Definitionen af personoplysninger og af følsomme kategorier skal verificeres
> mod Datatilsynets aktuelle formulering og gengives korrekt. Listen ovenfor er en undervisningsmæssig
> forenkling og skal godkendes fagligt, før den publiceres.

### Den praktiske test

Tre spørgsmål, i rækkefølge:

1. **Kan en person identificeres i materialet?** Hvis nej: sandsynligvis grøn
2. **Har opgaven brug for det?** Hvis nej: fjern det. Nu er det grønt
3. **Ville du sende det til en ekstern samarbejdspartner uden at tænke over det?** Hvis nej: rød

Det tredje spørgsmål er den bedste enkeltstående tommelfingerregel i hele kurset. Den er ikke
juridisk præcis, men den rammer rigtigt næsten hver gang.

### Husk hukommelsen og videnbaserne

Fra modul 4: Claude kan gemme kontekst fra dine samtaler, og en videnbase bliver liggende.

Det betyder, at en enkelt uforsigtig besked ikke nødvendigvis forsvinder, når samtalen lukkes. Gennemgå
hukommelsen, som du lærte i 4.5, og ryd op i videnbaser, du ikke længere bruger.

### Videomanus (4 min)

1. Vis fem dokumenter fra casen på skærmen
2. Klassificér dem ét ad gangen med de tre spørgsmål
3. Tag det gule og anonymisér det live. Vis, at opgaven stadig kan løses
4. Sig pointen: de fleste gule dokumenter kan gøres grønne på to minutter

### Øvelse

Find fem dokumenter, du typisk arbejder med. Klassificér hvert som grønt, gult eller rødt.

For hvert gult: skriv, hvad der skal fjernes, for at det bliver grønt.

Har du noget rødt, som du gerne ville kunne bruge Claude til — notér det. Det er en samtale, der skal
tages med din leder, ikke et problem du løser selv.

### Refleksion

Hvilket af dine faste dokumenter har du indtil nu vedhæftet uden at tænke over det?

---

## Lektion 6.2 – Planen betyder noget

**Varighed:** 7 min. Video: 3 min.

### Læringsmål

Efter lektionen ved deltageren, hvilken plan vedkommende arbejder på, og hvad det betyder for data.

### Brødtekst

Det her overrasker de fleste: **det er ikke ligegyldigt, hvilken konto du bruger.**

Der er forskel på en privat konto og en konto, din arbejdsplads har oprettet — ikke bare i pris og
funktioner, men i hvilke aftaler der ligger bag om, hvordan data behandles.

**Planerne:**

| Plan | Typisk brugt af |
|---|---|
| Gratis | Privatpersoner, og folk der lige prøver |
| Pro, Max, Ultra | Privatpersoner og enkeltpersoner i små virksomheder |
| Team | Virksomheder og organisationer |
| Enterprise | Større organisationer med egne krav til sikkerhed og administration |

(Planen, der tidligere hed Max 20x, hedder nu Ultra.)

**Det afgørende spørgsmål er ikke, hvor mange funktioner du har. Det er, om din organisation har en
aftale med leverandøren om behandling af data.**

> **📋 FAKTATJEK 6.2-A:** Hvad der konkret adskiller planerne databeskyttelsesmæssigt — herunder
> hvorvidt indhold anvendes til træning, opbevaringsperioder, og hvilke planer der kan være omfattet af
> en databehandleraftale — skal verificeres mod Anthropics aktuelle vilkår og gengives præcist med
> dato. Det må ikke beskrives ud fra almindelig branchekendskab.

### Det, du skal gøre

Tre skridt, og de tager ti minutter:

**1. Find ud af, hvilken plan du arbejder på.** Det står i indstillingerne. Rigtig mange er i tvivl,
og en del bruger en privat konto til arbejdsopgaver uden at have tænkt over det.

**2. Find ud af, om din organisation har en politik.** Mange har. Nogle har en, ingen har læst. Nogle
har ingen.

**3. Hvis der ikke er nogen politik:** arbejd efter de tre kategorier fra 6.1, og tag fat i din leder
om de røde dokumenter, du gerne ville kunne bruge. Det er ikke din opgave at træffe beslutningen —
men det er din opgave at rejse spørgsmålet.

### Den situation, der er mest almindelig

Du har en privat Pro-konto, du selv betaler for, og du bruger den til arbejdsopgaver, fordi den er
praktisk.

Det er ikke nødvendigvis forkert. Men det er værd at vide, at **du i den situation selv har truffet en
beslutning på din arbejdsplads' vegne.** Den samtale er bedre at tage på forkant end bagkant.

### Videomanus (3 min)

1. Vis, hvor man ser sin egen plan i indstillingerne
2. Vis forskellen på en personlig konto og en organisationskonto i brugerfladen
3. Sig de tre skridt højt

### Øvelse

Find ud af, hvilken plan du arbejder på. Skriv det ned.

Find derefter ud af, om din arbejdsplads har retningslinjer for brug af AI-værktøjer. Søg i intranet,
spørg en kollega, eller konstatér at der ikke er nogen.

Notér, hvad du fandt — også hvis svaret er "ingenting".

### Refleksion

Hvis din leder spurgte i morgen, hvilken konto du bruger til arbejdet — kunne du svare præcist?

---

## Lektion 6.3 – Dansk kontekst: regler, du bør kende til

**Varighed:** 8 min. Tekst, ingen video.

### Læringsmål

Efter lektionen kan deltageren forklare, hvorfor reglerne findes, og hvor man finder svar — ikke
citere paragraffer.

### Brødtekst

Dette afsnit gør dig ikke til jurist, og det skal det ikke. Målet er, at du kan genkende, hvornår en
opgave kræver, at nogen med den rette viden bliver spurgt.

**Det grundlæggende, som ikke ændrer sig:**

Når du behandler oplysninger om mennesker, gælder der regler. Det gælder, uanset om du gør det i et
regneark, i en mail eller i et AI-værktøj. AI er ikke en undtagelse, og det er heller ikke en
skærpelse i sig selv — det er bare endnu et sted, hvor de samme regler gælder.

Tre principper er værd at kende, fordi de går igen overalt:

1. **Du skal have en grund.** Man behandler ikke personoplysninger, fordi det er praktisk
2. **Så lidt som muligt.** Kun de oplysninger, opgaven faktisk kræver. Det er præcis derfor
   anonymiseringen i 6.1 er den vigtigste vane i modulet
3. **Du skal vide, hvor de ender.** Derfor handler 6.2 om planer og aftaler

> **📋 FAKTATJEK 6.3-A:** Gengivelsen af databeskyttelsesreglernes principper skal kontrolleres mod
> Datatilsynets aktuelle vejledning. Formuleringerne ovenfor er pædagogiske forenklinger og skal
> godkendes fagligt.

> **📋 FAKTATJEK 6.3-B:** Afsnittet om AI-forordningen skal skrives af en fagredaktør mod
> EU-Kommissionens aktuelle oversigt. **Særligt vigtigt:** forordningens anvendelsesdatoer har været
> genstand for ændringsforslag, og status skal verificeres på udgivelsesdagen — ikke gengives fra
> hukommelsen eller fra ældre materiale. Nævn kun datoer, der kan dokumenteres, og datér afsnittet
> synligt i kurset.

> **📋 FAKTATJEK 6.3-C:** Hvis kurset omtaler krav om AI-kompetence hos medarbejdere, skal omfanget og
> status verificeres. Det er et punkt, hvor der cirkulerer megen upræcis information, og hvor LearnAI
> har en kommerciel interesse — netop derfor skal gengivelsen være konservativ og dokumenteret.

### Det, du kan gøre uden at kende reglerne

- Anonymisér, når du kan. Det løser de fleste problemer, før de opstår
- Brug den rigtige konto
- Spørg, når du er i tvivl, frem for at gætte
- Skriv ned, hvad du har besluttet, så du kan forklare det senere

### Hvornår du skal have fat i nogen

- Når materialet indeholder personfølsomme oplysninger, og du ikke kan undvære dem
- Når du vil sætte noget tilbagevendende op, der behandler personoplysninger automatisk
- Når en kunde eller et medlem spørger, hvordan I bruger AI på deres oplysninger
- Når du overvejer at bruge AI i en afgørelse, der har betydning for en enkelt person

Det sidste punkt er det vigtigste. Jo tættere på en afgørelse om et menneske, jo flere krav — og jo
mindre bør du selv vurdere det.

### Øvelse

Tjek, om din organisation har retningslinjer for brug af AI.

Findes de: læs dem, og notér én ting, du ikke vidste.

Findes de ikke: skriv tre linjer om, hvad du selv vil holde dig til, indtil der kommer nogen.

### Refleksion

Hvem i din organisation skal du spørge, når du er i tvivl? Kender du navnet?

---

## Lektion 6.4 – Ansvar: du underskriver, ikke modellen

**Varighed:** 6 min. Tekst, ingen video.

### Læringsmål

Efter lektionen har deltageren formuleret sin egen ansvarsregel.

### Brødtekst

Vi slutter modulet med det enkleste og vigtigste.

**Når noget går ud med dit navn på, er det dit.** Ikke Claudes. Ikke leverandørens. Ikke IT's.

Det lyder banalt, men det har to konkrete konsekvenser, der er værd at tage alvorligt.

**1. "Claude skrev det" er ikke en forklaring.** Hvis et tal er forkert i det, du sendte til
direktionen, er problemet, at du sendte et forkert tal. Hvordan det opstod, er en teknikalitet.

**2. Du kan ikke uddelegere fagligheden.** Du kan uddelegere skrivearbejdet, strukturen,
opsummeringen og researchen. Vurderingen af, om resultatet er rigtigt, bliver hos dig — og den kræver,
at du forstår området. Det var derfor, lektion 1.3 krævede, at du kunne vurdere resultatet af din
gennemgående opgave.

### Det er ikke en advarsel

Det er faktisk en god nyhed. Det betyder nemlig, at **din faglighed er blevet mere værd, ikke
mindre.** Selve skrivearbejdet er blevet billigt. Vurderingen af, om noget er rigtigt og passende, er
det, du bliver betalt for — og det er præcis det, værktøjet ikke kan.

### Din ansvarsregel

Skriv én sætning, du kan huske og faktisk holde.

Eksempler fra casen:

> Jeg sender aldrig tal videre, jeg ikke selv har set kilden til.

> Alt, hvad der går til direktionen eller til medlemmer, læser jeg i sin helhed, før det sendes.

> Jeg lægger ikke noget i Claude, jeg ikke ville sende til en ekstern samarbejdspartner.

En sætning. Ikke en politik. Den skal kunne huskes på en travl torsdag.

### Øvelse

Skriv din ansvarsregel.

Gem den sammen med din stopliste fra 7.4 — de to hører sammen. Den ene siger, hvad du står på mål for.
Den anden siger, hvornår du lader være med at bruge værktøjet overhovedet.

### Refleksion

Er din regel noget, du faktisk vil overholde om tre måneder, når du har travlt? Hvis ikke: skriv en
lettere en, du vil overholde.

---

## Quizspørgsmål fra modul 6

**1.** Du skal have Claude til at kategorisere 40 henvendelser fra fællespostkassen. Hvad gør du?
- a) Vedhæfter dem som de er — det er jo interne data
- b) Fjerner afsendernes navne og kontaktoplysninger først ✔
- c) Lader være, fordi henvendelser altid indeholder personoplysninger
- d) Spørger IT, før du gør noget

*Forklaring: opgaven kræver ikke navnene. Fjerner du det, opgaven ikke har brug for, bliver gult til
grønt. Det er modulets vigtigste vane.*

**2.** Hvilket spørgsmål er den bedste hurtige test, før du deler et dokument?
- a) Indeholder det personoplysninger?
- b) Er det markeret fortroligt?
- c) Ville du sende det til en ekstern samarbejdspartner uden at tænke over det? ✔
- d) Har din leder set det?

*Forklaring: den er ikke juridisk præcis, men den rammer rigtigt næsten hver gang — og den kan huskes.*

**3.** Du bruger din private Pro-konto til arbejdsopgaver. Hvad er rigtigt?
- a) Det er fint, så længe du ikke deler personoplysninger
- b) Du har truffet en beslutning på din arbejdsplads' vegne, som bør drøftes ✔
- c) Det er altid forkert
- d) Det er kun et problem på gratisplanen

*Forklaring: det er ikke nødvendigvis forkert, men valget af konto er et valg om, hvilke aftaler der
ligger bag — og det er ikke dit alene at træffe.*

**4.** Et tal, du fik fra Claude, viser sig at være forkert, efter du har sendt det til direktionen.
Hvem har ansvaret?
- a) Leverandøren af værktøjet
- b) Din IT-afdeling, som godkendte værktøjet
- c) Dig ✔
- d) Delt, afhængigt af om du bad om kilder

*Forklaring: det gik ud med dit navn på. Hvordan fejlen opstod, er en teknikalitet.*

**5.** Hvornår skal du have fat i nogen med juridisk indsigt?
- a) Før du overhovedet begynder at bruge Claude
- b) Når du vil anonymisere et dokument
- c) Når AI skal indgå i en afgørelse, der har betydning for en enkelt person ✔
- d) Hver gang du kobler en connector på

*Forklaring: jo tættere på en afgørelse om et menneske, jo flere krav — og jo mindre bør du vurdere
det selv.*

---

## Redaktionelle noter

- **Modulet må ikke publiceres uden fagredaktionel gennemgang.** Samtlige fire faktatjek-bokse skal
  udfyldes og dateres. De er bevidst skrevet som pladsholdere frem for som påstande, fordi forkerte
  juridiske udsagn i et betalt kursus er en reel risiko — både fagligt og for LearnAI's troværdighed.
- **Faktatjek 6.3-B er den vigtigste.** AI-forordningens anvendelsesdatoer har været genstand for
  ændringsforslag, og status skal slås op på udgivelsesdagen. Ingen datoer fra hukommelsen, intet
  genbrug fra ældre LearnAI-materiale.
- **Faktatjek 6.3-C kræver særlig disciplin.** LearnAI har en kommerciel interesse i, at der stilles
  krav om AI-kompetence. Netop derfor skal gengivelsen være konservativ og dokumenteret. Et kursus,
  der overdriver et lovkrav for at sælge sig selv, er et troværdighedsproblem, der ikke kan repareres.
- Modulet er bevidst placeret efter modul 5, så deltageren har set mekanikken, før reglerne
  gennemgås. Rækkefølgen må ikke byttes om.
- 6.1's kategorier skal gå igen visuelt gennem hele kurset — grøn, gul, rød. Overvej et lille ikon i
  margenen i de øvrige moduler, hvor der arbejdes med materiale.
- 6.4 henviser til stoplisten i 7.4 og 6.1 til hukommelsen i 4.5. Begge krydsreferencer skal
  kontrolleres, hvis lektionsnumre ændres.
- Ingen øvelse i modulet kræver, at deltageren deler noget. Det er med vilje: et modul om
  datasikkerhed, der beder om data, underminerer sig selv.
- Overvej at udbyde modulet som selvstændigt gratis indhold til markedsføring. Det er kursets mest
  efterspurgte emne blandt organisationer, og det demonstrerer, hvad der adskiller LearnAI fra
  Anthropics eget kursus. Beslutning mangler.
