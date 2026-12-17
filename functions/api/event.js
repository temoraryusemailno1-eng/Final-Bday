// POST {e:'open'|'finale'|'hunt', n} -> so you can see when she opened it. Needs KV binding BDAY.
import { UNLOCK, json } from '../_lib.js';
export async function onRequestPost({ request, env }) {
  if (!env.BDAY || Date.now() < UNLOCK(env)) return json({ ok: false }, 204);
  let b = {}; try { b = await request.json(); } catch (e) {}
  const ev = ['open', 'finale', 'hunt'].includes(b.e) ? b.e : null; if (!ev) return json({ ok: false }, 400);
  const now = new Date().toISOString();
  if (ev === 'hunt') await env.BDAY.put('ev:hunt', `${Math.min(99, +b.n || 0)} blossoms found (${now})`);
  else if (!(await env.BDAY.get('ev:' + ev + '_first'))) { await env.BDAY.put('ev:' + ev + '_first', now); }
  else await env.BDAY.put('ev:' + ev + '_last', now);
  return json({ ok: true });
}
