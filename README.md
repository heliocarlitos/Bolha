<a id="readme-top"></a>

<div align="center">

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

1. Abra o separador [Actions](https://github.com/heliocarlitos/Bolha/actions). É preciso ter sessão iniciada no GitHub.
2. Clique na execução mais recente com visto verde.
3. Em **Artifacts**, descarregue **Bolha**.
4. Extraia o zip e abra `Bolha.exe`.
5. Se surgir o aviso do Windows, clique em **Mais informações → Executar mesmo assim**.
6. Permita o acesso na firewall.

> [!NOTE]
> Os artefactos do GitHub expiram (por omissão, ao fim de 90 dias). Se já não existir, abra **Actions → Gerar exe → Run workflow**.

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
  "version": "1.0.0",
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
      "bubble.html",
      "phone.html",
      "package.json"
    ],
    "win": {
      "target": "portable"
    },
    "portable": {
      "artifactName": "Bolha.exe"
    }
  }
}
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
<div id="frame"><div id="inner"><video autoplay muted playsinline></video><div id="msg">À espera do telemóvel…<br>(passe o rato para ver os botões)</div><div id="bar"><button data-a="small" title="Diminuir">−</button><button data-a="big" title="Aumentar">+</button><button data-a="next" title="Mudar formato">◇</button><button data-a="menu" title="Opções">⋯</button></div></div></div>
<script>
const { ipcRenderer: ipc } = require('electron');
const frame = document.getElementById('frame'), video = document.querySelector('video'), msg = document.getElementById('msg');
let pc;
ipc.on('cfg', (_, c) => {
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
    else msg.textContent = 'Sem ligação. Verifique o telemóvel.';
  };
  await conn.setRemoteDescription(offer);
  await conn.setLocalDescription(await conn.createAnswer());
  if (conn.iceGatheringState !== 'complete')
    await new Promise(r => { conn.onicegatheringstatechange = () => conn.iceGatheringState === 'complete' && r(); setTimeout(r, 2000); });
  ipc.send('answer', id, conn.localDescription);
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
<nav><button id="start">Ligar câmara</button><button id="flip">Trocar câmara</button></nav>
<script>
const $ = s => document.querySelector(s), say = t => $('#status').textContent = t;
let facing = 'user', stream, pc, lock, busy, running;
async function connect() {
  if (busy) return;
  busy = running = true;
  try {
    pc?.close();
    stream?.getTracks().forEach(t => t.stop());
    say('A abrir a câmara…');
    stream = await navigator.mediaDevices.getUserMedia({ audio: false,
      video: { facingMode: facing, width: { ideal: 4096 }, height: { ideal: 2160 }, frameRate: { ideal: 30 } } });
    const track = stream.getVideoTracks()[0];
    $('video').srcObject = stream;
    const conn = pc = new RTCPeerConnection();
    const sender = conn.addTransceiver(track, { direction: 'sendonly', streams: [stream] });
    // H.264 usa o chip de vídeo do telemóvel: aguenta melhor alta resolução
    const codecs = RTCRtpSender.getCapabilities?.('video')?.codecs;
    if (codecs && sender.setCodecPreferences)
      sender.setCodecPreferences([...codecs].sort((a, b) => /h264/i.test(b.mimeType) - /h264/i.test(a.mimeType)));
    conn.onconnectionstatechange = () => {
      const s = track.getSettings();
      say(conn.connectionState === 'connected' ? `Ligado: ${s.width}×${s.height}. Deixe esta página aberta.` : 'Ligação: ' + conn.connectionState);
      if (conn.connectionState === 'failed') setTimeout(connect, 2000);
    };
    await conn.setLocalDescription(await conn.createOffer());
    if (conn.iceGatheringState !== 'complete')
      await new Promise(r => { conn.onicegatheringstatechange = () => conn.iceGatheringState === 'complete' && r(); setTimeout(r, 2000); });
    say('A ligar ao PC…');
    const res = await fetch('/offer' + location.search, { method: 'POST', body: JSON.stringify(conn.localDescription) });
    if (!res.ok) throw new Error('o PC recusou. Leia o QR code novamente');
    await conn.setRemoteDescription(await res.json());
    const p = sender.sender.getParameters();
    p.degradationPreference = 'maintain-resolution';
    if (p.encodings?.length) p.encodings[0].maxBitrate = 25e6;
    await sender.sender.setParameters(p).catch(() => {});
    lock = await navigator.wakeLock?.request('screen').catch(() => null);
  } catch (e) { say('Erro: ' + e.message); }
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
```

</details>

### Passo 10: publicar no GitHub

1. Crie um repositório chamado `Bolha`.
2. Use **Add file → Upload files** para enviar `main.js`, `bubble.html`, `phone.html`, `package.json` e `iniciar.bat`.
3. Use **Add file → Create new file**, escreva `.github/workflows/exe.yml` e cole o conteúdo.
4. Grave com **Commit changes**.
5. Acompanhe a geração em **Actions** e descarregue o artefacto quando aparecer o visto verde.

Também pode gerar o `.exe` no seu PC com `npm run exe`; o resultado fica na pasta `dist`.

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

O vídeo segue directamente pela rede local e o programa não o grava. O endereço do QR code contém uma chave secreta: **não o partilhe**. Use redes em que confia.

## Roadmap

- [x] Bolha flutuante com vários formatos
- [x] Geração do `.exe` portátil configurada
- [ ] Ícone próprio
- [ ] Capturas de ecrã e GIF de demonstração neste README
- [ ] Versões publicadas em **Releases**

## Como contribuir

1. Faça um *fork* do repositório.
2. Crie um ramo (`git checkout -b minha-melhoria`).
3. Grave as alterações (`git commit -m "Descreve a melhoria"`).
4. Envie o ramo (`git push origin minha-melhoria`).
5. Abra uma *Pull Request*.

## Licença

Ainda não foi escolhida uma licença, por isso não há autorização geral para reutilizar o código. Para escolher uma, veja [choosealicense.com](https://choosealicense.com/).

## Autor e agradecimentos

**Hélio Carlitos**: [@heliocarlitos](https://github.com/heliocarlitos)

Obrigado aos projectos Electron, `selfsigned`, `qrcode` e Shields.io.

<p align="right"><a href="#readme-top">↑ Ir ao topo</a></p>
