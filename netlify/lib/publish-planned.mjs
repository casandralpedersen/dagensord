// Lægger planlagte ord (planned-words.mjs) på Casandras danske liste fra kl. 4 dansk tid på deres dag.
import { getStore } from '@netlify/blobs';
import { PLANNED } from './planned-words.mjs';

const WINDOW = 3 * 86400000; // ældre planlagte ord springes over

const PUBLISH_HOUR = 4;

function toWord({ day, word, def, quote, pos, by, comment = '' }) {
  const date = new Intl.DateTimeFormat('da-DK', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${day}T00:00:00Z`));
  // id skal være det samme hver gang, så et ord kun lægges ud én gang. Påmindelsen bruger det også som tidspunkt.
  return { id: Date.parse(`${day}T03:00:00Z`), word, date, def, comment, quote, pos, by };
}

export function dueWords(planned = PLANNED, now = new Date()) {
  const part = opts => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Copenhagen', ...opts }).format(now);
  const today = Date.parse(`${part({ year: 'numeric', month: '2-digit', day: '2-digit' })}T00:00:00Z`);
  const hour = Number(part({ hour: '2-digit', hourCycle: 'h23' }));
  return planned.filter(p => {
    const age = today - Date.parse(`${p.day}T00:00:00Z`);
    return age < WINDOW && (age > 0 || (age === 0 && hour >= PUBLISH_HOUR));
  }).sort((a, b) => a.day.localeCompare(b.day)).map(toWord);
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
