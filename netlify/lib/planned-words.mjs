// De næste dages ord. Serveren lægger dem selv på den danske liste kl. 4 dansk tid på deres dag.
// Casandra har den 28. december 2026 sagt ja til, at det sker automatisk, uden at blive spurgt om hvert ord.
// Hvert ord lægges ind én gang. Retter eller sletter Casandra det i appen, kommer det ikke igen.
// pos er sub, verb, adj eller adv. by er fornavnet på den, der foreslog ordet på LinkedIn.
export const PLANNED = [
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
    def: 'En letsindig person, der optræder med stor selvtillid uden at have forstand på det.',
    quote: 'Han viste sig at være en fusentast, der solgte kurser i noget, han ikke selv kunne.',
  },
  {
    day: '2027-01-08', word: 'Pikeret', pos: 'adj', by: 'Rikke',
    def: 'Let fornærmet; stødt.',
    quote: 'Hun blev lidt pikeret, da ingen roste kagen.',
  },
  {
    day: '2027-01-09', word: 'Misantrop', pos: 'sub', by: 'Peter',
    def: 'En person, der hader eller foragter andre mennesker.',
    quote: 'Min nabo er lidt af en misantrop og hilser kun på hunden.',
  },
  {
    day: '2027-01-10', word: 'Charlatan', pos: 'sub', by: 'Rikke',
    def: 'En fidusmager, der foregiver at have viden eller evner.',
    quote: 'Eksperten viste sig at være en charlatan uden nogen uddannelse.',
  },
  {
    day: '2027-01-11', word: 'Idiosynkrasi', pos: 'sub', by: 'Jeppe',
    def: 'Stærk og ofte ubegrundet uvilje mod nogen eller noget.',
    quote: 'Det er en af mine idiosynkrasier, at jeg ikke kan holde ud at høre folk smaske.',
  },
  {
    day: '2027-01-12', word: 'Vederstyggelig', pos: 'adj', by: 'Jane',
    def: 'Afskyelig og modbydelig.',
    quote: 'Der stod en vederstyggelig lugt ud af køleskabet efter ferien.',
  },
  {
    day: '2027-01-13', word: 'Karrig', pos: 'adj', by: 'Troels',
    def: 'Overdrevent sparsommelig; også om noget, der giver lidt.',
    quote: 'Han var karrig med sin ros, så et nik talte som en stor kompliment.',
  },
  {
    day: '2027-01-14', word: 'Henrivende', pos: 'adj', by: 'Sofia',
    def: 'Fortryllende og yndig.',
    quote: 'De har fundet et henrivende lille sommerhus ved vandet.',
  },
  {
    day: '2027-01-15', word: 'Betuttet', pos: 'adj', by: 'Andreas',
    def: 'Forvirret, ængstelig og rådvild.',
    quote: 'Hun så helt betuttet ud, da alle pludselig sang fødselsdagssang.',
  },
  {
    day: '2027-01-16', word: 'Ingenlunde', pos: 'adv', by: 'Kim',
    def: 'Slet ikke; på ingen måde.',
    quote: 'Det er ingenlunde sikkert, at toget kommer til tiden.',
  },
  {
    day: '2027-01-17', word: 'Døgenigt', pos: 'sub', by: 'Lars',
    def: 'En doven person, der ikke dur til noget.',
    quote: 'Hendes bror er en døgenigt, der aldrig tager opvasken.',
  },
  {
    day: '2027-01-18', word: 'Reciprok', pos: 'adj', by: 'Alexander',
    def: 'Gensidig; som går begge veje.',
    quote: 'Tilliden mellem dem var helt reciprok.',
  },
  {
    day: '2027-01-19', word: 'Hudflette', pos: 'verb', by: 'Mona',
    def: 'At kritisere nogen skånselsløst; oprindelig at piske.',
    quote: 'Anmelderen hudflettede filmen fra først til sidst.',
  },
  {
    day: '2027-01-20', word: 'Modfalden', pos: 'adj', by: 'Britt',
    def: 'Nedslået og uden mod.',
    quote: 'Han blev modfalden, da han så, hvor langt der var hjem.',
  },
  {
    day: '2027-01-21', word: 'Omnipotent', pos: 'adj', by: 'Lene',
    def: 'Almægtig; med uindskrænket magt.',
    quote: 'Chefen opførte sig, som om han var omnipotent.',
  },
  {
    day: '2027-01-22', word: 'Krakilsk', pos: 'adj', by: 'Kirsten',
    def: 'Trættekær og svær at gøre tilpas.',
    quote: 'Den krakilske nabo klager over alt fra hækken til havefesten.',
  },
  {
    day: '2027-01-23', word: 'Knejse', pos: 'verb', by: 'Rikke',
    def: 'At løfte hovedet og rette ryggen af stolthed; også at rage højt op.',
    quote: 'Hun knejsede med nakken og gik forbi uden at hilse.',
  },
  {
    day: '2027-01-24', word: 'Infam', pos: 'adj', by: 'Søren',
    def: 'Ondskabsfuld, nedrig eller afskyelig.',
    quote: 'Det var en infam løgn, og alle vidste det.',
  },
  {
    day: '2027-01-25', word: 'Paradigmeskifte', pos: 'sub', by: 'Laura',
    def: 'Et grundlæggende skift i måden at tænke eller gøre noget på.',
    quote: 'Smartphonen blev et paradigmeskifte i vores hverdag.',
  },
  {
    day: '2027-01-26', word: 'Pudseløjerlig', pos: 'adj', by: 'Signe',
    def: 'Mærkelig på en morsom måde.',
    quote: 'Han går altid med en pudseløjerlig lille hat.',
  },
  {
    day: '2027-01-27', word: 'Tumultarisk', pos: 'adj', by: 'Louise',
    def: 'Kaotisk og larmende.',
    quote: 'Mødet endte tumultarisk, da kaffen slap op.',
  },
  {
    day: '2027-01-28', word: 'Ubønhørlig', pos: 'adj', by: 'Laura',
    def: 'Som ikke lader sig standse eller formilde.',
    quote: 'Deadlinen nærmede sig ubønhørligt.',
  },
  {
    day: '2027-01-29', word: 'Lurendrejer', pos: 'sub', by: 'Michal',
    def: 'En filur; også en, der snyder andre.',
    quote: 'Den lurendrejer fik mig til at betale for frokosten igen.',
  },
  {
    day: '2027-01-30', word: 'Bister', pos: 'adj', by: 'Kenni',
    def: 'Vred, sammenbidt og utilnærmelig.',
    quote: 'Vagten sendte os et bistert blik.',
  },
  {
    day: '2027-01-31', word: 'Karambolere', pos: 'verb', by: 'Sofia',
    def: 'At støde sammen eller komme i konflikt.',
    quote: 'To cykler karambolerede midt i krydset.',
  },
  {
    day: '2027-02-01', word: 'Kålhøgen', pos: 'adj', by: 'Thomas',
    def: 'Kry, selvsikker og lidt indbildsk.',
    quote: 'Han blev helt kålhøgen efter to sejre i kortspil.',
  },
  {
    day: '2027-02-02', word: 'Sporenstregs', pos: 'adv', by: 'Kim',
    def: 'Straks og i fuld fart.',
    quote: 'Da isbilen ringede, løb børnene sporenstregs ud på vejen.',
  },
  {
    day: '2027-02-03', word: 'Dialektisk', pos: 'adj', by: 'Lene',
    def: 'Som udvikler sig i et samspil mellem modsætninger.',
    quote: 'Deres samarbejde er dialektisk: uenighederne gør resultatet bedre.',
  },
  {
    day: '2027-02-04', word: 'Omkalfatre', pos: 'verb', by: 'Lars',
    def: 'At ændre noget gennemgribende; vende op og ned på det.',
    quote: 'De har omkalfatret hele stuen, mens jeg var på arbejde.',
  },
  {
    day: '2027-02-05', word: 'Ronkedor', pos: 'sub', by: 'Rikke',
    def: 'Gammel, aggressiv hanelefant, der lever alene; også en person, der er svær at samarbejde med.',
    quote: 'Bestyrelsens gamle ronkedor stemte nej til alt.',
  },
  {
    day: '2027-02-06', word: 'Forfordele', pos: 'verb', by: 'Camilla',
    def: 'At give nogen mindre, end de har krav på. Bruges også om det modsatte.',
    quote: 'Lillebror følte sig forfordelt, da kagen blev skåret ud.',
  },
  {
    day: '2027-02-07', word: 'Kanalje', pos: 'sub', by: 'Roland',
    def: 'Gammeldags: en uforskammet eller tarvelig person.',
    quote: 'Den kanalje har taget min parkeringsplads igen.',
  },
  {
    day: '2027-02-08', word: 'Vansmægte', pos: 'verb', by: 'Stine',
    def: 'At lide under savn, længsel eller uopfyldte behov.',
    quote: 'Vi sad og vansmægtede i varmen uden så meget som en vandflaske.',
  },
  {
    day: '2027-02-09', word: 'Halunk', pos: 'sub', by: 'Martin',
    def: 'Gammeldags: en slyngel eller skurk.',
    quote: 'Den halunk spiste den sidste småkage og gav hunden skylden.',
  },
];
