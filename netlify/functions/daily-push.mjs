// Sender dagens ord som notifikation hver morgen kl. 8 (dansk vintertid; 9 om sommeren).
import { getStore } from '@netlify/blobs';
import * as webpush from 'web-push';

const DAY = 86400000;

// Dagens ord: Casandras nyeste ord, hvis det er tilføjet inden for det sidste døgn.
// Ellers et ord fra listen, der skifter hver dag, så man også bliver mindet om de gamle.
export function pickWord(words, now = Date.now()) {
  const withDef = (words || []).filter(w => w && w.word);
  if (!withDef.length) return null;
  const fresh = withDef.filter(w => w.id > 1e12 && now - w.id < DAY).sort((a, b) => b.id - a.id)[0];
  if (fresh) return { word: fresh, isNew: true };
  const idx = Math.floor(now / DAY) % withDef.length;
  return { word: withDef[idx], isNew: false };
}

export default async () => {
  const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY } = process.env;
  if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) return new Response('VAPID-nøgler mangler', { status: 500 });
  webpush.setVapidDetails(process.env.URL || 'https://dagensord.netlify.app', VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

  const words = getStore('dagensord');
  const subs = getStore('dagensord-push');
  const picks = {};
  for (const lang of ['da', 'en']) {
    const data = await words.get(`casandra-${lang}`, { type: 'json' });
    picks[lang] = pickWord(data?.words);
  }

  const { blobs } = await subs.list({ prefix: 'sub-' });
  let sent = 0, removed = 0;
  for (const { key } of blobs) {
    const rec = await subs.get(key, { type: 'json' });
    const pick = picks[rec?.lang] || picks.da;
    if (!rec || !pick) continue;
    const w = pick.word;
    const payload = JSON.stringify({
      title: pick.isNew ? `Dagens ord: ${w.word}` : `Husker du: ${w.word}?`,
      body: w.def || 'Tryk for at se betydningen.',
      url: '/',
    });
    try {
      await webpush.sendNotification(rec.subscription, payload, { TTL: 60 * 60 * 12 });
      sent++;
    } catch (err) {
      if (err.statusCode === 404 || err.statusCode === 410) { await subs.delete(key); removed++; }
    }
  }
  return new Response(JSON.stringify({ sent, removed }), { headers: { 'content-type': 'application/json' } });
};

export const config = { schedule: '0 7 * * *' };
