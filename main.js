const { app, BrowserWindow, ipcMain, Menu, screen, globalShortcut, dialog, shell } = require('electron');
const https = require('https'), fs = require('fs'), os = require('os'), path = require('path');
const crypto = require('crypto'), selfsigned = require('selfsigned'), QR = require('qrcode');
const T = require('./textos');
const REPO = 'https://github.com/heliocarlitos/Bolha';
const ICON = path.join(__dirname, 'icon.png');
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns');

const PORT = 8443;
// proporção = largura / altura
const SHAPES = { circulo: 1, arredondado: 16 / 9, quadrado: 1, horizontal: 16 / 9, vertical: 9 / 16, hexagono: 1.1547 };
let bubble, setup, cfg, token, drag, seq = 0;
const waiting = new Map();
const file = n => path.join(app.getPath('userData'), n);
const save = () => fs.writeFileSync(file('config.json'), JSON.stringify(cfg));

function load() {
  cfg = { shape: 'circulo', size: 320, mirror: true, border: '#ffffff', zoom: 1, lang: 'pt', uizoom: 1 };
  try { Object.assign(cfg, JSON.parse(fs.readFileSync(file('config.json')))); } catch {}
  token = cfg.token = cfg.token || crypto.randomBytes(8).toString('hex');
  save();
}
function certificate() {
  try { return JSON.parse(fs.readFileSync(file('cert.json'))); } catch {}
  const p = selfsigned.generate([{ name: 'commonName', value: 'bolha' }], { days: 365, keySize: 2048, algorithm: 'sha256' });
  const c = { key: p.private, cert: p.cert };
  fs.writeFileSync(file('cert.json'), JSON.stringify(c));
  return c;
}

function serve(req, res) {
  const url = new URL(req.url, 'https://x');
  if (url.searchParams.get('t') !== token) { res.writeHead(403); return res.end('Leia o QR code novamente.'); }
  if (req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    const page = fs.readFileSync(path.join(__dirname, 'phone.html'), 'utf8');
    return res.end(page.replace('__T__', JSON.stringify(T[cfg.lang].phone)));
  }
  let body = '';
  req.on('data', d => { body += d; if (body.length > 1e5) req.destroy(); });
  req.on('end', () => {
    let offer;
    try { offer = JSON.parse(body); } catch { res.writeHead(400); return res.end(); }
    const id = ++seq;
    waiting.set(id, answer => { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(answer)); });
    bubble.webContents.send('offer', id, offer);
  });
}

function apply() {
  const ratio = SHAPES[cfg.shape];
  const w = Math.round(ratio >= 1 ? cfg.size : cfg.size * ratio);
  const h = Math.round(ratio >= 1 ? cfg.size / ratio : cfg.size);
  const b = bubble.getBounds();
  bubble.setBounds({ x: Math.round(b.x + (b.width - w) / 2), y: Math.round(b.y + (b.height - h) / 2), width: w, height: h });
  bubble.webContents.send('cfg', cfg);
  save();
}
const set = patch => { Object.assign(cfg, patch); apply(); };
const resize = f => set({ size: Math.round(Math.min(1600, Math.max(120, cfg.size * f))) });

async function sendState() {
  if (!setup) return;
  const nets = [];
  for (const [name, list] of Object.entries(os.networkInterfaces()))
    for (const i of list.filter(i => i.family === 'IPv4' && !i.internal)) {
      const url = `https://${i.address}:${PORT}/?t=${token}`;
      nets.push({ name, url, qr: await QR.toDataURL(url, { width: 440, margin: 2 }) });
    }
  setup?.webContents.send('state', { nets, lang: cfg.lang, version: app.getVersion() });
  setup?.webContents.setZoomFactor(cfg.uizoom);
}
function showSetup() {
  if (setup) return setup.show();
  setup = new BrowserWindow({ width: 720, height: 540, useContentSize: true, autoHideMenuBar: true, icon: ICON,
    webPreferences: { nodeIntegration: true, contextIsolation: false } });
  setup.loadFile('app.html');
  setup.on('closed', () => setup = null);
}

