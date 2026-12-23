<a id="readme-top"></a>

<div align="center">

<img src="icon.png" alt="Ícone da Bolha" width="120">

# Bolha

**A câmara do telemóvel numa bolha flutuante no ecrã do PC, para gravações de ecrã**

![Windows](https://img.shields.io/badge/Windows-0078D4?style=flat-square)
![Electron](https://img.shields.io/badge/Electron-47848F?style=flat-square&logo=electron&logoColor=white)
![WebRTC](https://img.shields.io/badge/WebRTC-333333?style=flat-square&logo=webrtc&logoColor=white)
![Gerar exe](https://img.shields.io/github/actions/workflow/status/heliocarlitos/Bolha/exe.yml?style=flat-square&label=Gerar%20exe)
![Último commit](https://img.shields.io/github/last-commit/heliocarlitos/Bolha?style=flat-square)

[Descarregar](#descarregar-e-instalar) · [Como usar](#utilização) · [Como fazer o projecto](#como-fazer-o-projecto-passo-a-passo) · [Reportar erro](https://github.com/heliocarlitos/Bolha/issues)

</div>

<details>
<summary><strong>Índice</strong></summary>

- [Sobre o projecto](#sobre-o-projecto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Como funciona](#como-funciona)
- [Descarregar e instalar](#descarregar-e-instalar)
- [Utilização](#utilização)
- [Como fazer o projecto passo a passo](#como-fazer-o-projecto-passo-a-passo)
- [Configuração](#configuração)
- [Estrutura do projecto](#estrutura-do-projecto)
- [Testes](#testes)
- [Problemas frequentes](#problemas-frequentes)
- [Segurança e privacidade](#segurança-e-privacidade)
- [Roadmap](#roadmap)
- [Como contribuir](#como-contribuir)
- [Licença](#licença)
- [Autor e agradecimentos](#autor-e-agradecimentos)

</details>

---

## Sobre o projecto

Quem grava o ecrã para aulas, tutoriais ou apresentações precisa muitas vezes de mostrar a própria imagem. A **Bolha** usa a câmara do telemóvel como câmara do PC, por **Wi-Fi** ou **cabo USB**, **sem instalar nenhuma aplicação no telemóvel**: basta o navegador.

## Funcionalidades

- :white_check_mark: Janela sem moldura, sempre por cima, que se arrasta para qualquer ponto do ecrã
- :white_check_mark: Seis formatos: círculo, rectângulo arredondado, quadrado, 16:9, vertical 9:16 e hexágono
- :white_check_mark: Tamanho ajustável, aproximação, espelho e cor da borda
- :white_check_mark: Pede a maior resolução ao telemóvel, normalmente até 4K
- :white_check_mark: Não capta áudio
- :white_check_mark: Português e inglês
- :white_check_mark: Aviso de nova versão ao abrir
- :white_check_mark: Zoom na bolha, na janela e na câmara (se o telemóvel permitir)
- :white_check_mark: Páginas de ajuda, definições, sobre, termos, privacidade e licença
- :white_check_mark: Câmara frontal ou traseira
- :white_check_mark: Lembra o formato, o tamanho, a borda, o espelho e a aproximação

## Tecnologias

| Tecnologia | Para que serve |
| :--- | :--- |
| [Electron](https://www.electronjs.org/) | Cria o programa do PC e a janela transparente |
| [Node.js](https://nodejs.org/) (`https`) | Servidor local que entrega a página ao telemóvel |
| WebRTC | Envia o vídeo do telemóvel para o PC |
| `selfsigned` | Cria o certificado HTTPS |
| `qrcode` | Desenha o QR code |
| GitHub Actions | Gera o `Bolha.exe` na nuvem |

## Como funciona

```mermaid
sequenceDiagram
    participant T as Telemóvel
    participant S as Servidor no PC
    participant B as Bolha
    T->>S: Lê o QR code e abre a página (HTTPS)
    T->>T: Abre a câmara, sem áudio
    T->>S: Envia a oferta WebRTC
    S->>B: Passa a oferta
    B->>S: Devolve a resposta
    S->>T: Entrega a resposta
    T->>B: Vídeo directo pela rede local
```

Os navegadores só libertam a câmara em páginas **HTTPS**. Por isso o PC cria o seu próprio certificado, e o telemóvel mostra um aviso na primeira vez.

## Descarregar e instalar

### Pré-requisitos

- PC com Windows
- Telemóvel com câmara e um navegador actual, como Chrome ou Safari
- PC e telemóvel na mesma rede local

### Passos

1. Abra [Releases](https://github.com/heliocarlitos/Bolha/releases/latest).
2. Descarregue `Bolha.exe`.
3. Feche qualquer versão antiga da Bolha.
4. Abra o novo ficheiro.
5. Se surgir o aviso do Windows, clique em **Mais informações → Executar mesmo assim**.
6. Permita o acesso na firewall.

## Utilização

### Ligar por Wi-Fi

1. Ligue o PC e o telemóvel à mesma rede.
2. Abra a Bolha: aparece a janela com o QR code.
3. Leia o código com a câmara do telemóvel.
4. No aviso de segurança, toque em **Avançadas → Continuar**.
5. Toque em **Ligar câmara** e autorize.

### Ligar por cabo USB

1. Ligue o cabo.
2. No telemóvel, active a **ancoragem USB** (partilha de Internet por USB).
3. Feche e volte a abrir a Bolha.
4. Escolha a rede do cabo, por baixo do QR code, e siga os passos do Wi-Fi a partir do 3.

> [!WARNING]
> Com ancoragem USB, o PC pode gastar os dados móveis do telemóvel.

### Controlos

| Acção | Como |
| :--- | :--- |
| Mover | Arrastar a bolha |
| Redimensionar | Roda do rato, ou botões **−** e **+** |
| Mudar formato | Duplo clique, ou botão **◇** |
| Aproximar | <kbd>Ctrl</kbd> + roda |
| Opções (borda, espelho, QR code, sair) | Botão direito, ou botão **⋯** |
| Esconder ou mostrar | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>H</kbd> |

Para gravar, escolha **ecrã inteiro** no programa de gravação. Deixe a página do telemóvel aberta, com o telemóvel a carregar, e tire o rato de cima da bolha para esconder os botões.

## Como fazer o projecto passo a passo

Esta secção permite recriar a Bolha do zero. O código de cada ficheiro está recolhido: clique para abrir e copiar.

### Passo 1: preparar as ferramentas

Para programar e testar no seu PC, instale o [Node.js LTS](https://nodejs.org/) e um editor, como o [VS Code](https://code.visualstudio.com/). Se só quiser gerar o `.exe` no GitHub, basta uma conta no GitHub.

### Passo 2: criar a pasta

```bash
mkdir Bolha
cd Bolha
```

### Passo 3: criar o `package.json`

Define o nome, as dependências, o comando `start` e a forma de gerar o `.exe` portátil.

<details>
<summary>Ver o código de <code>package.json</code></summary>

```json
{
  "name": "bolha",
  "version": "1.1.0",
  "main": "main.js",
  "scripts": {
    "start": "electron .",
    "exe": "electron-builder --win portable --publish never"
  },
  "dependencies": {
    "qrcode": "1.5.4",
    "selfsigned": "2.4.1"
  },
  "devDependencies": {
    "electron": "^38.0.0",
    "electron-builder": "26.0.12"
  },
  "build": {
    "appId": "local.bolha",
    "productName": "Bolha",
    "files": [
      "main.js",
      "app.html",
      "bubble.html",
      "phone.html",
      "textos.js",
      "icon.png",
      "LICENSE",
      "package.json"
    ],
    "win": {
      "target": "portable",
      "icon": "icon.png"
    },
    "portable": {
      "artifactName": "Bolha.exe"
    }
  },
  "author": "Hélio Carlitos António",
  "license": "MIT"
}
```

</details>

### Passo 3.1: textos e janela da aplicação

`textos.js` tem os textos em PT e EN; `app.html` é a janela com as páginas. Guarde também o `icon.png` e o `LICENSE` na pasta.

<details>
<summary>Ver o código de <code>textos.js</code></summary>

```js
// Todos os textos da aplicação, em português e inglês
const pt = {
  menu: { shape: 'Formato', size: 'Tamanho', sizes: ['Pequena', 'Média', 'Grande', 'Muito grande'], border: 'Borda', borders: ['Sem borda', 'Branca', 'Preta', 'Azul', 'Amarela'],
    mirror: 'Espelhar imagem', zoomIn: 'Aproximar', zoomOut: 'Afastar', zoom0: 'Zoom normal', open: 'Abrir a Bolha', update: 'Procurar actualizações', quit: 'Sair' },
  shapes: ['Círculo', 'Retângulo arredondado', 'Quadrado', 'Retângulo 16:9', 'Vertical 9:16', 'Hexágono'],
  upd: { title: 'Actualização', novo: 'Há uma nova versão da Bolha:', get: 'Descarregar', later: 'Mais tarde', ok: 'Já tem a versão mais recente.', fail: 'Não foi possível verificar. Confirme a Internet.' },
  bubble: { wait: 'À espera do telemóvel…', lost: 'Sem ligação. Verifique o telemóvel.' },
  phone: { start: 'Ligar câmara', flip: 'Trocar câmara', tap: 'Toque em “Ligar câmara”.', opening: 'A abrir a câmara…', linking: 'A ligar ao PC…', on: 'Ligado', keep: 'Deixe esta página aberta.', state: 'Ligação', error: 'Erro', refused: 'o PC recusou. Leia o QR code novamente' },
  tabs: ['Ligar', 'Como usar', 'Definições', 'Sobre', 'Termos', 'Privacidade', 'Licença'],
  ui: { lang: 'Idioma', zoom: 'Zoom desta janela', project: 'Ver o projecto no GitHub', version: 'Versão', nonet: 'Sem rede. Ligue o Wi-Fi ou a ancoragem USB e reabra esta janela.' },
  pages: [
    ['Ponha o telemóvel e o PC na mesma rede Wi-Fi, ou use cabo com ancoragem USB.', 'Leia o QR code com a câmara do telemóvel.', 'No aviso de segurança, toque em Avançadas e depois em Continuar.', 'Toque em Ligar câmara.'],
    ['Arraste a bolha para a mover.', 'Roda do rato: tamanho. Ctrl + roda: zoom da câmara.', 'Duplo clique: mudar o formato.', 'Botão direito: opções. Ctrl + Alt + H: esconder ou mostrar.', 'Na gravação, escolha o ecrã inteiro.'],
    [], ['A Bolha mostra a câmara do telemóvel numa bolha flutuante no PC, para gravações de ecrã, sem instalar aplicações no telemóvel e sem captar áudio.', 'Autor: Hélio Carlitos António.'],
    ['A Bolha é gratuita e distribuída sob a licença MIT, “tal como está”, sem garantias.', 'Use-a apenas para filmar com o consentimento das pessoas que aparecem.', 'É responsável pelo que grava e partilha.'],
    ['O vídeo vai directamente do telemóvel para o PC pela rede local. A Bolha não o grava nem o envia ao autor.', 'Não há contas, publicidade nem estatísticas de uso.', 'As preferências, a chave e o certificado ficam apenas no seu PC.', 'Ao abrir, a Bolha consulta o GitHub para procurar actualizações; o GitHub recebe o seu endereço IP.']
  ]
};
const en = {
  menu: { shape: 'Shape', size: 'Size', sizes: ['Small', 'Medium', 'Large', 'Extra large'], border: 'Border', borders: ['No border', 'White', 'Black', 'Blue', 'Yellow'],
    mirror: 'Mirror image', zoomIn: 'Zoom in', zoomOut: 'Zoom out', zoom0: 'Reset zoom', open: 'Open Bolha', update: 'Check for updates', quit: 'Quit' },
  shapes: ['Circle', 'Rounded rectangle', 'Square', '16:9 rectangle', 'Vertical 9:16', 'Hexagon'],
  upd: { title: 'Update', novo: 'A new version of Bolha is available:', get: 'Download', later: 'Later', ok: 'You have the latest version.', fail: 'Could not check. Check your Internet connection.' },
  bubble: { wait: 'Waiting for the phone…', lost: 'No connection. Check your phone.' },
  phone: { start: 'Start camera', flip: 'Switch camera', tap: 'Tap “Start camera”.', opening: 'Opening camera…', linking: 'Connecting to PC…', on: 'Connected', keep: 'Keep this page open.', state: 'Connection', error: 'Error', refused: 'the PC refused. Scan the QR code again' },
  tabs: ['Connect', 'How to use', 'Settings', 'About', 'Terms', 'Privacy', 'License'],
  ui: { lang: 'Language', zoom: 'Zoom of this window', project: 'View the project on GitHub', version: 'Version', nonet: 'No network. Turn on Wi-Fi or USB tethering and reopen this window.' },
  pages: [
    ['Put the phone and PC on the same Wi-Fi network, or use a cable with USB tethering.', 'Scan the QR code with your phone camera.', 'On the security warning, tap Advanced, then Proceed.', 'Tap Start camera.'],
    ['Drag the bubble to move it.', 'Mouse wheel: size. Ctrl + wheel: camera zoom.', 'Double click: change shape.', 'Right click: options. Ctrl + Alt + H: hide or show.', 'When recording, capture the whole screen.'],
    [], ['Bolha shows your phone camera in a floating bubble on the PC, for screen recordings, with no phone app and no audio.', 'Author: Hélio Carlitos António.'],
    ['Bolha is free and distributed under the MIT license, “as is”, without warranty.', 'Only film people who have consented.', 'You are responsible for what you record and share.'],
    ['Video goes directly from the phone to the PC over the local network. Bolha does not record it or send it to the author.', 'There are no accounts, ads or usage analytics.', 'Preferences, key and certificate stay on your PC.', 'On startup Bolha asks GitHub for updates; GitHub receives your IP address.']
  ]
};
module.exports = { pt, en };
```

</details>

<details>
<summary>Ver o código de <code>app.html</code></summary>

```html
<!doctype html>
<meta charset="utf-8"><title>Bolha</title>
<style>
  body{margin:0;font:15px/1.5 system-ui;background:#0f2233;color:#eef6f5}
  nav{display:flex;flex-wrap:wrap;gap:6px;padding:14px 18px;border-bottom:1px solid #5ee0c144}
  button{font:14px system-ui;padding:7px 13px;border-radius:20px;border:1px solid #5ee0c1;background:none;color:inherit;cursor:pointer}
  button.on{background:#5ee0c1;color:#0f2233}
  main{padding:18px 26px}li,p{margin:0 0 10px}pre{white-space:pre-wrap;font-size:12px}
  .qr{float:left;margin:0 24px 12px 0;width:230px;word-break:break-all;font-size:12px}.qr img{width:230px;border-radius:20px;display:block;margin-bottom:8px}
  .logo{width:80px}
</style>
<nav></nav><main></main>
<script>
const { ipcRenderer: ipc } = require('electron'), fs = require('fs'), path = require('path'), T = require('./textos');
let s, tab = 0, net = 0;
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const btn = (text, onclick, on) => el('button', { textContent: text, onclick, className: on ? 'on' : '' });
function draw() {
  const t = T[s.lang], main = document.querySelector('main');
  document.querySelector('nav').replaceChildren(...t.tabs.map((n, i) => btn(n, () => { tab = i; draw(); }, i === tab)));
  const list = (t.pages[tab] || []).map(x => el(tab < 2 ? 'li' : 'p', { textContent: x }));
  const body = tab < 2 ? [el('ol', {}, ...list)] : list;
  if (tab === 0) {
    const n = s.nets[net];
    body.unshift(el('div', { className: 'qr' }, ...(n ? [el('img', { src: n.qr, alt: 'QR code' }), n.url, el('br'), ...s.nets.map((x, i) => btn(x.name, () => { net = i; draw(); }, i === net))] : [t.ui.nonet])));
  }
  if (tab === 2) body.push(
    el('p', {}, t.ui.lang + ': ', ...['pt', 'en'].map(l => btn(l.toUpperCase(), () => ipc.send('lang', l), l === s.lang))),
    el('p', {}, t.ui.zoom + ': ', btn('−', () => ipc.send('uizoom', -0.1)), btn('100%', () => ipc.send('uizoom', 0)), btn('+', () => ipc.send('uizoom', 0.1))),
    el('p', {}, btn(t.menu.update, () => ipc.send('update'))));
  if (tab === 3) {
    body.unshift(el('img', { src: 'icon.png', className: 'logo', alt: 'Bolha' }), el('h2', { textContent: `Bolha · ${t.ui.version} ${s.version}` }));
    body.push(btn(t.ui.project, () => ipc.send('project')));
  }
  if (tab === 6) body.push(el('pre', { textContent: fs.readFileSync(path.join(__dirname, 'LICENSE'), 'utf8') }));
  main.replaceChildren(...body);
}
ipc.on('state', (_, state) => { s = state; draw(); });
ipc.send('ready');
</script>
```

</details>

### Passo 4: criar o programa principal, `main.js`

É o cérebro da Bolha. Faz, por esta ordem:

1. Carrega as definições e cria uma chave secreta.
2. Cria a janela transparente, sem moldura e sempre por cima.
3. Cria o certificado e inicia o servidor HTTPS na porta `8443`.
4. Mostra o QR code com o endereço de cada rede do PC.
5. Passa a oferta do telemóvel à bolha e devolve a resposta.
6. Trata do menu, do arrastamento, do tamanho e do atalho de teclado.

<details>
<summary>Ver o código de <code>main.js</code></summary>

```js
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
```

</details>

### Passo 5: criar a bolha, `bubble.html`

Mostra o vídeo, recorta o formato com CSS (`border-radius` e `clip-path`), desenha os botões e responde à oferta WebRTC.

<details>
<summary>Ver o código de <code>bubble.html</code></summary>

```html
<!doctype html>
<meta charset="utf-8">
<style>
  html,body{margin:0;height:100%;background:transparent;overflow:hidden;user-select:none}
  #frame,#inner{width:100%;height:100%;box-sizing:border-box;overflow:hidden}
  #frame{cursor:move}
  #inner{position:relative;background:#10243a}
  video{width:100%;height:100%;object-fit:cover;pointer-events:none}
  #msg{position:absolute;inset:0;display:grid;place-items:center;text-align:center;color:#fff;font:14px system-ui;padding:12%}
  #msg[hidden]{display:none}
  #bar{position:absolute;left:50%;bottom:8%;transform:translateX(-50%);display:flex;gap:2px;padding:3px;border-radius:20px;background:#0f2233d9;opacity:0;pointer-events:none;transition:opacity .15s}
  #frame:hover #bar{opacity:1;pointer-events:auto}
  #bar button{width:26px;height:26px;border:0;border-radius:50%;background:none;color:#fff;font:17px/1 system-ui;cursor:pointer}
  #bar button:hover{background:#5ee0c1;color:#0f2233}
  .circulo,.circulo #inner{border-radius:50%}
  .arredondado{border-radius:28px}.arredondado #inner{border-radius:23px}
  .hexagono,.hexagono #inner{clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)}
</style>
<div id="frame"><div id="inner"><video autoplay muted playsinline></video><div id="msg"></div><div id="bar"><button data-a="small">−</button><button data-a="big">+</button><button data-a="next">◇</button><button data-a="menu">⋯</button></div></div></div>
<script>
const { ipcRenderer: ipc } = require('electron');
const frame = document.getElementById('frame'), video = document.querySelector('video'), msg = document.getElementById('msg');
let pc, t = require('./textos').pt.bubble, state = 'wait';
ipc.on('cfg', (_, c) => {
  t = require('./textos')[c.lang || 'pt'].bubble;
  msg.textContent = t[state];
  frame.className = c.shape;
  frame.style.background = c.border || 'transparent';
  frame.style.padding = c.border ? '5px' : '0';
  video.style.transform = `scale(${c.zoom * (c.mirror ? -1 : 1)}, ${c.zoom})`;
});
ipc.on('offer', async (_, id, offer) => {
  pc?.close();
  const conn = pc = new RTCPeerConnection();
  conn.ontrack = e => video.srcObject = e.streams[0];
  conn.onconnectionstatechange = () => {
    const ok = conn.connectionState === 'connected';
    msg.hidden = ok;
    if (ok) ipc.send('connected');
    else msg.textContent = t[state = 'lost'];
  };
  await conn.setRemoteDescription(offer);
  await conn.setLocalDescription(await conn.createAnswer());
  if (conn.iceGatheringState !== 'complete')
    await new Promise(r => { conn.onicegatheringstatechange = () => conn.iceGatheringState === 'complete' && r(); setTimeout(r, 2000); });
  const { type, sdp } = conn.localDescription;
  ipc.send('answer', id, { type, sdp }); // o IPC não copia o objecto original
});
frame.onpointerdown = e => { if (e.button === 0) { frame.setPointerCapture(e.pointerId); ipc.send('drag', true); } };
frame.onpointerup = frame.onlostpointercapture = () => ipc.send('drag', false);
frame.ondblclick = () => ipc.send('next');
oncontextmenu = e => { e.preventDefault(); ipc.send('menu'); };
onwheel = e => e.ctrlKey ? ipc.send('zoom', e.deltaY < 0 ? 0.1 : -0.1) : ipc.send('resize', e.deltaY < 0 ? 1.08 : 1 / 1.08);
const bar = document.getElementById('bar');
bar.onpointerdown = bar.ondblclick = e => e.stopPropagation();
bar.onclick = e => {
  const a = e.target.dataset.a;
  if (a === 'next' || a === 'menu') ipc.send(a);
  else if (a) ipc.send('resize', a === 'big' ? 1.15 : 1 / 1.15);
};
</script>
```

</details>

### Passo 6: criar a página do telemóvel, `phone.html`

Pede a câmara com `audio: false` e resolução ideal alta, dá preferência ao codec H.264, envia a oferta ao PC e tenta manter o ecrã ligado.

<details>
<summary>Ver o código de <code>phone.html</code></summary>

```html
<!doctype html>
<html lang="pt">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Bolha</title>
<style>
  body{margin:0;height:100dvh;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;padding:16px;background:#0f2233;color:#eef6f5;font:16px system-ui;text-align:center}
  h1{margin:0;font-size:24px}
  video{flex:1;min-height:0;width:100%;object-fit:contain;border-radius:28px;background:#081520}
  p{margin:0;min-height:2.6em}
  nav{display:flex;gap:10px}
  button{flex:1;font:600 17px system-ui;padding:16px;border-radius:40px;border:2px solid #5ee0c1;background:none;color:inherit}
  #start{background:#5ee0c1;color:#0f2233}
</style>
<h1>Bolha</h1>
<video autoplay muted playsinline></video>
<p id="status" role="status">Toque em “Ligar câmara”.</p>
<label id="zoombox" hidden>Zoom <input id="zoom" type="range" style="width:75%"></label>
<nav><button id="start">Ligar câmara</button><button id="flip">Trocar câmara</button></nav>
<script>
const $ = s => document.querySelector(s), say = t => $('#status').textContent = t;
const T = __T__;
$('#start').textContent = T.start; $('#flip').textContent = T.flip; $('#status').textContent = T.tap;
let facing = 'user', stream, pc, lock, busy, running;
async function connect() {
  if (busy) return;
  busy = running = true;
  try {
    pc?.close();
    stream?.getTracks().forEach(t => t.stop());
    say(T.opening);
    stream = await navigator.mediaDevices.getUserMedia({ audio: false,
      video: { facingMode: facing, width: { ideal: 4096 }, height: { ideal: 2160 }, frameRate: { ideal: 30 } } });
    const track = stream.getVideoTracks()[0];
    $('video').srcObject = stream;
    // zoom da própria câmara, quando o telemóvel o permite
    const z = track.getCapabilities?.().zoom;
    $('#zoombox').hidden = !z;
    if (z) Object.assign($('#zoom'), { min: z.min, max: z.max, step: z.step || 0.1, value: track.getSettings().zoom || z.min,
      oninput: e => track.applyConstraints({ advanced: [{ zoom: +e.target.value }] }).catch(() => {}) });
    const conn = pc = new RTCPeerConnection();
    const sender = conn.addTransceiver(track, { direction: 'sendonly', streams: [stream] });
    // H.264 usa o chip de vídeo do telemóvel: aguenta melhor alta resolução
    const codecs = RTCRtpSender.getCapabilities?.('video')?.codecs;
    if (codecs && sender.setCodecPreferences)
      sender.setCodecPreferences([...codecs].sort((a, b) => /h264/i.test(b.mimeType) - /h264/i.test(a.mimeType)));
    conn.onconnectionstatechange = () => {
      const s = track.getSettings();
      say(conn.connectionState === 'connected' ? `${T.on}: ${s.width}×${s.height}. ${T.keep}` : `${T.state}: ${conn.connectionState}`);
      if (conn.connectionState === 'failed') setTimeout(connect, 2000);
    };
    await conn.setLocalDescription(await conn.createOffer());
    if (conn.iceGatheringState !== 'complete')
      await new Promise(r => { conn.onicegatheringstatechange = () => conn.iceGatheringState === 'complete' && r(); setTimeout(r, 2000); });
    say(T.linking);
    const res = await fetch('/offer' + location.search, { method: 'POST', body: JSON.stringify(conn.localDescription) });
    if (!res.ok) throw new Error(T.refused);
    await conn.setRemoteDescription(await res.json());
    const p = sender.sender.getParameters();
    p.degradationPreference = 'maintain-resolution';
    if (p.encodings?.length) p.encodings[0].maxBitrate = 25e6;
    await sender.sender.setParameters(p).catch(() => {});
    lock = await navigator.wakeLock?.request('screen').catch(() => null);
  } catch (e) { say(`${T.error}: ${e.message}`); }
  finally { busy = false; }
}
$('#start').onclick = connect;
$('#flip').onclick = () => { facing = facing === 'user' ? 'environment' : 'user'; connect(); };
document.onvisibilitychange = () => { if (running && !document.hidden) connect(); };
</script>
```

</details>

### Passo 7: criar o `iniciar.bat`

Atalho opcional para correr o projecto no Windows sem escrever comandos.

<details>
<summary>Ver o código de <code>iniciar.bat</code></summary>

```bat
@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (echo Instale primeiro o Node.js LTS: https://nodejs.org & pause & exit /b)
if not exist node_modules\electron\dist call npm install || (pause & exit /b)
call npm start
if errorlevel 1 pause
```

</details>

### Passo 8: testar no PC

```bash
npm install
npm start
```

Confirme que aparecem a bolha e o QR code, ligue o telemóvel e experimente todos os controlos.

### Passo 9: criar o fluxo que gera o `.exe`

Crie o ficheiro `.github/workflows/exe.yml`. Ele manda um computador Windows do GitHub instalar as dependências, gerar o programa e guardá-lo.

<details>
<summary>Ver o código de <code>.github/workflows/exe.yml</code></summary>

```yaml
name: Gerar exe
on: [push, workflow_dispatch]
permissions:
  contents: write
jobs:
  exe:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm install
      - run: npm run exe
      - uses: actions/upload-artifact@v4
        with:
          name: Bolha
          path: dist/Bolha.exe
      - name: Publicar versão
        shell: bash
        env:
          GH_TOKEN: ${{ github.token }}
        run: |
          V=v$(node -p "require('./package.json').version")
          gh release view "$V" >/dev/null 2>&1 || gh release create "$V" dist/Bolha.exe --title "Bolha $V" --generate-notes
```

</details>

### Passo 10: publicar no GitHub

1. Crie um repositório chamado `Bolha`.
2. Use **Add file → Upload files** para enviar `main.js`, `bubble.html`, `phone.html`, `package.json` `iniciar.bat`, `app.html`, `textos.js`, `icon.png` e `LICENSE`.
3. Use **Add file → Create new file**, escreva `.github/workflows/exe.yml` e cole o conteúdo.
4. Grave com **Commit changes**.
5. Acompanhe a geração em **Actions** e descarregue o artefacto quando aparecer o visto verde.

Também pode gerar o `.exe` no seu PC com `npm run exe`; o resultado fica na pasta `dist`.

### Publicar uma nova versão

Aumente `version` no `package.json` (por exemplo, `1.2.0`) e envie as alterações. O fluxo cria a versão em **Releases**, e quem abrir uma versão antiga recebe o aviso.

## Configuração

| O que mudar | Onde | Valor actual |
| :--- | :--- | :--- |
| Porta do servidor | `PORT` em `main.js` | `8443` |
| Formatos | `SHAPES` em `main.js` e o CSS de `bubble.html` | 6 formatos |
| Tamanhos do menu | função `menu` em `main.js` | 200, 320, 500, 800 |
| Resolução pedida | `getUserMedia` em `phone.html` | 4096 × 2160 |
| Limite de débito | `maxBitrate` em `phone.html` | 25 Mbps |

As preferências, a chave e o certificado ficam na pasta de dados do programa, dentro de `%APPDATA%`.

## Estrutura do projecto

```
Bolha/
├── .github/workflows/exe.yml   # gera o .exe
├── app.html                    # janela com as páginas
├── textos.js                   # textos PT e EN
├── icon.png                    # ícone
├── LICENSE                     # licença MIT
├── main.js                     # programa principal e servidor
├── bubble.html                 # a bolha no PC
├── phone.html                  # página do telemóvel
├── package.json                # dependências e comandos
├── iniciar.bat                 # arranque em modo de desenvolvimento
└── README.md
```

## Testes

Não há testes automáticos no repositório. Antes de publicar uma versão, verifique:

- [ ] O QR code abre a página no telemóvel
- [ ] O vídeo aparece na bolha, por Wi-Fi e por cabo
- [ ] Mover, redimensionar, mudar formato e menu funcionam
- [ ] A bolha aparece na gravação do ecrã inteiro

## Problemas frequentes

| Problema | Solução |
| :--- | :--- |
| A página não abre no telemóvel | Confirme a mesma rede, permita a Bolha na firewall e experimente outra rede da lista |
| "O PC recusou" | Leia novamente o QR code |
| A bolha não aparece na gravação | Grave o ecrã inteiro, não uma janela |
| Imagem lenta ou aos saltos | Aproxime-se do router ou use o cabo |
| O vídeo parou | Volte à página no telemóvel e toque em **Ligar câmara** |
| Erro no servidor ao abrir | Feche outra Bolha aberta ou o programa que usa a porta `8443` |
| X vermelho em Actions | Abra a execução, depois o passo que falhou, e leia a mensagem |

## Segurança e privacidade

O vídeo segue directamente pela rede local e o programa não o grava. Ao abrir, consulta o GitHub para procurar actualizações. Não há contas, publicidade nem estatísticas de uso. O endereço do QR code contém uma chave secreta: **não o partilhe**. Use redes em que confia.

## Roadmap

- [x] Bolha flutuante com vários formatos
- [x] Geração do `.exe` portátil configurada
- [x] Ícone próprio
- [ ] Capturas de ecrã e GIF de demonstração neste README
- [x] Publicação em **Releases** configurada

## Como contribuir

1. Faça um *fork* do repositório.
2. Crie um ramo (`git checkout -b minha-melhoria`).
3. Grave as alterações (`git commit -m "Descreve a melhoria"`).
4. Envie o ramo (`git push origin minha-melhoria`).
5. Abra uma *Pull Request*.

## Licença

Distribuído sob a licença MIT. Veja o ficheiro [LICENSE](./LICENSE).

## Autor e agradecimentos

**Hélio Carlitos António**: [@heliocarlitos](https://github.com/heliocarlitos)

Obrigado aos projectos Electron, `selfsigned`, `qrcode` e Shields.io.

<p align="right"><a href="#readme-top">↑ Ir ao topo</a></p>
