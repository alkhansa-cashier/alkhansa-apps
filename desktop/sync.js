// الخنساء: استقبال المزامنة من الموبايل عالواي فاي (سيرفر صغير على الشبكة المحلية)
const http = require('http');
const os = require('os');
const WAIT = `<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>الانتظار</title><style>body{margin:0;background:#083B40;color:#fff;font-family:Tahoma,Arial,sans-serif;min-height:100vh;padding:4vh 4vw;box-sizing:border-box}.h{display:flex;justify-content:space-between;font-size:3.6vh}.b{display:grid;grid-template-columns:1.25fr 1fr;gap:4vw;margin-top:5vh}.c{background:#fff;color:#083B40;border-radius:3vh;padding:5vh 3vw}.c b{display:block;font-size:9vh;line-height:1.3}.c small{font-size:3vh;color:#4B6365}.q div{font-size:4.8vh;padding:1.7vh 0;border-bottom:1px solid #ffffff2b}@media(max-width:800px){.b{grid-template-columns:1fr}.c b{font-size:6vh}}</style><div class="h"><b id="n"></b><span id="t"></span></div><div class="b"><div class="c" id="c"></div><div class="q" id="q"></div></div><script>var L='';function T(x,p,s){var e=document.createElement(s||'div');e.textContent=x;p.appendChild(e)}function up(){var d=new Date();document.getElementById('t').textContent=(d.getHours()%12||12)+':'+('0'+d.getMinutes()).slice(-2);var r=new XMLHttpRequest();r.open('GET','/kh/wait');r.onload=function(){var x;try{x=JSON.parse(r.responseText)}catch(e){return}var c=document.getElementById('c'),q=document.getElementById('q');c.innerHTML='';q.innerHTML='';if(!x.ok){T('الشاشة مطفية من البرنامج',c,'small');return}document.getElementById('n').textContent=x.nm;if(!x.now.length)T('أهلاً وسهلاً',c,'b');x.now.forEach(function(a){T('تفضّل',c,'small');T(a.n,c,'b');if(a.d)T(a.d,c,'small')});x.q.forEach(function(n,i){T((i+1)+'. '+n,q)});if(!x.q.length)T('ما في حدا ناطر',q)};r.send()}up();setInterval(up,4000)</script></html>`;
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
  // شاشة غرفة الانتظار: بتفتح من أي متصفح على نفس الشبكة
  if (req.method === 'GET' && url === '/wait') { cors(res); res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(WAIT); }
  if (req.method === 'GET' && url === '/kh/wait') {
    if (!send) return json(res, 503, { ok: 0 });
    const id = ++seq, t = setTimeout(() => { if (pend.has(id)) { pend.delete(id); json(res, 504, { ok: 0 }); } }, 8000);
    pend.set(id, r => { clearTimeout(t); json(res, 200, (r && r.code === 200 && r.body) || '{"ok":0}'); });
    try { send(id, '{"wait":1}'); } catch (e) { pend.delete(id); clearTimeout(t); json(res, 500, { ok: 0 }); }
    return;
  }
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