const newer = (a, b) => a.localeCompare(b, undefined, { numeric: true }) > 0;
async function checkUpdate(manual) {
  const t = T[cfg.lang].upd;
  try {
    const res = await fetch('https://api.github.com/repos/heliocarlitos/Bolha/releases/latest', { headers: { 'User-Agent': 'Bolha' }, signal: AbortSignal.timeout(8000) });
    if (!res.ok && res.status !== 404) throw new Error(res.status);
    const latest = res.ok ? (await res.json()).tag_name.replace(/^v/, '') : '';
    if (latest && newer(latest, app.getVersion())) {
      const { response } = await dialog.showMessageBox({ title: t.title, message: `${t.novo} ${latest}`, buttons: [t.get, t.later], cancelId: 1 });
      if (response === 0) shell.openExternal(REPO + '/releases/latest');
    } else if (manual) dialog.showMessageBox({ title: t.title, message: t.ok });
  } catch { if (manual) dialog.showMessageBox({ title: t.title, message: t.fail }); }
}

const zoom = d => set({ zoom: d ? Math.min(3, Math.max(1, cfg.zoom + d)) : 1 });
function menu() {
  const t = T[cfg.lang].menu;
  Menu.buildFromTemplate([
    { label: t.shape, submenu: Object.keys(SHAPES).map((k, i) => ({ label: T[cfg.lang].shapes[i], type: 'radio', checked: cfg.shape === k, click: () => set({ shape: k }) })) },
    { label: t.size, submenu: [200, 320, 500, 800].map((size, i) => ({ label: t.sizes[i], click: () => set({ size }) })) },
    { label: t.border, submenu: ['', '#ffffff', '#000000', '#2f80ed', '#ffc400'].map((border, i) => ({ label: t.borders[i], click: () => set({ border }) })) },
    { label: t.mirror, type: 'checkbox', checked: cfg.mirror, click: () => set({ mirror: !cfg.mirror }) },
    { label: t.zoomIn, click: () => zoom(0.2) }, { label: t.zoomOut, click: () => zoom(-0.2) }, { label: t.zoom0, click: () => zoom(0) },
    { type: 'separator' },
    { label: t.open, click: showSetup },
    { label: t.update, click: () => checkUpdate(true) },
    { label: t.quit, click: () => app.quit() }
  ]).popup({ window: bubble });
}

app.whenReady().then(() => {
  load();
  bubble = new BrowserWindow({ width: 320, height: 320, frame: false, transparent: true, resizable: false, hasShadow: false,
    alwaysOnTop: true, icon: ICON, maximizable: false, fullscreenable: false,
    webPreferences: { nodeIntegration: true, contextIsolation: false, backgroundThrottling: false } });
  bubble.setAlwaysOnTop(true, 'screen-saver');
  bubble.loadFile('bubble.html');
  bubble.webContents.on('did-finish-load', () => {
    apply();
    https.createServer(certificate(), serve)
      .on('error', e => { dialog.showErrorBox('Erro no servidor', e.message); app.quit(); })
      .listen(PORT, '0.0.0.0', () => { showSetup(); checkUpdate(false); });
  });
  bubble.on('closed', () => app.quit());

  ipcMain.on('answer', (_, id, a) => { waiting.get(id)?.(a); waiting.delete(id); });
  ipcMain.on('connected', () => setup?.close());
  ipcMain.on('menu', menu);
  ipcMain.on('resize', (_, f) => resize(f));
  ipcMain.on('zoom', (_, d) => zoom(d));
  ipcMain.on('ready', sendState);
  ipcMain.on('lang', (_, lang) => { set({ lang }); sendState(); });
  ipcMain.on('uizoom', (_, d) => { set({ uizoom: d ? Math.min(2, Math.max(0.7, cfg.uizoom + d)) : 1 }); setup?.webContents.setZoomFactor(cfg.uizoom); });
  ipcMain.on('update', () => checkUpdate(true));
  ipcMain.on('project', () => shell.openExternal(REPO));
  ipcMain.on('next', () => { const k = Object.keys(SHAPES); set({ shape: k[(k.indexOf(cfg.shape) + 1) % k.length] }); });
  ipcMain.on('drag', (_, on) => {
    clearInterval(drag);
    if (!on) return;
    const c = screen.getCursorScreenPoint(), b = bubble.getBounds();
    drag = setInterval(() => {
      const p = screen.getCursorScreenPoint();
      // largura e altura fixas evitam que a janela cresça com o zoom do Windows
      bubble.setBounds({ x: b.x + p.x - c.x, y: b.y + p.y - c.y, width: b.width, height: b.height });
    }, 10);
  });
  globalShortcut.register('Control+Alt+H', () => bubble.isVisible() ? bubble.hide() : bubble.showInactive());
});
app.on('will-quit', () => globalShortcut.unregisterAll());
