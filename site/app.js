/* Portfólio do Júlio Cézar: o traço da abertura, a trilha do avião de papel
   e as setas do quadro-negro. Tudo funciona sem este script; ele só dá movimento. */
{
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';

  /* 1. letras de "Ideias no ar," flutuando um pouco, cada uma do seu jeito */
  const ar = document.querySelector('h1 .ar');
  if (ar) {
    const txt = ar.textContent;
    ar.textContent = '';
    let n = 0;
    for (const ch of txt) {
      const s = document.createElement('span');
      s.textContent = ch === ' ' ? '\u00a0' : ch;
      if (ch !== ' ') {
        const y = Math.sin(n * 1.7) * 0.06 - 0.03;
        const r = Math.cos(n * 2.3) * 4;
        s.style.setProperty('--y', y.toFixed(3) + 'em');
        s.style.setProperty('--r', r.toFixed(1) + 'deg');
        n++;
      }
      ar.append(s);
    }
  }

  /* 2. a mesa se desenha uma vez, quando a página abre */
  const mesa = document.querySelector('.desk');
  if (mesa && !calmo) {
    let i = 0;
    for (const el of mesa.querySelectorAll('.d')) {
      if (!el.classList.contains('dash')) el.setAttribute('pathLength', '1');
      el.style.setProperty('--i', i++);
    }
    requestAnimationFrame(() => mesa.classList.add('vai'));
    // depois do desenho, o traço volta ao normal (protege navegadores sem pathLength)
    setTimeout(() => mesa.classList.remove('vai'), 3600);
  }

  /* 3. o avião de papel que segue a rolagem pela página inteira */
  const trilha = document.querySelector('.trilha');
  const base = trilha?.querySelector('.base');
  const feita = trilha?.querySelector('.feita');
  const mascara = trilha?.querySelector('.mascara');
  const voador = trilha?.querySelector('.voador');
  let comprimento = 0;

  const montaTrilha = () => {
    if (!trilha) return;
    const W = document.documentElement.clientWidth;
    const H = document.body.scrollHeight;
    trilha.setAttribute('width', W);
    trilha.setAttribute('height', H);
    trilha.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const estreito = W < 760;
    // a trilha corre pela margem e só troca de lado no espaço entre as seções
    const margem = estreito ? 9 : Math.max(22, (W - 1200) / 4);
    const esq = margem, dir = W - margem;
    const pontos = [];
    const foguete = document.querySelector('.desk .plane-art g:nth-child(2)');
    if (foguete) {
      const r = foguete.getBoundingClientRect();
      pontos.push([r.right, r.top + scrollY + r.height * 0.5]);
    } else pontos.push([dir, 120]);
    const secoes = [...document.querySelectorAll('main > section')];
    secoes.forEach((s, k) => {
      const lado = k % 2 ? esq : dir;
      const topo = s.offsetTop, fim = topo + s.offsetHeight;
      const folga = Math.min(70, s.offsetHeight * 0.12);
      if (k > 0) pontos.push([lado, topo + folga]);
      if (k < secoes.length - 1) pontos.push([lado + (k % 2 ? 6 : -6), fim - folga]);
    });
    const ultimo = document.querySelector('.contato .aviao');
    if (ultimo) {
      const r = ultimo.getBoundingClientRect();
      pontos.push([r.left + r.width * 0.72, r.top + scrollY + r.height * 0.3]);
    }
    let d = `M${pontos[0][0]} ${pontos[0][1]}`;
    for (let k = 1; k < pontos.length; k++) {
      const [x0, y0] = pontos[k - 1], [x1, y1] = pontos[k];
      const meio = (y1 - y0) * 0.5;
      d += ` C ${x0} ${y0 + meio}, ${x1} ${y1 - meio}, ${x1} ${y1}`;
    }
    for (const p of [base, feita, mascara]) p.setAttribute('d', d);
    comprimento = base.getTotalLength();
    mascara.style.strokeDasharray = comprimento;
    voa();
  };

  const voa = () => {
    if (!comprimento) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = calmo ? 1 : Math.min(1, Math.max(0, scrollY / (max || 1)));
    const L = comprimento * p;
    mascara.style.strokeDashoffset = comprimento - L;
    const a = base.getPointAtLength(L);
    const b = base.getPointAtLength(Math.min(comprimento, L + 2));
    const c = L + 2 > comprimento ? base.getPointAtLength(Math.max(0, L - 2)) : a;
    const ang = L + 2 > comprimento
      ? Math.atan2(a.y - c.y, a.x - c.x)
      : Math.atan2(b.y - a.y, b.x - a.x);
    // o desenho do avião aponta para cima e à direita (cerca de -19°)
    const graus = ang * 180 / Math.PI + 19;
    const escala = document.documentElement.clientWidth < 760 ? ' scale(.62)' : '';
    voador.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${graus.toFixed(1)})${escala}`);
    voador.style.opacity = p > 0.985 ? 0 : 1;
  };

  if (trilha) {
    let pedido = 0;
    const agenda = (fn) => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; fn(); }); };
    addEventListener('scroll', () => agenda(voa), { passive: true });
    new ResizeObserver(() => agenda(montaTrilha)).observe(document.body);
    addEventListener('load', montaTrilha);
    montaTrilha();
  }

  /* 4. setas de giz ligando os anos no quadro-negro */
  const fluxo = document.querySelector('.fluxo');
  const desenhaSetas = () => {
    if (!fluxo) return;
    fluxo.querySelector('.seta')?.remove();
    const itens = [...fluxo.children].filter((el) => el.tagName === 'LI');
    const box = fluxo.getBoundingClientRect();
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'seta');
    svg.setAttribute('aria-hidden', 'true');
    Object.assign(svg.style, { left: 0, top: 0, width: box.width + 'px', height: box.height + 'px' });
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    for (let k = 0; k < itens.length - 1; k++) {
      const a = itens[k].getBoundingClientRect(), b = itens[k + 1].getBoundingClientRect();
      let x0, y0, x1, y1, d;
      const mesmaLinha = Math.abs(a.top - b.top) < 10;
      if (mesmaLinha) {
        x0 = a.right - box.left + 6; y0 = a.top - box.top + a.height * 0.42;
        x1 = b.left - box.left - 8; y1 = b.top - box.top + b.height * 0.42;
        d = `M${x0} ${y0} C ${x0 + 18} ${y0 - 14}, ${x1 - 18} ${y1 - 14}, ${x1} ${y1}`;
      } else {
        x0 = a.left - box.left + a.width * 0.5; y0 = a.bottom - box.top + 6;
        x1 = b.left - box.left + b.width * 0.5; y1 = b.top - box.top - 8;
        const m = (y1 - y0) / 2;
        d = `M${x0} ${y0} C ${x0} ${y0 + m + 10}, ${x1} ${y1 - m - 10}, ${x1} ${y1}`;
      }
      const ang = mesmaLinha ? 0.35 : Math.PI / 2;
      const ponta = (t) => `M${x1 - 11 * Math.cos(t - 0.5)} ${y1 - 11 * Math.sin(t - 0.5)} L${x1} ${y1} L${x1 - 11 * Math.cos(t + 0.5)} ${y1 - 11 * Math.sin(t + 0.5)}`;
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', `${d} ${ponta(mesmaLinha ? Math.atan2(14, 18) : ang)}`);
      p.setAttribute('pathLength', '1');
      p.style.transitionDelay = `${0.15 + k * 0.22}s`;
      svg.append(p);
    }
    fluxo.prepend(svg);
  };
  if (fluxo) {
    desenhaSetas();
    new ResizeObserver(desenhaSetas).observe(fluxo);
    itensComAtraso();
    const olho = new IntersectionObserver((es) => {
      for (const en of es) if (en.isIntersecting) { fluxo.classList.add('viu'); olho.disconnect(); }
    }, { threshold: 0.2 });
    olho.observe(fluxo);
  }
  function itensComAtraso() {
    [...fluxo.children].filter((el) => el.tagName === 'LI').forEach((li, k) => { li.style.transitionDelay = `${k * 0.22}s`; });
  }

  /* 5. copiar o e-mail */
  for (const b of document.querySelectorAll('[data-copia]')) {
    b.addEventListener('click', async () => {
      const antes = b.textContent;
      try {
        await navigator.clipboard.writeText(b.dataset.copia);
        b.textContent = 'E-mail copiado';
        b.dataset.ok = '';
      } catch {
        b.textContent = 'Selecione e copie';
      }
      setTimeout(() => { b.textContent = antes; delete b.dataset.ok; }, 2200);
    });
  }

  /* 6. menu: cada link rola até a sua seção, descontando a altura do menu fixo,
        e a aba marcada é a da seção que está no alto da tela */
  const links = [...document.querySelectorAll('[data-secao]')];
  const secoes = [...document.querySelectorAll('main > section[id]')];
  const marca = (id) => links.forEach((a) => {
    if (a.dataset.secao === id) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  let travado = 0;
  const espia = () => {
    if (Date.now() < travado) return;
    const linha = innerHeight * 0.35;
    let atual = '';
    for (const s of secoes) if (s.getBoundingClientRect().top <= linha) atual = s.id;
    marca(atual);
  };
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    a.addEventListener('click', (ev) => {
      const id = decodeURIComponent(a.getAttribute('href').slice(1));
      const alvo = id && id !== 'inicio' ? document.getElementById(id) : document.body;
      if (!alvo) return;
      ev.preventDefault();
      alvo.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' });
      const sec = alvo.closest('main > section[id]');
      if (sec) { marca(sec.id); travado = Date.now() + 1200; }
      try { history.replaceState(null, '', id ? '#' + id : location.pathname); } catch {}
    });
  }
  let pedidoMenu = 0;
  addEventListener('scroll', () => {
    if (!pedidoMenu) pedidoMenu = requestAnimationFrame(() => { pedidoMenu = 0; espia(); });
  }, { passive: true });
  espia();

  /* 7. botão de WhatsApp aparece depois da abertura */
  const zap = document.querySelector('.zap');
  if (zap) {
    const contato = document.getElementById('contato');
    // some na parte de contato e no rodapé, onde o WhatsApp já aparece
    const mostraZap = () => zap.classList.toggle('mostra',
      scrollY > innerHeight * 0.45 && (!contato || contato.getBoundingClientRect().top > innerHeight * 0.55));
    addEventListener('scroll', mostraZap, { passive: true });
    mostraZap();
  }
}
