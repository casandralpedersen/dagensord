const SYSTEM = 'Du er en præcis tosproget ordbog (dansk og engelsk). Du giver korte definitioner i ordbogsstil.';

const SCHEMA = {
  type: 'object',
  properties: {
    def: { type: 'string' },
    comment: { type: 'string' },
    quote: { type: 'string' },
    pos: { type: 'string', enum: ['sub', 'verb', 'adj', 'adv', ''] },
  },
  required: ['def', 'comment', 'quote', 'pos'],
  additionalProperties: false,
};

const { timingSafeEqual, createHash } = require('node:crypto');

// Kun ejeren (Casandra) må slå op, så fremmede ikke bruger af API-nøglen.
function isOwner(event) {
  const expected = process.env.DAGENSORD_ADMIN_PASSWORD;
  const given = (event.headers || {})['x-admin-password'];
  if (!expected || !given) return false;
  const a = createHash('sha256').update(String(given)).digest();
  const b = createHash('sha256').update(expected).digest();
  return timingSafeEqual(a, b);
}

function json(statusCode, body) {
  return { statusCode, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) };
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method Not Allowed' });
  if (!isOwner(event)) return json(401, { error: 'Kun for ejeren' });

  let word, lang;
  try {
    ({ word, lang } = JSON.parse(event.body || '{}'));
  } catch {
    return json(400, { error: 'Ugyldig forespørgsel' });
  }
  if (!word || !String(word).trim()) return json(400, { error: 'Intet ord angivet' });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return json(500, { error: 'API-nøgle ikke konfigureret' });

  const isEn = lang === 'en';
  const prompt = isEn
    ? `Look up the English word "${word}".\n"def": a concise English dictionary definition (1-2 sentences).\n"comment": a short Danish translation of the word (e.g. "Voksende / hastigt fremvoksende").\n"quote": a short example sentence in English using the word, or an empty string.\n"pos": the word class: "sub" (noun), "verb", "adj" (adjective), "adv" (adverb), or an empty string if none fits.`
    : `Slå det danske ord "${word}" op. Giv en kort, præcis definition i stil med Den Danske Ordbog.\n"def": selve definitionen (1-2 sætninger, ordbogsstil).\n"comment": en kort nuance eller note hvis relevant, ellers en tom streng.\n"quote": et kort eksempel på ordet brugt i en sætning, ellers en tom streng.\n"pos": ordklassen: "sub" (substantiv), "verb" (verbum), "adj" (adjektiv), "adv" (adverbium), eller en tom streng hvis ingen passer.`;

  let res;
  try {
    res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5',
        max_tokens: 512,
        system: SYSTEM,
        output_config: { format: { type: 'json_schema', schema: SCHEMA } },
        messages: [{ role: 'user', content: prompt }],
      }),
    });
  } catch {
    return json(502, { error: 'Kunne ikke nå AI-tjenesten' });
  }

  if (!res.ok) return json(502, { error: 'AI-opslag fejlede' });

  const data = await res.json();
  const textBlock = (data.content || []).find((b) => b.type === 'text');
  if (!textBlock) return json(502, { error: 'Tomt svar fra AI' });

  let parsed;
  try {
    parsed = JSON.parse(textBlock.text);
  } catch {
    return json(502, { error: 'Kunne ikke læse svaret' });
  }

  return json(200, {
    def: parsed.def || '',
    comment: parsed.comment || '',
    quote: parsed.quote || '',
    pos: parsed.pos || '',
  });
};
