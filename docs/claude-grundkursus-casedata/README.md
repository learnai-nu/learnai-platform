# Casens eksempeldata – Fællesorganisationen Nord

Øvelsesdata til `claude-grundkursus`. Alt indhold er opdigtet. Organisation, personer, sager og tal
findes ikke.

## Hvorfor de findes

To grunde:

1. **Videoerne skal vise det samme for alle.** Skærmoptagelser bruger casens data, ikke rigtige
   dokumenter.
2. **Øvelserne skal kunne gennemføres uden egne data.** En deltager, der ikke må bruge sit eget
   materiale — eller ikke har noget egnet ved hånden — skal kunne falde tilbage på disse filer.

Det andet punkt er det vigtigste. Uden disse filer kan en deltager på en arbejdsplads med stramme
regler ikke gennemføre kursets vigtigste øvelser, og det er en dårlig oplevelse i et betalt kursus.

## Filerne

| Fil | Bruges i |
|---|---|
| `mailtraad.md` | 1.2 quick win |
| `rejseafregningspolitik.md` | 2.3, 4.2, 5.1, 7.1 |
| `ledermoede-referat.md` | 3.2 uddelegering, 5.1 connectors |
| `infobrev-september.md`, `-oktober.md`, `-november.md` | 2.3 stileksempel, 4.2 videnbase |
| `henvendelser.csv` | 7.3 eval, 4.1 projekt |
| `henvendelsestal.csv` | 4.6 Claude Sheets |
| `organisationsdiagram.md` | 4.2 videnbase |

## Indbyggede fælder

Filerne er ikke rene. Flere indeholder med vilje noget, der skal opdages:

- **`mailtraad.md`** har to spor, der løber sammen, og én beslutning, der aldrig bliver bekræftet
- **`ledermoede-referat.md`** indeholder en selvmodsigelse om en dato. Den er der, for at
  uddelegeringen i 3.2 kan demonstrere linjen "spørg kun, hvis noget er direkte selvmodsigende"
- **`henvendelser.csv`** har fem henvendelser, der handler om to ting på én gang. Det er dem, der
  får en naiv kategoriseringsprompt til at fejle i 7.3
- **`rejseafregningspolitik.md`** har en uklar formulering i §4 om bilag, som kildekontrollen i 7.1
  skal fange

Fælderne er pædagogiske. De må ikke "rettes" i en senere oprydning.

## Produktion

Disse filer er kildetekst. Til udgivelse skal de konverteres til de formater, deltageren møder:

| Kilde | Udgivelsesformat |
|---|---|
| `rejseafregningspolitik.md` | PDF, så vedhæftningsøvelsen i 2.3 er realistisk |
| `infobrev-*.md` | PDF eller Word |
| `mailtraad.md` | Ren tekst til kopiering, og PDF |
| `*.csv` | Både CSV og Excel |
| `ledermoede-referat.md` | Word |
| `organisationsdiagram.md` | PDF med et rigtigt diagram, ikke en punktliste |

Alle filer skal kunne hentes samlet som ét zip-arkiv fra kursets første lektion, og enkeltvis fra de
lektioner, der bruger dem.

## Konsistenskrav

Tallene skal stemme med `docs/claude-grundkursus-case.md`: 120 ansatte, ca. 4.000 medlemmer, ca. 60
henvendelser om ugen, tre personer i direktionen, fire paragraffer i rejseafregningspolitikken hvor
§4 er dokumentationskrav.

Ændres et tal her, skal det ændres i casebeskrivelsen og i lektionsteksterne samme dag.
