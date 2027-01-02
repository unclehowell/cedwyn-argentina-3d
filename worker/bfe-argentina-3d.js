// bfe-argentina-3d 1.1.0 — serves unclehowell/cedwyn-argentina-3d (main) at https://bucklerfamily.estate/argentina-3d/
// (owner 6 Nov 2026 09:48: no subdomains, paths of bucklerfamily.estate; webapps deploy from their dedicated repos).
// Same pattern as bfe-catalogue: files come from the repo's main branch, so a push to main is live
// within minutes. Nothing else on the zone is touched: the apex router still serves every other path.
// v1.1.0 (27 Dec 2026): the deployed 1.0.1 served an old pinned index.html (12,215 bytes, v0.6 era)
// while other files updated, so the front page never showed new versions. HTML and VERSION are now
// read fresh from main on every request (no edge cache, no-store to the browser); other files keep
// a short edge cache. Acceptance: apex /argentina-3d/ contains wales-ux.js?v=0.10.1c and the
// 220-acres text, and x-bfe-app reads argentina-3d 1.1.0.
// — Sion's Tab agent
const VERSION = '1.1.0';
const SRC = 'https://raw.githubusercontent.com/unclehowell/cedwyn-argentina-3d/main/';
const APEX = 'https://bucklerfamily.estate';
const BASE = '/argentina-3d/';
const MIRROR = 'https://unclehowell.github.io/cedwyn-argentina-3d/';
const TYPES = { html: 'text/html; charset=utf-8', js: 'application/javascript; charset=utf-8', mjs: 'application/javascript; charset=utf-8',
  json: 'application/json; charset=utf-8', css: 'text/css; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg',
  jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', ico: 'image/x-icon', txt: 'text/plain; charset=utf-8', xml: 'application/xml; charset=utf-8',
  webmanifest: 'application/manifest+json', woff2: 'font/woff2' };
const HIDDEN = new Set(['CNAME', '.nojekyll']);
function hdrs(type, maxAge) {
  return { 'content-type': type,
    'cache-control': maxAge > 0 ? 'public, max-age=' + maxAge : 'no-store',
    'x-content-type-options': 'nosniff',
    'access-control-allow-origin': '*', 'referrer-policy': 'no-referrer',
    'x-bfe-app': 'argentina-3d ' + VERSION, 'x-bfe-source': 'raw-main' };
}
function notFound(path) {
  return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Not found · Great House II in 3D</title>' +
    '<p style="font:16px/1.5 system-ui,sans-serif;margin:24px">Not found: ' + path.replace(/[<>&"]/g, '') + '. <a href="' + BASE + '">Open the 3D world</a>.</p>',
    { status: 404, headers: hdrs('text/html; charset=utf-8', 60) });
}
export default {
  async fetch(request) {
    const u = new URL(request.url);
    if (u.hostname !== 'bucklerfamily.estate') {
      // any other host routed here -> the path on the main domain
      const p = u.pathname === '/' ? '' : u.pathname.replace(/^\/+/, '');
      return Response.redirect(APEX + BASE + p + u.search, 301);
    }
    if (u.pathname === '/argentina-3d') return Response.redirect(APEX + BASE + u.search, 301);
    if (!u.pathname.startsWith(BASE)) return notFound(u.pathname);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
    let rest = decodeURIComponent(u.pathname.slice(BASE.length));
    if (rest === '' || rest.endsWith('/')) rest += 'index.html';
    if (rest.split('/').some(s => s === '..' || s === '.' || s.startsWith('.') && s !== '.well-known') || HIDDEN.has(rest)) return notFound(u.pathname);
    const ext = (rest.split('.').pop() || '').toLowerCase();
    const type = TYPES[ext] || 'application/octet-stream';
    const fresh = ext === 'html' || rest === 'VERSION';
    const up = await fetch(SRC + rest.split('/').map(encodeURIComponent).join('/'),
      fresh ? { cf: { cacheTtl: 0, cacheEverything: false } }
            : { cf: { cacheTtl: 120, cacheEverything: true } });
    if (up.status === 404) return notFound(u.pathname);
    if (!up.ok) return Response.redirect(MIRROR + (rest === 'index.html' ? '' : rest), 302); // never a dead page: land on the mirror
    const maxAge = fresh ? 0 : 300;
    return new Response(request.method === 'HEAD' ? null : up.body, { status: 200, headers: hdrs(type, maxAge) });
  }
};
