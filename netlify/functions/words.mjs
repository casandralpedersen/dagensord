// Casandras offentlige ordliste.
// GET  /.netlify/functions/words?lang=da        → { words: [...] | null, updatedAt }
// POST /.netlify/functions/words  { action: 'login' }                 → { ok: true }   (kræver adgangskode)
// PUT  /.netlify/functions/words  { lang: 'da', words: [...] }        → { ok: true }   (kræver adgangskode)
// Adgangskoden sendes i headeren x-admin-password og sammenlignes med miljøvariablen DAGENSORD_ADMIN_PASSWORD.
import { getStore } from '@netlify/blobs';
import { timingSafeEqual, createHash } from 'node:crypto';

const LANGS = ['da', 'en'];
const MAX_WORDS = 5000;
const TEXT_FIELDS = ['word', 'date', 'def', 'comment', 'quote', 'pos', 'by'];

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}

function isOwner(req) {
  const expected = process.env.DAGENSORD_ADMIN_PASSWORD || '';
  const given = req.headers.get('x-admin-password') || '';
  if (!expected || !given) return false;
  const a = createHash('sha256').update(given).digest();
  const b = createHash('sha256').update(expected).digest();
  return timingSafeEqual(a, b);
}

function clean(words) {
  if (!Array.isArray(words) || words.length > MAX_WORDS) return null;
  const out = [];
  for (const w of words) {
    if (!w || typeof w !== 'object' || typeof w.word !== 'string' || !w.word.trim()) return null;
    if (typeof w.id !== 'number' || !Number.isFinite(w.id)) return null;
    const e = { id: w.id };
    for (const f of TEXT_FIELDS) {
      if (w[f] == null) continue;
      if (typeof w[f] !== 'string' || w[f].length > 4000) return null;
      e[f] = w[f];
    }
    out.push(e);
  }
  return out;
}

export default async (req) => {
  const store = getStore('dagensord');
  const url = new URL(req.url);

  if (req.method === 'GET') {
    const lang = url.searchParams.get('lang');
    if (!LANGS.includes(lang)) return json(400, { error: 'Ukendt sprog' });
    const data = await store.get(`casandra-${lang}`, { type: 'json' });
    return json(200, { words: data?.words ?? null, updatedAt: data?.updatedAt ?? null });
  }

  if (req.method === 'POST') {
    let body;
    try { body = await req.json(); } catch { return json(400, { error: 'Ugyldig forespørgsel' }); }
    if (body?.action === 'login') {
      if (!process.env.DAGENSORD_ADMIN_PASSWORD) return json(500, { error: 'Adgangskoden er ikke sat op på Netlify' });
      return isOwner(req) ? json(200, { ok: true }) : json(401, { error: 'Forkert adgangskode' });
    }
    return json(400, { error: 'Ukendt handling' });
  }

  if (req.method === 'PUT') {
    if (!isOwner(req)) return json(401, { error: 'Ikke logget ind' });
    let body;
    try { body = await req.json(); } catch { return json(400, { error: 'Ugyldig forespørgsel' }); }
    if (!LANGS.includes(body?.lang)) return json(400, { error: 'Ukendt sprog' });
    const words = clean(body.words);
    if (!words) return json(400, { error: 'Ugyldig ordliste' });
    const updatedAt = new Date().toISOString();
    await store.setJSON(`casandra-${body.lang}`, { words, updatedAt });
    return json(200, { ok: true, updatedAt });
  }

  return json(405, { error: 'Metode ikke tilladt' });
};
