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
