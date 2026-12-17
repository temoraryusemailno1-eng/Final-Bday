// POST {wish} -> saves her wish (needs a KV namespace bound as BDAY). GET (admin cookie or ?code=) -> lists wishes + events.
import { UNLOCK, isAdmin, json } from '../_lib.js';
export async function onRequestPost({ request, env }) {
  if (!env.BDAY) return json({ ok: false, why: 'no storage' }, 501);
  if (Date.now() < UNLOCK(env)) return json({ ok: false }, 403);
  let b = {}; try { b = await request.json(); } catch (e) {}
  const w = String(b.wish || '').trim().slice(0, 60); if (!w) return json({ ok: false }, 400);
  await env.BDAY.put('wish:' + Date.now() + ':' + Math.random().toString(36).slice(2, 6), w, { expirationTtl: 60 * 60 * 24 * 365 });
  return json({ ok: true });
}
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const ok = await isAdmin(request, env) || (env.ADMIN_CODE && url.searchParams.get('code') === env.ADMIN_CODE);
  if (!ok) return json({ ok: false }, 401);
  if (!env.BDAY) return json({ ok: false, why: 'no storage' }, 501);
  const out = { wishes: [], events: {} };
  const w = await env.BDAY.list({ prefix: 'wish:' });
  for (const k of w.keys) out.wishes.push({ t: +k.name.split(':')[1], text: await env.BDAY.get(k.name) });
  const e = await env.BDAY.list({ prefix: 'ev:' });
  for (const k of e.keys) out.events[k.name.slice(3)] = await env.BDAY.get(k.name);
  return json(out);
}
