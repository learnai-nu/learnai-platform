# Munin 2.0: Danmarks egen åbne sprogmodel

**Underrubrik:** Danish Foundation Models frigav Munin 2.0, som de kalder den mest kapable fuldt åbne sprogmodel lavet i Danmark. Den er trænet på dansk og engelsk, kan bruges kommercielt og kan køre på én enkelt server. Det giver danske organisationer et reelt alternativ, når data ikke må forlade huset.

**Periode:** 16.–22. november 2026

> **Kort fortalt**
> - Munin 2.0 er en model med 120 mia. parametre, hvoraf 12 mia. er aktive ad gangen, til dansk og engelsk.
> - Vægtene er gratis at bruge, også kommercielt.
> - Den er videreudviklet fra NVIDIAs Nemotron 3 Super Base på under fem dage på de europæiske og danske supercomputere LUMI og Gefion.
> - Træningen løftede resultatet på kodetesten SWE-bench Verified fra 58 % til 66 %.
> - En komprimeret version på 80 GB kan køre på ét grafikkort med 96 GB hukommelse.

## Indhold

- [Hvad Munin 2.0 er](#hvad-munin-20-er)
- [Trænet i Danmark på under fem dage](#traenet-i-danmark-pa-under-fem-dage)
- [Hvor god er den?](#hvor-god-er-den)
- [Hvad det betyder for danske organisationer](#hvad-det-betyder-for-danske-organisationer)

## Hvad Munin 2.0 er

Den 18. november frigav Danish Foundation Models Munin 2.0. Det er en sprogmodel med 120 mia. parametre, hvoraf 12 mia. er aktive for hvert ord, bygget til dansk og engelsk og især til softwareudvikling med agenter. Vægtene er frigivet under NVIDIAs åbne licens, som tillader kommerciel brug.

## Trænet i Danmark på under fem dage

Holdet tog udgangspunkt i NVIDIAs fortrænede Nemotron 3 Super Base og videretrænede den på under fem dage: 2,5 dage på 128 grafikkort på den europæiske supercomputer LUMI og 2 dage med forstærkningslæring på 128 grafikkort på den danske AI-supercomputer Gefion. Det svarer til under 0,1 % af den regnekraft, der gik til basismodellen.

Det er første gang, en Munin-model er trænet med forstærkningslæring, hvor modellen lærer ved at løse tusindvis af rigtige opgaver i isolerede computermiljøer. Holdet skriver, at de byggede infrastrukturen selv for at holde knowhow i Danmark, og at de offentliggør hele opsætningen.

## Hvor god er den?

Træningen løftede resultatet på kodetesten SWE-bench Verified fra 58 % til 66 % og på Terminal-Bench Lite fra 48 % til 64 %. Dansk, matematik og naturvidenskab blev også bedre, selvom de ikke var mål for træningen.

Uden særlig sikkerhedstræning blev Munin 2.0 nummer tre ud af 16 modeller til at undgå skadelige handlinger som agent. I en blindtest af dansk kreativ skrivning blandt 13 modeller kom den på tredjepladsen.

## Hvad det betyder for danske organisationer

**Data kan blive i huset.** En komprimeret version fylder 80 GB og kan køre på ét grafikkort med 96 GB hukommelse. Det gør det realistisk at køre modellen på egne servere.

**Test den på jeres opgaver.** Munin 2.0 er stærkest til kode. Afprøv den på jeres egne danske tekster, før den bruges i drift.

**Mere end ét valg.** En åben dansk model giver forhandlingskraft over for de store udbydere og et alternativ, hvis krav til datasikkerhed ændrer sig.

## Kilder

- [Munin 2.0 release note](https://www.foundationmodels.dk/news/2026/11/18/munin-20-release-note.html) · Primær kilde · 18. november 2026 · Træning, resultater og licens
- [AI models released in November 2026](https://www.nocode.mba/ai-release-tracker/2026/11) · Uafhængig dækning · november 2026

## FAQ

### Er Munin 2.0 lige så god som ChatGPT?

Ikke på alle opgaver. Den er på niveau med sammenlignelige åbne modeller af samme størrelse og stærkest til kode.

### Hvad koster det at køre den?

Selve modellen er gratis. Udgiften er hardware: et grafikkort med 96 GB hukommelse til den komprimerede version.

### Hvem står bag?

Danish Foundation Models, et dansk samarbejde om åbne sprogmodeller.
