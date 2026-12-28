// De næste dages ord. Serveren lægger dem selv på den danske liste kl. 4 dansk tid på deres dag.
// Casandra har den 28. december 2026 sagt ja til, at det sker automatisk, uden at blive spurgt om hvert ord.
// Hvert ord lægges ind én gang. Retter eller sletter Casandra det i appen, kommer det ikke igen.
// pos er sub, verb, adj eller adv. by er fornavnet på den, der foreslog ordet på LinkedIn.
export const PLANNED = [
  {
    day: '2026-12-29', word: 'Underfundig', pos: 'adj', by: 'Tina',
    def: 'Snu og morsom på en stilfærdig, lidt skjult måde.',
    quote: 'Hun smilede underfundigt og sagde, at hun ikke anede, hvem der havde spist kagen.',
  },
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
];
