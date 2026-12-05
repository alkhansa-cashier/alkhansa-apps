// الخنساء: استقبال المزامنة من الموبايل عالواي فاي (سيرفر صغير على الشبكة المحلية)
const http = require('http');
const os = require('os');
let srv = null, meta = {}, send = null, seq = 0;
const pend = new Map();
function ips() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) {
    for (const a of list || []) {
      if (a.family === 'IPv4' && !a.internal && !/^169\.254\./.test(a.address) && !/vmware|virtual|vbox|hyper-v|wsl|loopback/i.test(name)) out.push(a.address);
    }
  }
  return out;
}
function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}
function json(res, code, obj) {
  cors(res);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(typeof obj === 'string' ? obj : JSON.stringify(obj));
}
function handler(req, res) {
  const url = (req.url || '').split('?')[0];
  if (req.method === 'OPTIONS') { cors(res); res.writeHead(204); return res.end(); }
  if (req.method === 'GET' && url === '/kh/ping') return json(res, 200, { ok: 1, kh: 'khansa-sync', ed: meta.ed || '', store: meta.store || '' });
  if (req.method === 'POST' && url === '/kh/sync') {
    const chunks = []; let size = 0, dead = false;
    req.on('data', c => { size += c.length; if (size > 80 * 1024 * 1024) { dead = true; json(res, 413, { ok: 0, err: 'too big' }); req.destroy(); } else chunks.push(c); });
    req.on('end', () => {
      if (dead) return;
      if (!send) return json(res, 503, { ok: 0, err: 'not ready' });
      const id = ++seq;
      const t = setTimeout(() => { if (pend.has(id)) { pend.delete(id); json(res, 504, { ok: 0, err: 'timeout' }); } }, 45000);
      pend.set(id, r => { clearTimeout(t); json(res, (r && r.code) || 200, (r && r.body) || '{}'); });
      try { send(id, Buffer.concat(chunks).toString('utf8')); } catch (e) { pend.delete(id); clearTimeout(t); json(res, 500, { ok: 0, err: String(e) }); }
    });
    return;
  }
  json(res, 404, { ok: 0 });
}
function stop() {
  return new Promise(r => { if (!srv) return r(true); const s = srv; srv = null; s.close(() => r(true)); setTimeout(() => r(true), 1500); });
}
async function start(o, sendFn) {
  await stop();
  meta = o || {}; send = sendFn;
  const port = +meta.port || 8765;
  srv = http.createServer(handler);
  await new Promise((res, rej) => { srv.once('error', rej); srv.listen(port, '0.0.0.0', res); });
  return { ok: true, port, ips: ips() };
}
function reply(id, r) { const f = pend.get(id); if (f) { pend.delete(id); f(r); } }
module.exports = { start, stop, reply, ips, on: () => !!srv };
// نهاية الملف: sync.js
