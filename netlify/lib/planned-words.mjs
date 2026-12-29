// De næste dages ord. Serveren lægger dem selv på den danske liste kl. 4 dansk tid på deres dag.
// Casandra har den 28. december 2026 sagt ja til, at det sker automatisk, uden at blive spurgt om hvert ord.
// Hvert ord lægges ind én gang. Retter eller sletter Casandra det i appen, kommer det ikke igen.
// pos er sub, verb, adj eller adv. by er fornavnet på den, der foreslog ordet på LinkedIn.
export const PLANNED = [
  {
    day: '2026-12-30', word: 'Eklektisk', pos: 'adj', by: 'Semir',
    def: 'Som blander elementer fra forskellige stilarter eller retninger til en ny helhed.',
    quote: 'Lejligheden var indrettet eklektisk med både arvestykker og fund fra genbrug.',
  },
  {
    day: '2026-12-31', word: 'Fyndig', pos: 'adj', by: 'Louise',
    def: 'Kort og rammende udtrykt.',
    quote: 'Talen var kort og fyndig, så maden nåede ikke at blive kold.',
  },
  {
    day: '2027-01-01', word: 'Interimistisk', pos: 'adj', by: 'Sara',
    def: 'Midlertidig; som bruges, indtil der findes noget bedre.',
    quote: 'Vi lavede et interimistisk bord af to kasser og en dør.',
  },
  {
    day: '2027-01-02', word: 'Balstyrig', pos: 'adj', by: 'Mads',
    def: 'Vild og svær at styre.',
    quote: 'Børnene blev helt balstyrige af al den sukker.',
  },
  {
    day: '2027-01-03', word: 'Klenodie', pos: 'sub', by: 'Vickie',
    def: 'En sjælden eller værdifuld genstand, som er højt værdsat.',
    quote: 'Farmors gamle opskriftsbog er et klenodie i familien.',
  },
  {
    day: '2027-01-04', word: 'Arbitrær', pos: 'adj', by: 'Bernhard',
    def: 'Vilkårlig; som bygger på tilfældighed eller et personligt skøn.',
    quote: 'Grænsen på 30 år virker helt arbitrær.',
  },
  {
    day: '2027-01-05', word: 'Pittoresk', pos: 'adj', by: 'Sara',
    def: 'Malerisk; charmerende at se på.',
    quote: 'Vi spiste frokost i en pittoresk lille havneby.',
  },
  {
    day: '2027-01-06', word: 'Dissonans', pos: 'sub', by: 'Andreas',
    def: 'Mislyd; noget, der ikke passer ind i helheden.',
    quote: 'Der var en tydelig dissonans mellem det, han sagde, og det, han gjorde.',
  },
  {
    day: '2027-01-07', word: 'Fusentast', pos: 'sub', by: 'Simon',
    def: 'En person, der handler overilet og uden at tænke sig om.',
    quote: 'Han er en fusentast, så han købte båden, før han havde spurgt, om den kunne sejle.',
  },
  {
    day: '2027-01-08', word: 'Pikeret', pos: 'adj', by: 'Rikke',
    def: 'Let fornærmet; stødt.',
    quote: 'Hun blev lidt pikeret, da ingen roste kagen.',
  },
  {
    day: '2027-01-09', word: 'Misantrop', pos: 'sub', by: 'Peter',
    def: 'En person, der ikke bryder sig om mennesker.',
    quote: 'Min nabo er lidt af en misantrop og hilser kun på hunden.',
  },
  {
    day: '2027-01-10', word: 'Charlatan', pos: 'sub', by: 'Rikke',
    def: 'En fidusmager, der foregiver at have viden eller evner.',
    quote: 'Eksperten viste sig at være en charlatan uden nogen uddannelse.',
  },
  {
    day: '2027-01-11', word: 'Idiosynkrasi', pos: 'sub', by: 'Jeppe',
    def: 'Særhed eller stærk personlig uvilje.',
    quote: 'Det er en af mine idiosynkrasier, at jeg ikke kan holde ud at høre folk smaske.',
  },
  {
    day: '2027-01-12', word: 'Vederstyggelig', pos: 'adj', by: 'Jane',
    def: 'Afskyelig og modbydelig.',
    quote: 'Der stod en vederstyggelig lugt ud af køleskabet efter ferien.',
  },
];
