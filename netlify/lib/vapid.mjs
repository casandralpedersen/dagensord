// Nøglerne til notifikationer (VAPID).
// Er miljøvariablerne sat, bruges de. Ellers laver serveren selv et nøglepar første gang
// og gemmer det i Netlify Blobs. Kun publicKey må sendes ud af serveren.
// Skift ikke nøglerne bagefter: alle tilmeldte skal i så fald slå påmindelsen til igen.
import { getStore } from '@netlify/blobs';
import * as webpush from 'web-push';

const KEY = 'vapid-keys';

export async function getVapidKeys() {
  const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY } = process.env;
  if (VAPID_PUBLIC_KEY && VAPID_PRIVATE_KEY) return { publicKey: VAPID_PUBLIC_KEY, privateKey: VAPID_PRIVATE_KEY };

  const store = getStore({ name: 'dagensord-push', consistency: 'strong' });
  const saved = await store.get(KEY, { type: 'json' });
  if (saved) return saved;
  // onlyIfNew: kommer to besøg samtidig, vinder det første, og begge læser det samme par.
  await store.setJSON(KEY, webpush.generateVAPIDKeys(), { onlyIfNew: true });
  return store.get(KEY, { type: 'json' });
}
