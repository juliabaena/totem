/* Cartão de post do LinkedIn com a cara do próprio LinkedIn (logo, seguidores, texto, imagem,
   reações e a barra Gostei / Comentar / Compartilhar / Enviar). Usa os dados do fotos.js. */
(function(){
  var css = [
    '.media.lip{display:flex;flex-direction:column;background:#fff;color:rgba(0,0,0,.9);text-align:left;',
    '  font-family:-apple-system,system-ui,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:calc((var(--cw) - 20px) * .0285)}',
    '.lk-top{flex:none;display:flex;align-items:center;gap:.65em;padding:.9em 1em .55em}',
    '.lk-logo{flex:none;width:3.4em!important;height:3.4em!important;border-radius:.3em;object-fit:cover;background:#f3f2ef}',
    '.lk-quem{flex:1;min-width:0;line-height:1.3}',
    '.lk-nome{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.lk-sub{color:rgba(0,0,0,.6);font-size:.86em;display:flex;align-items:center;gap:.3em}',
    '.lk-sub svg{width:1.05em;height:1.05em}',
    '.lk-marca{flex:none;display:flex;align-items:center;gap:.12em;font-weight:700;color:#0A66C2;font-size:1.3em;letter-spacing:-.02em}',
    '.lk-marca b{display:inline-grid;place-items:center;background:#0A66C2;color:#fff;border-radius:.16em;padding:0 .14em;height:1.05em;font-size:.95em;line-height:1}',
    '.lk-txt{flex:none;position:relative;padding:0 1em;margin-bottom:.7em;line-height:1.43;white-space:pre-line;overflow-wrap:anywhere;',
    '  display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}',
    '.lk-txt.so{-webkit-line-clamp:14;font-size:1.12em}',
    '.lk-mais{position:absolute;right:1em;bottom:0;padding-left:2.5em;color:rgba(0,0,0,.6);background:linear-gradient(90deg,rgba(255,255,255,0),#fff 2.2em)}',
    '.lk-img{position:relative;flex:1;min-height:0;overflow:hidden;background:#f3f2ef}',
    '.lk-img .lk-n{position:absolute;right:.6em;bottom:.6em;background:rgba(0,0,0,.6);color:#fff;font-weight:600;border-radius:99px;padding:.15em .7em;font-size:.9em}',
    '.lk-soc{flex:none;display:flex;align-items:center;justify-content:space-between;padding:.55em 1em;color:rgba(0,0,0,.6);font-size:.86em}',
    '.lk-reac{display:flex;align-items:center;gap:.4em}',
    '.lk-ics{display:flex}',
    '.lk-ic{width:1.45em;height:1.45em;border-radius:50%;display:grid;place-items:center;border:.12em solid #fff;margin-left:-.35em}',
    '.lk-ic:first-child{margin-left:0}',
    '.lk-ic svg{width:.85em;height:.85em;fill:#fff}',
    '.lk-acoes{flex:none;display:flex;justify-content:space-around;margin:0 .7em;border-top:1px solid #e8e8e8;padding:.5em 0 .65em;color:rgba(0,0,0,.6);font-weight:600;font-size:.95em}',
    '.lk-acoes span{display:flex;align-items:center;gap:.35em}',
    '.lk-acoes svg{width:1.45em;height:1.45em;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var P = {
    like: 'M7 11v9H4v-9h3zm2 9h7.5a2 2 0 0 0 2-1.6l1.2-6A2 2 0 0 0 17.7 10H14V6a2 2 0 0 0-2-2l-3 7v9z',
    coment: 'M4 5h16v11H9l-5 4V5z',
    repost: 'M7 8h11l-3-3M17 16H6l3 3',
    enviar: 'M21 3L3 10.5l7 2.5 2.5 7L21 3zM10 13l5-5',
    coracao: 'M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z',
    estrela: 'M12 2.5l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20l1.4-6.4L2.7 9.2l6.5-.7z',
    luz: 'M9 18h6v2H9zM12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z',
    globo: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 0c2.5 2.6 3.5 5.6 3.5 9s-1 6.4-3.5 9m0-18C9.5 5.6 8.5 8.6 8.5 12s1 6.4 3.5 9M3.5 9h17M3.5 15h17'
  };
  // reações do LinkedIn: cor do círculo + desenho
  var REACAO = {
    LIKE: ['#378FE9', P.like], PRAISE: ['#6DAE4F', P.estrela], EMPATHY: ['#DF704D', P.coracao],
    APPRECIATION: ['#A872E8', P.coracao], INTEREST: ['#F5BB5C', P.luz], ENTERTAINMENT: ['#1A9AAF', P.estrela]
  };
  function svg(d, extra){ return '<svg viewBox="0 0 24 24"' + (extra || '') + '><path d="' + d + '"/></svg>'; }
  function el(tag, cls, html){ var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function num(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  window.cartaoLinkedIn = function(media, foto, conta, caminho){
    caminho = caminho || function(u){ return u; };
    media.classList.add('lip');

    // cabeçalho: logo, nome, seguidores e a marca LinkedIn
    var top = el('div', 'lk-top');
    if (foto.logo){ var lg = el('img', 'lk-logo'); lg.src = caminho(foto.logo); lg.alt = ''; lg.draggable = false; top.appendChild(lg); }
    var quem = el('div', 'lk-quem');
    var nome = el('div', 'lk-nome'); nome.textContent = foto.nome || conta.arroba; quem.appendChild(nome);
    var sub = el('div', 'lk-sub');
    sub.innerHTML = (foto.seguidores ? '<span></span> · ' : '') + svg(P.globo, ' fill="none" stroke="currentColor" stroke-width="1.6"');
    if (foto.seguidores) sub.firstChild.textContent = foto.seguidores + ' seguidores';
    quem.appendChild(sub); top.appendChild(quem);
    top.appendChild(el('div', 'lk-marca', 'Linked<b>in</b>'));
    media.appendChild(top);

    // texto (3 linhas e "…mais", como no feed)
    if (foto.texto){
      var t = el('div', 'lk-txt' + (foto.img ? '' : ' so')); t.textContent = foto.texto.replace(/\s*\n\s*/g, '\n');
      if (foto.img && foto.texto.length > 140) t.appendChild(el('span', 'lk-mais', '…mais'));
      media.appendChild(t);
    }

    // imagem
    if (foto.img){
      var area = el('div', 'lk-img');
      ['fbg', 'ffg'].forEach(function(c){ var i = el('img', c); i.src = caminho(foto.img); i.alt = ''; i.draggable = false; i.decoding = 'async'; area.appendChild(i); });
      if (foto.fotos > 1) area.appendChild(el('span', 'lk-n', '+' + (foto.fotos - 1)));
      media.appendChild(area);
    }

    // reações e comentários
    if (foto.reacoes || foto.comentarios){
      var soc = el('div', 'lk-soc'), reac = el('div', 'lk-reac');
      if (foto.reacoes){
        var ics = el('div', 'lk-ics');
        [].concat(foto.tipos || ['LIKE']).slice(0, 3).forEach(function(k){
          var r = REACAO[k] || REACAO.LIKE, ic = el('span', 'lk-ic', svg(r[1])); ic.style.background = r[0]; ics.appendChild(ic);
        });
        reac.appendChild(ics); reac.appendChild(document.createTextNode(num(foto.reacoes)));
      }
      soc.appendChild(reac);
      if (foto.comentarios) soc.appendChild(document.createTextNode(num(foto.comentarios) + (foto.comentarios === 1 ? ' comentário' : ' comentários')));
      media.appendChild(soc);
    }

    // barra de ações
    media.appendChild(el('div', 'lk-acoes',
      '<span>' + svg(P.like) + 'Gostei</span><span>' + svg(P.coment) + 'Comentar</span>' +
      '<span>' + svg(P.repost) + 'Compartilhar</span><span>' + svg(P.enviar) + 'Enviar</span>'));
  };
})();
