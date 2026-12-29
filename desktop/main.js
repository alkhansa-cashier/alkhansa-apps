// الخنساء: نسخة الويندوز (Electron)
const { app, BrowserWindow, ipcMain, shell, Menu, net, dialog } = require('electron');
const fs = require('fs');
const { spawn } = require('child_process');
const path = require('path');
const sync = require('./sync');
let win;
// سؤال قبل الخروج: بس للنظام يلي بيطلبو من الشاشة (سوق الهال)
let askExit = false, quitting = false, pendingUpd = '';
// سؤال النسخة الاحتياطية قبل الخروج (أنظمة المحاسبة)
let bkExit = false, bkBusy = false;
ipcMain.handle('exit-bk', (e, v) => { bkExit = !!v; return true; });
async function bkAndQuit() {
  if (bkBusy) return; bkBusy = true;
  try {
    const r = await Promise.race([win.webContents.executeJavaScript('window.__khBk&&window.__khBk()'), new Promise((_, j) => setTimeout(() => j(new Error("timeout")), 60000))]);
    if (!r || !r.data) throw new Error('no data');
    const dir = path.join(app.getPath('documents'), 'الخنساء', 'نسخ الخروج'); fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, String(r.name).replace(/[\\/:*?"<>|]+/g, '-').trim() + '.json');
    fs.writeFileSync(f, r.data, 'utf8');
    if (fs.statSync(f).size < 20) throw new Error('empty');
    // منخلي آخر 40 نسخة
    try { fs.readdirSync(dir).filter(x => x.endsWith('.json')).map(x => ({ x, t: fs.statSync(path.join(dir, x)).mtimeMs })).sort((a, b) => b.t - a.t).slice(40).forEach(o => fs.unlinkSync(path.join(dir, o.x))); } catch (_) {}
    if (dialog.showMessageBoxSync(win, { type: 'info', title: 'الخنساء', message: 'تم حفظ النسخة الاحتياطية ✅', detail: 'المكان: المستندات، مجلد «الخنساء»، مجلد «نسخ الخروج».\nانسخها على فلاشة من وقت لآخر.', buttons: ['تمام', 'فتح المجلد'], defaultId: 0, cancelId: 0, noLink: true }) === 1) shell.showItemInFolder(f);
    quitting = true; app.quit();
  } catch (err) {
    bkBusy = false;
    if (dialog.showMessageBoxSync(win, { type: 'warning', title: 'الخنساء', message: 'تعذّر حفظ النسخة الاحتياطية', detail: 'بياناتك محفوظة داخل البرنامج. جرّب مرة أخرى، أو اخرج بدون نسخة.', buttons: ['رجوع للبرنامج', 'خروج بدون نسخة'], defaultId: 0, cancelId: 0, noLink: true }) === 1) { quitting = true; app.quit(); }
  }
}
ipcMain.handle('ask-exit', (e, v) => { askExit = !!v; return true; });
app.on('before-quit', () => { quitting = true; });
app.on('will-quit', () => { if (pendingUpd) { const f = pendingUpd; pendingUpd = ''; try { spawn(f, [], { detached: true, stdio: 'ignore' }).unref(); } catch (_) {} } });
function askBox(message, buttons) { return dialog.showMessageBoxSync(win, { type: 'question', title: 'الخنساء', message, buttons, defaultId: 0, cancelId: 1, noLink: true }); }

function create() {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    width: 1280, height: 800, show: false, backgroundColor: '#EEF1F6',
    title: process.env.KH_TITLE || 'الخنساء',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.on('close', (e) => {
    if (quitting) return;
    if (bkExit) {
      e.preventDefault(); if (bkBusy) return;
      const k = dialog.showMessageBoxSync(win, { type: 'question', title: 'الخنساء', message: 'قبل الخروج: هل تريد حفظ نسخة احتياطية؟', buttons: ['نعم، احفظ نسخة واخرج', 'خروج بدون نسخة', 'رجوع للبرنامج'], defaultId: 0, cancelId: 2, noLink: true });
      if (k === 0) bkAndQuit(); else if (k === 1) { quitting = true; app.quit(); }
      return;
    }
    if (!askExit) return;
    if (askBox('هل تريد الخروج من البرنامج؟', ['إي', 'لا']) !== 0) e.preventDefault();
  });
  win.on('session-end', () => { quitting = true; });
  // روابط واتساب وغيرها تفتح بالمتصفح
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); shell.openExternal(url); } });
}

