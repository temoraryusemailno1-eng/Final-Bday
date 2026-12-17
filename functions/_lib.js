// shared helpers for the Cloudflare Pages Functions (server side)
export const UNLOCK = env => Date.parse(env.UNLOCK_AT || '2026-12-30T00:00:00+05:30');
export async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('bday|' + s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
export async function isAdmin(request, env) {
  if (!env.ADMIN_CODE) return false;
  const ck = (request.headers.get('Cookie') || '').match(/(?:^|; )adm=([a-f0-9]+)/);
  return !!ck && ck[1] === await sha(env.ADMIN_CODE);
}
export const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
