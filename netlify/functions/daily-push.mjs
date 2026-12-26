// Sender dagens ord som notifikation hver dag kl. 12 dansk tid, både vinter og sommer.
// Netlify kører planlagte funktioner i UTC, så funktionen kører kl. 10 og 11 UTC
// og sender kun, når klokken er 12 i København.
import { getStore } from '@netlify/blobs';
import * as webpush from 'web-push';
import { getVapidKeys } from '../lib/vapid.mjs';
import { publishPlanned } from '../lib/publish-planned.mjs';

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

export function isNoonInCopenhagen(now = new Date()) {
  const hour = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Copenhagen', hour: '2-digit', hourCycle: 'h23' }).format(now);
  return Number(hour) === 12;
}

export default async () => {
  if (!isNoonInCopenhagen()) return new Response('Ikke kl. 12 i København, springer over');
  const { publicKey, privateKey } = await getVapidKeys();
  webpush.setVapidDetails(process.env.URL || 'https://dagensord.netlify.app', publicKey, privateKey);

  await publishPlanned().catch(err => console.error('Kunne ikke lægge det planlagte ord ud', err));
  const words = getStore({ name: 'dagensord', consistency: 'strong' });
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

export const config = { schedule: '0 10,11 * * *' };