// كل نظام إلو مجلد بيانات وقفل خاص فيه، مشان ما يفتح نظام بمكان نظام تاني
try {
  let ed = '';
  try { ed = fs.readFileSync(path.join(__dirname, 'app', 'ed.txt'), 'utf8').trim(); } catch (e) {}
  if (ed && ed !== 'com.khansaa.desktop' && /^[a-z0-9.\-]+$/i.test(ed)) {
    // الأنظمة الجديدة (قطع الغيار، المعامل، المذابح) بتبلّش بمجلد نضيف ومنفصل، وما بتنسخ بيانات أي نظام تاني
    const fresh = /\.(parts|fact|poultry|wash|hal|fabric|hall|pool|press|laundry|rent|block|net|studio|dress)$/.test(ed);
    const oldDir = fresh ? path.join(app.getPath('appData'), '__none__') : app.getPath('userData');
    const newDir = path.join(app.getPath('appData'), 'alkhansa-' + ed + (fresh ? '-2' : ''));
    if (!fs.existsSync(newDir) && fs.existsSync(oldDir)) {
      // أول مرة: منسخ البيانات القديمة لهالنظام بدون ما نمسح شي من القديم
      const tmp = newDir + '.tmp' + Date.now();
      try { fs.cpSync(oldDir, tmp, { recursive: true, force: true, errorOnExist: false,
        filter: (s) => !/(Singleton(Lock|Cookie|Socket)|lockfile|[\\/]LOCK$|[\\/]Cache[\\/]|[\\/]Code Cache[\\/]|[\\/]GPUCache[\\/])/i.test(s) });
      fs.renameSync(tmp, newDir); } catch (e) { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (_) {} }
    }
    if (fs.existsSync(newDir) || !fs.existsSync(oldDir)) app.setPath('userData', newDir);
  }
} catch (e) { /* إذا فشل النسخ منضل عالمجلد القديم وما بتضيع البيانات */ }

const single = app.requestSingleInstanceLock();
if (!single) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(create);
  app.on('window-all-closed', () => app.quit());
}

// تحديث البرنامج: بينزّل ملف التثبيت الجديد وبيشغّلو وبيسكّر البرنامج
let updating = false;
ipcMain.handle('update', async (e, url) => {
  if (updating) return 'busy';
  updating = true;
  try {
  if (!/^https:\/\/github\.com\/alkhansa-cashier\/alkhansa-apps\/releases\/download\//.test(String(url))) throw new Error('bad url');
  const f = path.join(app.getPath('temp'), 'AlKhansa-Update-' + Date.now() + '.exe');
  const r = await net.fetch(url);
  if (!r.ok) throw new Error('http ' + r.status);
  const total = +r.headers.get('content-length') || 0;
  const reader = r.body.getReader();
  const out = fs.createWriteStream(f);
  let got = 0, last = -1;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    out.write(Buffer.from(value));
    got += value.length;
    const p = total ? Math.floor(got * 100 / total) : 0;
    if (p !== last) { last = p; win.webContents.send('upd-p', p); }
  }
  await new Promise(res => out.end(res));
  if (askExit && askBox('خلص تنزيل التحديث. البرنامج لازم يسكّر ليتركّب.', ['ركّب هلق', 'بعدين، لما أطلع']) !== 0) { pendingUpd = f; return 'later'; }
  quitting = true;
  spawn(f, [], { detached: true, stdio: 'ignore' }).unref();
  setTimeout(() => app.quit(), 1500);
  return true;
  } finally { setTimeout(() => { updating = false; }, 3000); }
});

ipcMain.handle('printers', async () => {
  const l = await win.webContents.getPrintersAsync();
  return l.map(p => ({ name: p.name, isDefault: !!p.isDefault }));
});

