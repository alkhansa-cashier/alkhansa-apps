const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('khDesktop', {
  printers: () => ipcRenderer.invoke('printers'),
  print: (o) => ipcRenderer.invoke('print', o),
  printPages: (o) => ipcRenderer.invoke('print-pages', o),
  printLabels: (o) => ipcRenderer.invoke('print-labels', o),
  openFile: (o) => ipcRenderer.invoke('open-file', o),
  exitBk: (v) => ipcRenderer.invoke('exit-bk', v),
  askExit: (v) => ipcRenderer.invoke('ask-exit', v),
  update: (u) => ipcRenderer.invoke('update', u),
  onUpd: (cb) => { ipcRenderer.removeAllListeners('upd-p'); ipcRenderer.on('upd-p', (e, p) => cb(p)); },
  syncStart: (o) => ipcRenderer.invoke('sync-start', o),
  syncStop: () => ipcRenderer.invoke('sync-stop'),
  syncInfo: () => ipcRenderer.invoke('sync-info'),
  onSync: (cb) => { ipcRenderer.removeAllListeners('sync-req'); ipcRenderer.on('sync-req', async (e, id, body) => { let r; try { r = await cb(body); } catch (err) { r = { code: 500, body: JSON.stringify({ ok: 0, err: String(err) }) }; } ipcRenderer.send('sync-res', id, r); }); }
});
// نهاية الملف: preload.js
