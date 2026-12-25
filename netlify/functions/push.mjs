// Tilmelding til den daglige påmindelse.
// GET  → { publicKey }
// POST { action: 'subscribe', subscription, lang }   → gemmer abonnementet
// POST { action: 'unsubscribe', endpoint }          → sletter det
import { getStore } from '@netlify/blobs';
import { createHash } from 'node:crypto';
import { getVapidKeys } from '../lib/vapid.mjs';

function json(status, body) {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
}
const keyFor = endpoint => 'sub-' + createHash('sha256').update(endpoint).digest('hex').slice(0, 40);

export default async (req) => {
  if (req.method === 'GET') {
    try {
      const { publicKey } = await getVapidKeys();
      return json(200, { publicKey });
    } catch (err) {
      console.error('Kunne ikke hente VAPID-nøgler', err);
      return json(503, { error: 'Påmindelser er ikke sat op endnu' });
    }
  }
  if (req.method !== 'POST') return json(405, { error: 'Metode ikke tilladt' });

  let body;
  try { body = await req.json(); } catch { return json(400, { error: 'Ugyldig forespørgsel' }); }
  const store = getStore('dagensord-push');

  if (body?.action === 'subscribe') {
    const sub = body.subscription;
    const ok = sub && typeof sub.endpoint === 'string' && sub.endpoint.startsWith('https://') && sub.endpoint.length < 1000
      && sub.keys && typeof sub.keys.p256dh === 'string' && typeof sub.keys.auth === 'string';
    if (!ok) return json(400, { error: 'Ugyldigt abonnement' });
    const lang = body.lang === 'en' ? 'en' : 'da';
    await store.setJSON(keyFor(sub.endpoint), { subscription: { endpoint: sub.endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth } }, lang, createdAt: new Date().toISOString() });
    return json(200, { ok: true });
  }

  if (body?.action === 'unsubscribe') {
    if (typeof body.endpoint !== 'string') return json(400, { error: 'Mangler endpoint' });
    await store.delete(keyFor(body.endpoint));
    return json(200, { ok: true });
  }

  return json(400, { error: 'Ukendt handling' });
};
