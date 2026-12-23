// Besøgstæller uden cookies.
// POST /.netlify/functions/visit → tæller besøget (højst én gang pr. besøgende pr. dag): 201 når det er gemt, 204 når det springes over
// GET  /.netlify/functions/visit → { days: [{ day, count }] }, ældste først   (kræver adgangskode)
// Der gemmes intet på den besøgendes enhed og ingen IP-adresser. Besøgende kendes kun fra hinanden på en
// kode lavet af IP, browsertype og en tilfældig nøgle, der skiftes og slettes hver dag.
import { getStore } from '@netlify/blobs';
import { createHash, randomBytes } from 'node:crypto';
import { isOwner, json } from '../lib/owner.mjs';

const DAYS = 30;

export function dayInCopenhagen(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Copenhagen' }).format(now);
}

export function lastDays(today, n) {
  const end = Date.parse(`${today}T00:00:00Z`);
  return Array.from({ length: n }, (_, i) => new Date(end - (n - 1 - i) * 86400000).toISOString().slice(0, 10));
}

async function saltFor(store, day) {
  const key = `salt/${day}`;
  const existing = await store.get(key);
  if (existing) return existing;
  const { modified } = await store.set(key, randomBytes(32).toString('hex'), { onlyIfNew: true });
  if (modified) {
    const { blobs } = await store.list({ prefix: 'salt/' });
    await Promise.all(blobs.filter(b => b.key < key).map(b => store.delete(b.key)));
  }
  return store.get(key);
}

async function countDay(store, day, today) {
  if (day !== today) {
    const total = await store.get(`total/${day}`);
    if (total !== null) return Number(total);
  }
  const { blobs } = await store.list({ prefix: `visit/${day}/` });
  // Dage, der er slut, ændrer sig ikke mere, så tallet gemmes.
  if (day !== today) await store.set(`total/${day}`, String(blobs.length));
  return blobs.length;
}

export default async (req, context) => {
  const store = getStore({ name: 'dagensord-visits', consistency: 'strong' });
  const today = dayInCopenhagen();

  if (req.method === 'POST') {
    // Forhåndsvisninger deler lager med den rigtige side og skal ikke tælle med.
    if (context.deploy?.context !== 'production') return new Response(null, { status: 204 });
    const salt = await saltFor(store, today);
    const id = createHash('sha256').update(`${salt}|${context.ip}|${req.headers.get('user-agent') || ''}`).digest('hex').slice(0, 32);
    await store.set(`visit/${today}/${id}`, '1');
    return new Response(null, { status: 201 });
  }

  if (req.method === 'GET') {
    if (!isOwner(req)) return json(401, { error: 'Ikke logget ind' });
    const days = await Promise.all(lastDays(today, DAYS).map(async day => ({ day, count: await countDay(store, day, today) })));
    const first = days.findIndex(d => d.count > 0);
    return json(200, { days: first < 0 ? [] : days.slice(first) });
  }

  return json(405, { error: 'Metode ikke tilladt' });
};
