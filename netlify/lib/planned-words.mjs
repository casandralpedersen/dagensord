// Dagens ord, som Casandra har sagt ja til, og som serveren selv lægger på den danske liste.
// Kun ord med Casandras ja må stå her. day er datoen (dansk tid), hvor ordet skal ud.
// Hvert ord lægges ind én gang. Retter eller sletter Casandra det i appen, kommer det ikke igen.
export const PLANNED = [
  {
    day: '2026-12-28',
    word: {
      id: Date.parse('2026-12-28T10:40:00Z'),
      word: 'Omstændelig',
      date: '28. december 2026',
      def: 'Unødigt langsom, detaljeret eller besværlig.',
      comment: '',
      quote: 'Han gav en meget omstændelig forklaring på, hvorfor han kom for sent.',
      pos: 'adj',
      by: 'Maj-Britt',
    },
  },
  {
    day: '2026-12-27',
    word: {
      id: Date.parse('2026-12-27T09:00:00Z'),
      word: 'Kuldsejle',
      date: '27. december 2026',
      def: 'At kæntre; i overført betydning at mislykkes helt.',
      comment: '',
      quote: 'Forhandlingerne kuldsejlede efter få timer.',
      pos: 'verb',
      by: 'Mathilde',
    },
  },
  {
    day: '2026-12-26',
    word: {
      id: Date.parse('2026-12-26T11:00:00Z'),
      word: 'Vægelsindet',
      date: '26. december 2026',
      def: 'Som har svært ved at beslutte sig og let skifter mening.',
      comment: '',
      quote: 'Han er så vægelsindet, at det tager en halv time at vælge en pizza.',
      pos: 'adj',
      by: 'Morten',
    },
  },
];