// طباعة صورة الفاتورة بعرض الورق مباشرة بدون نافذة
ipcMain.handle('print', async (e, o) => {
  const w = o.widthMm || 80, pm = Math.min(w, o.printMm || (w === 58 ? 48 : 72)), off = Math.max(0, +o.offMm || 0);
  const h = o.hMm ? +o.hMm : Math.max(30, Math.ceil(pm * (o.ratio || 1.5)) + 4);
  const pw = new BrowserWindow({ show: false, webPreferences: { offscreen: false } });
  const html = `<!DOCTYPE html><html dir="ltr"><head><style>@page{size:${w}mm ${h}mm;margin:0}html,body{margin:0;padding:0}img{width:${pm}mm;display:block;margin-left:${off}mm;image-rendering:pixelated}</style></head><body><img src="${o.img}"></body></html>`;
  await pw.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  return await new Promise(res => {
    pw.webContents.print({
      silent: true, printBackground: true, deviceName: o.printer || '',
      margins: { marginType: 'none' }, pageSize: { width: w * 1000, height: h * 1000 }
    }, (ok, err) => { pw.close(); res({ ok, err: err || '' }); });
  });
});
// طباعة صفحات A4 (عقود، كشوفات، سندات) مع نافذة اختيار الطابعة تبع ويندوز
ipcMain.handle('print-pages', async (e, o) => {
  const dir = path.join(app.getPath('temp'), 'khansa-print'); fs.mkdirSync(dir, { recursive: true });
  const f = path.join(dir, 'p' + Date.now() + '.html');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>@page{size:A4;margin:0}html,body{margin:0;padding:0}img{width:210mm;height:296mm;display:block;page-break-after:always;object-fit:contain}img:last-child{page-break-after:auto}</style></head><body>${(o.imgs || []).map(s => `<img src="${s}">`).join('')}</body></html>`;
  fs.writeFileSync(f, html);
  const pw = new BrowserWindow({ show: false, parent: win });
  await pw.loadFile(f);
  return await new Promise(res => {
    pw.webContents.print({ silent: false, printBackground: true, margins: { marginType: 'none' }, pageSize: 'A4' },
      (ok, err) => { pw.close(); try { fs.unlinkSync(f); } catch (_) { } res({ ok, err: err || '' }); });
  });
});
// طباعة لصاقات كتيرة دفعة وحدة: كل لصاقة صفحة بقياسها
ipcMain.handle('print-labels', async (e, o) => {
  const w = +o.w || 50, h = +o.h || 30, dir = path.join(app.getPath('temp'), 'khansa-print'); fs.mkdirSync(dir, { recursive: true });
  const f = path.join(dir, 'l' + Date.now() + '.html');
  fs.writeFileSync(f, `<!DOCTYPE html><html><head><meta charset="utf-8"><style>@page{size:${w}mm ${h}mm;margin:0}html,body{margin:0;padding:0}img{width:${w}mm;height:${(h - 0.3).toFixed(1)}mm;display:block;page-break-after:always;image-rendering:pixelated}img:last-child{page-break-after:auto}</style></head><body>${(o.imgs || []).map(s => `<img src="${s}">`).join('')}</body></html>`);
  const pw = new BrowserWindow({ show: false });
  await pw.loadFile(f);
  return await new Promise(res => {
    pw.webContents.print({ silent: true, printBackground: true, deviceName: o.printer || '', margins: { marginType: 'none' }, pageSize: { width: Math.round(w * 1000), height: Math.round(h * 1000) } },
      (ok, err) => { pw.close(); try { fs.unlinkSync(f); } catch (_) { } res({ ok, err: err || '' }); });
  });
});
// حفظ ملف PDF بمجلد «الخنساء» بالمستندات وفتحه
ipcMain.handle('open-file', async (e, o) => {
  const dir = path.join(app.getPath('documents'), 'الخنساء'); fs.mkdirSync(dir, { recursive: true });
  const f = path.join(dir, String(o.name || 'ملف.pdf').replace(/[\\/:*?"<>|]+/g, '-'));
  fs.writeFileSync(f, Buffer.from(o.b64 || '', 'base64'));
  const r = o.open === false ? '' : await shell.openPath(f);
  return { ok: !r, path: f, err: r };
});
// مزامنة الموبايل عالواي فاي
ipcMain.handle('sync-start', async (e, o) => sync.start(o, (id, body) => { if (win && !win.isDestroyed()) win.webContents.send('sync-req', id, body); }));
ipcMain.handle('sync-stop', async () => { await sync.stop(); return true; });
ipcMain.handle('sync-info', async () => ({ on: sync.on(), ips: sync.ips() }));
ipcMain.on('sync-res', (e, id, r) => sync.reply(id, r));
// نهاية الملف: main.js
