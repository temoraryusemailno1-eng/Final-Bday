// POST {code} -> if it matches the ADMIN_CODE secret, sets a cookie so YOU can preview before midnight.
import { sha, json } from '../_lib.js';
export async function onRequestPost({ request, env }) {
  let b = {}; try { b = await request.json(); } catch (e) {}
  if (!env.ADMIN_CODE || b.code !== env.ADMIN_CODE) return json({ ok: false }, 401);
  return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json', 'set-cookie': `adm=${await sha(env.ADMIN_CODE)}; Path=/; Max-Age=86400; Secure; HttpOnly; SameSite=Lax` } });
}
