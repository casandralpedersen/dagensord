// Lægger planlagte ord (planned-words.mjs) på Casandras danske liste, når deres dag er kommet.
import { getStore } from '@netlify/blobs';
import { PLANNED } from './planned-words.mjs';

const WINDOW = 3 * 86400000; // ældre planlagte ord springes over

export function dueWords(planned = PLANNED, now = new Date()) {
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Copenhagen' }).format(now);
  const age = day => Date.parse(`${today}T00:00:00Z`) - Date.parse(`${day}T00:00:00Z`);
  return planned.filter(p => age(p.day) >= 0 && age(p.day) < WINDOW).map(p => p.word);
}

export async function publishPlanned(due = dueWords()) {
  if (!due.length) return;
  const store = getStore({ name: 'dagensord', consistency: 'strong' });
  for (const word of due) {
    const marker = `planned/${word.id}`;
    if (await store.get(marker) !== null) continue;
    const { modified } = await store.set(marker, new Date().toISOString(), { onlyIfNew: true });
    if (!modified) continue; // et andet kald er i gang med ordet
    try {
      const data = await store.get('casandra-da', { type: 'json' });
      if (!Array.isArray(data?.words)) throw new Error('Den danske liste mangler');
      const exists = data.words.some(w => w.id === word.id || w.word.toLowerCase() === word.word.toLowerCase());
      if (!exists) await store.setJSON('casandra-da', { words: [word, ...data.words], updatedAt: new Date().toISOString() });
    } catch (err) {
      await store.delete(marker); // så næste kald prøver igen
      throw err;
    }
  }
}
