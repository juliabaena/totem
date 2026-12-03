/* Painel de uma marca em uma rede: só a pilha de posts (passa sozinha) e o QR code.
   Cada pasta (ex.: sindusfarma/instagram/) define window.MARCA e window.REDE e usa este arquivo.
   Os posts e as cores vêm do conteudo.js. */
// carrega primeiro o fotos.js (fotos leves geradas pelo atualizar-fotos.ps1) e depois monta a página
(function(){
  var arquivos = ['fotos.js', 'cartao-linkedin.js'], faltam = arquivos.length;
  arquivos.forEach(function(a){
    var s = document.createElement('script');
    s.src = (window.BASE || '../../') + a + '?v=' + Date.now();
    s.onload = s.onerror = function(){ if (--faltam === 0) iniciar(); };
    document.head.appendChild(s);
  });
})();

function iniciar(){
  var T = window.TOTEM, FOTOS = window.FOTOS || {}, $ = function(id){ return document.getElementById(id); };
  var BASE = window.BASE || '../../';
  var REDE = window.REDE;
  var NOME = { instagram:'Instagram', linkedin:'LinkedIn', materiais:'' };
  var marca = T.marcas.filter(function(m){ return m.id === window.MARCA; })[0];
  var conta = marca && marca[REDE];
  if (!conta){ document.body.textContent = 'Não encontrei ' + window.MARCA + ' / ' + REDE + ' no conteudo.js'; return; }
  var PASSAR = (conta.passarEm || T.painelPassarEm || 4) * 1000;   // tempo de cada post na tela
  function caminho(u){ return /^(https?:)?\/\//.test(u) ? u : BASE + u; }

  // identidade da marca
  var st = document.documentElement.style;
  st.setProperty('--fundo', marca.fundo); st.setProperty('--cor', marca.cor);
  st.setProperty('--destaque', marca.destaque); st.setProperty('--destaque2', marca.destaque2);
  st.setProperty('--font', '"' + marca.fonte + '", "Segoe UI", system-ui, sans-serif');
  document.title = NOME[REDE] ? marca.nome + ' no ' + NOME[REDE] : marca.nome;
  if (marca.logoEscala) st.setProperty('--logoesc', marca.logoEscala);   // logo mais alto (ex.: Nexus, que tem o sindusfarma embaixo)
  if (marca.simbolo){ $('agua').src = caminho(marca.simbolo); } else { $('agua').style.display = 'none'; }

  // logo da marca no topo (criado aqui para não precisar mexer nas 6 páginas)
  var brand = document.createElement('div'); brand.className = 'brand';
  var logo = document.createElement('img'); logo.src = caminho(marca.logo); logo.alt = marca.nome;
  var traco = document.createElement('span'); traco.className = 'traco';
  brand.appendChild(logo); brand.appendChild(traco);
  document.querySelector('.painel').insertBefore(brand, document.querySelector('.stage'));

  // QR code
  $('f-arroba').textContent = conta.titulo || ((REDE === 'linkedin' ? 'LinkedIn · ' : '') + conta.arroba);
  $('f-txt').textContent = conta.textoQR || ('Aponte a câmera do celular para seguir no ' + NOME[REDE]);
  if (window.QRCode) new QRCode($('qr'), { text: conta.perfil, width: 512, height: 512, colorDark: '#0B1B3A', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });

  var POS = [
    'translate(0,0) rotate(0deg)',
    'translate(10px,8px) rotate(4deg)',
    'translate(-8px,12px) rotate(-5deg)',
    'translate(14px,4px) rotate(8deg)',
    'translate(-12px,10px) rotate(-9deg)'
  ];
  var OUT_NEXT = 'translate(-125%,-4%) rotate(-16deg)';
  var OUT_PREV = 'translate(125%,-4%) rotate(16deg)';
  var cards = [], order = [], busy = false;

  function codigoInstagram(url){
    var m = String(url).match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reel|tv)\/([\w-]+)/);
    return m ? m[1] : null;
  }

  // monta o post com a foto do fotos.js; devolve false se o post ainda não tem foto (aí abre o Instagram/LinkedIn)
  function cartaoFoto(media, p){
    var s = String(p), chave = REDE === 'instagram' ? codigoInstagram(s) : (s.match(/(?:activity|share|ugcPost)[:\-](\d{15,22})/) || [])[1];
    var foto = chave && FOTOS[chave];
    if (!foto) return false;
    function imagem(cls){ var i = document.createElement('img'); i.className = cls; i.src = caminho(foto.img); i.alt = ''; i.draggable = false; i.decoding = 'async'; return i; }
    var area = media;
    if (REDE === 'instagram'){
      media.classList.add('ig', 'foto');
    } else if (window.cartaoLinkedIn){
      window.cartaoLinkedIn(media, foto, conta, caminho); return true;
    } else {
      media.classList.add('lip');
      var cab = document.createElement('div'); cab.className = 'lih'; cab.textContent = conta.arroba;
      media.appendChild(cab);
      if (foto.texto){ var t = document.createElement('div'); t.className = 'lit' + (foto.img ? '' : ' so'); t.textContent = foto.texto; media.appendChild(t); }
      if (foto.img){ area = document.createElement('div'); area.className = 'lim foto'; media.appendChild(area); }
    }
    if (foto.img){ area.appendChild(imagem('fbg')); area.appendChild(imagem('ffg')); }
    return true;
  }

  var pile = $('pile');
  (conta.posts || []).filter(Boolean).forEach(function(p){
    var c = document.createElement('div'); c.className = 'card instant';
    var media = document.createElement('div'); media.className = 'media';
    if (typeof p === 'object' && p.img){
      var img = document.createElement('img'); img.src = caminho(p.img); img.alt = p.legenda || ''; img.draggable = false;
      media.appendChild(img);
      // imagem comprida (ex.: e-mail marketing): mostra o topo e desce devagar enquanto está na frente
      img.addEventListener('load', function(){ if (img.naturalHeight / img.naturalWidth > 1.35) media.classList.add('rolar'); });
      if (p.legenda){ var l = document.createElement('div'); l.className = 'leg'; l.textContent = p.legenda; media.appendChild(l); }
    } else if (cartaoFoto(media, p)){
      // foto leve guardada no site (fotos.js)
    } else {
      var wait = document.createElement('div'); wait.className = 'wait'; wait.textContent = 'Carregando post de ' + conta.arroba + '…';
      media.appendChild(wait);
      var f = document.createElement('iframe');
      f.setAttribute('scrolling','no'); f.setAttribute('tabindex','-1'); f.title = 'Post de ' + conta.arroba;
      if (REDE === 'instagram'){
        var code = codigoInstagram(p);
        if (!code) return;
        f.dataset.src = 'https://www.instagram.com/p/' + code + '/embed/';
        media.classList.add('ig');
      } else {
        media.classList.add('li');
        var s = String(p), num = s.match(/(activity|share|ugcPost)[:\-](\d{15,22})/);
        f.dataset.src = s.indexOf('/embed/') > -1 ? s : (num ? 'https://www.linkedin.com/embed/feed/update/urn:li:' + num[1] + ':' + num[2] : s);
      }
      f.addEventListener('load', function(){ if (f.src) { media.classList.add('ok'); carregarFila(); } });
      media.appendChild(f);
    }
    c.appendChild(media); pile.appendChild(c); cards.push(c);
  });
  order = cards.map(function(_, i){ return i; });

  var dots = $('dots');
  cards.forEach(function(){ dots.appendChild(document.createElement('i')); });

  // carrega na ordem da pilha, no máximo 2 ao mesmo tempo
  var filaTimer = null;
  function carregarFila(){
    clearTimeout(filaTimer);
    var carregando = 0, proximoF = null;
    for (var k = 0; k < order.length; k++){
      var f = cards[order[k]].querySelector('iframe');
      if (!f) continue;
      if (!f.src){ if (!proximoF) proximoF = f; }
      else if (!f.parentNode.classList.contains('ok')) carregando++;
    }
    if (proximoF && (carregando < 2 || proximoF === cards[order[0]].querySelector('iframe'))){
      proximoF.src = proximoF.dataset.src;
      carregando++;
      if (carregando < 2) return carregarFila();
    }
    if (proximoF) filaTimer = setTimeout(function(){
      [].forEach.call(document.querySelectorAll('#pile iframe[src]'), function(f){ f.parentNode.classList.add('ok'); });
      carregarFila();
    }, 6000);
  }

  function ajustarTamanho(){
    var s = document.querySelector('.stage').getBoundingClientRect();
    if (!s.height) return;
    var cw = Math.floor(Math.min(s.width * 0.84, (s.height - 70) / 1.25, 900));
    cw = Math.max(cw, 200);
    st.setProperty('--cw', cw + 'px');
    st.setProperty('--lis', ((cw - 20) / 504).toFixed(4));
  }
  window.addEventListener('resize', ajustarTamanho);

  function posicionar(){
    var n = order.length;
    order.forEach(function(ci, pos){
      var c = cards[ci];
      c.style.zIndex = n - pos;
      c.style.transform = POS[Math.min(pos, POS.length - 1)];
      c.style.opacity = pos < POS.length ? 1 : 0;
    });
    [].forEach.call(dots.children, function(d, i){ d.classList.toggle('on', i === order[0]); });
    rolarTopo();
  }

  // faz a imagem comprida do card da frente descer até o fim durante o tempo dela
  function rolarTopo(){
    cards.forEach(function(c, ci){
      var m = c.querySelector('.media.rolar'), img = m && m.querySelector('img');
      if (!img) return;
      if (img._anim){ img._anim.cancel(); img._anim = null; }
      if (ci !== order[0] || !img.animate) return;
      var desce = img.offsetHeight - m.clientHeight;
      if (desce <= 0) return;
      img._anim = img.animate([{ transform:'translateY(0)' }, { transform:'translateY(' + (-desce) + 'px)' }],
        { duration: Math.max(1000, PASSAR - 2800), delay: 1400, easing: 'ease-in-out', fill: 'forwards' });
    });
  }
  // quando uma imagem comprida termina de carregar depois de já estar na frente
  pile.addEventListener('load', function(){ setTimeout(rolarTopo, 0); }, true);

  function proximo(){
    if (busy || order.length < 2) return; busy = true;
    cards[order[0]].style.transform = OUT_NEXT;
    setTimeout(function(){
      order.push(order.shift());
      posicionar(); carregarFila();
      setTimeout(function(){ busy = false; }, 250);
    }, 320);
  }
  function anterior(){
    if (busy || order.length < 2) return; busy = true;
    var ci = order.pop(); order.unshift(ci);
    var c = cards[ci];
    c.classList.add('instant'); c.style.zIndex = order.length + 1; c.style.opacity = 1; c.style.transform = OUT_PREV;
    void c.offsetWidth;
    c.classList.remove('instant');
    posicionar(); carregarFila();
    setTimeout(function(){ busy = false; }, 450);
  }

  // passa sozinho; um toque também passa e reinicia a contagem
  var timer = null;
  function reiniciar(){ clearInterval(timer); timer = setInterval(proximo, PASSAR); }
  var x0 = null, y0 = null;
  pile.addEventListener('pointerdown', function(e){ x0 = e.clientX; y0 = e.clientY; });
  pile.addEventListener('pointerup', function(e){
    if (x0 === null) return;
    var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
    if (dx > 60 && Math.abs(dx) > Math.abs(dy)) anterior(); else proximo();
    reiniciar();
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'ArrowRight'){ proximo(); reiniciar(); }
    else if (e.key === 'ArrowLeft'){ anterior(); reiniciar(); }
  });
  document.addEventListener('contextmenu', function(e){ e.preventDefault(); });
  document.addEventListener('dragstart', function(e){ e.preventDefault(); });

  ajustarTamanho();
  posicionar();
  carregarFila();
  requestAnimationFrame(function(){ cards.forEach(function(c){ c.classList.remove('instant'); }); });
  reiniciar();

  // recarrega uma vez por dia (4h da manhã) para pegar posts novos do conteudo.js
  setInterval(function(){ var h = new Date(); if (h.getHours() === 4 && h.getMinutes() === 0) location.reload(); }, 60000);
}
