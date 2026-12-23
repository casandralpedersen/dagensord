// Fælles for funktionerne: JSON-svar og tjek af Casandras adgangskode.
import { timingSafeEqual, createHash } from 'node:crypto';

export function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}

export function isOwner(req) {
  const expected = process.env.DAGENSORD_ADMIN_PASSWORD || '';
  const given = req.headers.get('x-admin-password') || '';
  if (!expected || !given) return false;
  const a = createHash('sha256').update(given).digest();
  const b = createHash('sha256').update(expected).digest();
  return timingSafeEqual(a, b);
}
