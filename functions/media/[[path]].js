// Keeps the surprise files (videos, photos, voice, music 2+) locked on the SERVER until the unlock time.
// Only music1.mp3 (the countdown song) and media/layers/* are public before then.
import { UNLOCK, isAdmin } from '../_lib.js';
export async function onRequest({ request, env, next, params }) {
  const p = Array.isArray(params.path) ? params.path.join('/') : String(params.path || '');
  if (p === 'music1.mp3' || p.startsWith('layers/') || Date.now() >= UNLOCK(env) || await isAdmin(request, env)) return next();
  return new Response('Not yet. This opens at midnight.', { status: 403, headers: { 'cache-control': 'no-store' } });
}
