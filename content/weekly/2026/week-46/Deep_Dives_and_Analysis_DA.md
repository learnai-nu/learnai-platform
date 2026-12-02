# Én model er ikke længere nok

**Underrubrik:** Ugens lanceringer fra Anthropic, Google og Meta peger samme vej: Fremtidens AI-løsning er ikke én model, men et hold af modeller, hvor en stor model planlægger og mindre modeller udfører. Det ændrer både prisen og måden, man skal vælge leverandør på.

**Periode:** 9.–15. november 2026

> **Kort fortalt**
> - Anthropic beskriver Fable 5.2 som rådgiver for eller dirigent over mindre Claude-modeller.
> - Google bygger Hydrogen til at være den hurtige udfører, mens Carbon og Argon tager de svære beslutninger.
> - Meta byggede Muse Ember specifikt til de opgaver, agenter gentager hele dagen.
> - Googles Gemini Decision 1 vælger mellem faste svar på 150–250 millisekunder og kan bruges til at sende opgaver til den rette model.
> - Prisforskellen er stor: Fable 5.2 koster 40 dollar pr. million output-tokens, Hydrogen 7,50 dollar.

## Indhold

- [Store modeller planlægger, små udfører](#store-modeller-planlaegger-sma-udforer)
- [Hvorfor det handler om pris pr. opgave](#hvorfor-det-handler-om-pris-pr-opgave)
- [Hvad det betyder for jer](#hvad-det-betyder-for-jer)

## Store modeller planlægger, små udfører

Anthropic skriver, at Fable 5.2 kan fungere som rådgiver, hvor Haiku, Sonnet eller Opus spørger den til råds ved svære problemer, eller som dirigent, der uddelegerer enklere opgaver til mindre modeller.

Google beskriver det samme mønster: Carbon og Argon står for dyb vurdering, når systemer designes eller fejl skal findes, mens Hydrogen skriver kode, kører tests og kontrollerer ændringer. Google introducerede samtidig en Orchestrator-funktion i udviklingsværktøjet Antigravity, der skal gøre samarbejdet mellem modellerne automatisk.

Meta byggede Muse Ember til værktøjskald, routing og udtræk – præcis den type arbejde, der kører tusindvis af gange i en agent. Og Googles Gemini Decision 1 kan afgøre, hvilken model en opgave skal sendes til, uden at skrive et eneste ord.

## Hvorfor det handler om pris pr. opgave

Prisforskellen mellem modellerne er stor. Fable 5.2 koster 40 dollar pr. million output-tokens, Hydrogen 7,50 dollar. Hvis den store model kun bruges til planlægning og den lille til udførelse, falder prisen pr. løst opgave – uden at kvaliteten nødvendigvis gør det.

Det betyder også, at det giver mindre mening at spørge, hvilken model der er bedst. Det bedre spørgsmål er, hvilken kombination der løser jeres opgave bedst til den laveste pris.

## Hvad det betyder for jer

**Del opgaven op.** Find de trin, der gentages mange gange, og test, om en mindre model kan klare dem.

**Mål pris pr. opgave.** Prisen pr. token siger ikke meget alene. Mål, hvad det koster at løse en hel opgave.

**Undgå at låse jer fast.** Når løsninger kombinerer modeller, bliver det vigtigere, at I kan udskifte en del uden at bygge alt om.

## Kilder

- [Introducing Claude Fable 5.2 and Claude Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2) · Primær kilde · 9. november 2026 · Rådgiver og dirigent
- [Introducing Gemini 4 Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) · Primær kilde · 12. november 2026 · Flere modeller i ét workflow
- [Muse Ember](https://research.meta.ai/blog/muse-ember) · Primær kilde · 9. november 2026
- [Introducing the Gemini Decisions API](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/) · Primær kilde · 11. november 2026

## FAQ

### Skal vi bygge vores egne løsninger med flere modeller?

Ikke nødvendigvis. Flere værktøjer gør det automatisk. Men det er værd at spørge leverandøren, hvilke modeller der bruges til hvad.

### Bliver AI billigere af det?

Pr. opgave kan det blive billigere. Men agenter kører flere trin, så det samlede forbrug kan stadig stige.

### Hvad er risikoen?

Flere modeller betyder flere steder, hvor noget kan gå galt. Test hele kæden, ikke kun den enkelte model.
