const { app, BrowserWindow, ipcMain, Menu, screen, globalShortcut, dialog } = require('electron');
const https = require('https'), fs = require('fs'), os = require('os'), path = require('path');
const crypto = require('crypto'), selfsigned = require('selfsigned'), QR = require('qrcode');
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns');

const PORT = 8443;
// proporção = largura / altura
const SHAPES = { circulo: ['Círculo', 1], arredondado: ['Retângulo arredondado', 16 / 9], quadrado: ['Quadrado', 1],
  horizontal: ['Retângulo 16:9', 16 / 9], vertical: ['Vertical 9:16', 9 / 16], hexagono: ['Hexágono', 1.1547] };
let bubble, setup, cfg, token, drag, seq = 0;
const waiting = new Map();
const file = n => path.join(app.getPath('userData'), n);
const save = () => fs.writeFileSync(file('config.json'), JSON.stringify(cfg));

function load() {
  cfg = { shape: 'circulo', size: 320, mirror: true, border: '#ffffff', zoom: 1 };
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
    return res.end(fs.readFileSync(path.join(__dirname, 'phone.html')));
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
  const ratio = SHAPES[cfg.shape][1];
  const w = Math.round(ratio >= 1 ? cfg.size : cfg.size * ratio);
  const h = Math.round(ratio >= 1 ? cfg.size / ratio : cfg.size);
  const b = bubble.getBounds();
  bubble.setBounds({ x: Math.round(b.x + (b.width - w) / 2), y: Math.round(b.y + (b.height - h) / 2), width: w, height: h });
  bubble.webContents.send('cfg', cfg);
  save();
}
const set = patch => { Object.assign(cfg, patch); apply(); };
const resize = f => set({ size: Math.round(Math.min(1600, Math.max(120, cfg.size * f))) });

async function showSetup() {
  if (setup) return setup.show();
  const ips = Object.entries(os.networkInterfaces()).flatMap(([name, list]) =>
    list.filter(i => i.family === 'IPv4' && !i.internal).map(i => ({ name, ip: i.address })));
  const nets = [];
  for (const { name, ip } of ips) {
    const url = `https://${ip}:${PORT}/?t=${token}`;
    nets.push({ name: name.replace(/[<>&"]/g, ''), url, qr: await QR.toDataURL(url, { width: 440, margin: 2 }) });
  }
  const html = `<meta charset="utf-8"><title>Bolha</title><style>
  body{margin:0;font:15px/1.5 system-ui;background:#0f2233;color:#eef6f5;display:flex;gap:28px;padding:28px}
  h1{margin:0 0 12px;font-size:34px}ol{padding-left:20px}li{margin-bottom:10px}
  img{width:230px;height:230px;border-radius:24px;display:block}
  button{font:13px system-ui;margin:10px 6px 0 0;padding:7px 12px;border-radius:20px;border:1px solid #5ee0c1;background:none;color:inherit;cursor:pointer}
  button.on{background:#5ee0c1;color:#0f2233}small{display:block;margin-top:8px;width:230px;word-break:break-all;opacity:.7}</style>
  <div><img id="qr" alt="QR code"><div id="tabs"></div><small id="url"></small></div>
  <div><h1>Bolha</h1><ol><li>Ponha o telemóvel e o PC na mesma rede Wi-Fi, ou use cabo com ancoragem USB.</li>
  <li>Leia o QR code com a câmara do telemóvel.</li><li>No aviso de segurança, toque em Avançadas e depois em Continuar.</li>
  <li>Toque em Ligar câmara.</li></ol></div>
  <script>const nets=${JSON.stringify(nets)};
  function pick(i){qr.src=nets[i].qr;url.textContent=nets[i].url;[...tabs.children].forEach((b,j)=>b.className=i===j?'on':'')}
  nets.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n.name;b.onclick=()=>pick(i);tabs.append(b)});
  if(nets.length)pick(0);else url.textContent='Sem rede. Ligue o Wi-Fi ou a ancoragem USB e reabra a Bolha.';</script>`;
  setup = new BrowserWindow({ width: 660, height: 420, useContentSize: true, autoHideMenuBar: true });
  setup.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  setup.on('closed', () => setup = null);
}

function menu() {
  Menu.buildFromTemplate([
    { label: 'Formato', submenu: Object.entries(SHAPES).map(([k, [label]]) => ({ label, type: 'radio', checked: cfg.shape === k, click: () => set({ shape: k }) })) },
    { label: 'Tamanho', submenu: [['Pequena', 200], ['Média', 320], ['Grande', 500], ['Muito grande', 800]].map(([label, size]) => ({ label, click: () => set({ size }) })) },
    { label: 'Borda', submenu: [['Sem borda', ''], ['Branca', '#ffffff'], ['Preta', '#000000'], ['Azul', '#2f80ed'], ['Amarela', '#ffc400']].map(([label, border]) => ({ label, click: () => set({ border }) })) },
    { label: 'Espelhar imagem', type: 'checkbox', checked: cfg.mirror, click: () => set({ mirror: !cfg.mirror }) },
    { label: 'Mostrar QR code', click: showSetup },
    { type: 'separator' },
    { label: 'Sair', click: () => app.quit() }
  ]).popup({ window: bubble });
}

app.whenReady().then(() => {
  load();
  bubble = new BrowserWindow({ width: 320, height: 320, frame: false, transparent: true, resizable: false, hasShadow: false,
    alwaysOnTop: true, maximizable: false, fullscreenable: false,
    webPreferences: { nodeIntegration: true, contextIsolation: false, backgroundThrottling: false } });
  bubble.setAlwaysOnTop(true, 'screen-saver');
  bubble.loadFile('bubble.html');
  bubble.webContents.on('did-finish-load', () => {
    apply();
    https.createServer(certificate(), serve)
      .on('error', e => { dialog.showErrorBox('Erro no servidor', e.message); app.quit(); })
      .listen(PORT, '0.0.0.0', showSetup);
  });
  bubble.on('closed', () => app.quit());

  ipcMain.on('answer', (_, id, a) => { waiting.get(id)?.(a); waiting.delete(id); });
  ipcMain.on('connected', () => setup?.close());
  ipcMain.on('menu', menu);
  ipcMain.on('resize', (_, f) => resize(f));
  ipcMain.on('zoom', (_, d) => set({ zoom: Math.min(3, Math.max(1, cfg.zoom + d)) }));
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
