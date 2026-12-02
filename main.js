(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const I = window.SAHi18n;
  const brl = (v) => I.fmt(v);

  /* ---------------- catálogo (exemplo) ---------------- */
  const COLORS = { Calma: '#8677b9', Afeto: '#c25a6d', 'Proteção': '#a2324a', Foco: '#73803f', Limpeza: '#c2a77d' };
  const PRODUCTS = [
    { id: 'lavanda', name: 'Palo santo + lavanda', intent: 'Calma', price: 40, img: 'ig11.webp', badge: 'Mais vendido' },
    { id: 'rosas', name: 'Palo santo + rosas', intent: 'Afeto', price: 40, img: 'ig16.webp' },
    { id: 'aroeira', name: 'Palo santo + aroeira', intent: 'Proteção', price: 40, img: 'ig09.jpg' },
    { id: 'camomila', name: 'Camomila & resinas', intent: 'Calma', price: 40, img: 'ig13.webp', badge: 'Sazonal' },
    { id: 'alecrim', name: 'Alecrim & ervas', intent: 'Foco', price: 40, img: 'ig15.webp' },
    { id: 'palosanto', name: 'Palo santo puro', intent: 'Limpeza', price: 35, img: 'ig07.webp' }
  ];
  const KITS = {
    'kit-ritual': { name: 'Kit Ritual · 3 aromas', price: 110, img: 'ig14.webp' },
    'kit-presente': { name: 'Caixa Presente Florida', price: 189, img: 'ig08.jpg' },
    'kit-lua': { name: 'Kit Lua Cheia', price: 135, img: 'ig17.webp' }
  };
  const ALL = Object.assign({}, KITS);
  PRODUCTS.forEach((p) => (ALL[p.id] = p));

  const grid = $('#products');
  grid.innerHTML = PRODUCTS.map((p) => `
    <article class="product reveal" data-intent="${p.intent}">
      <div class="product__media">
        <img src="${p.img}" alt="Incenso artesanal ${p.name}" loading="lazy">
        ${p.badge ? `<span class="product__badge">${p.badge}</span>` : ''}
        <button class="product__add" data-add="${p.id}" aria-label="Adicionar ${p.name} à sacola">
          <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><span data-i18n="addbag">Adicionar à sacola</span>
        </button>
      </div>
      <div class="product__info">
        <div><h3>${p.name}</h3><span class="product__intent"><i style="background:${COLORS[p.intent]}"></i>${p.intent}</span></div>
        <span class="price" data-price="${p.price}">${brl(p.price)}</span>
      </div>
    </article>`).join('');

  /* ---------------- filtros ---------------- */
  function applyFilter(f) {
    $$('.chip').forEach((c) => c.classList.toggle('is-active', c.dataset.filter === f));
    $$('.product').forEach((p) => p.classList.toggle('is-hidden', f !== 'Todos' && p.dataset.intent !== f));
  }
  $$('.chip').forEach((c) => c.addEventListener('click', () => applyFilter(c.dataset.filter)));
  $$('.intent').forEach((b) => b.addEventListener('click', () => {
    applyFilter(b.dataset.intent);
    $('#loja').scrollIntoView({ behavior: 'smooth' });
  }));

  /* ---------------- sacola ---------------- */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('sah-cart') || '{}') || {}; } catch (e) { cart = {}; }
  const save = () => { try { localStorage.setItem('sah-cart', JSON.stringify(cart)); } catch (e) {} };
  const FREE = 150;

  function renderCart(bump) {
    const ids = Object.keys(cart).filter((id) => ALL[id] && cart[id] > 0);
    const count = ids.reduce((s, id) => s + cart[id], 0);
    const total = ids.reduce((s, id) => s + cart[id] * ALL[id].price, 0);
    const badge = $('[data-cart-count]');
    badge.textContent = count;
    badge.classList.toggle('has', count > 0);
    if (bump) { badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump'); }
    $('[data-cart-total]').textContent = brl(total);
    $('[data-ship-bar]').style.width = Math.min(100, (total / FREE) * 100) + '%';
    $('[data-ship-msg]').innerHTML = total >= FREE ? 'Oba! Seu frete é <b>grátis</b>.' : `Faltam <b>${brl(FREE - total)}</b> para o frete grátis`;
    $('[data-cart-items]').innerHTML = ids.length ? ids.map((id) => `
      <div class="line">
        <img src="${ALL[id].img}" alt="">
        <div><strong>${ALL[id].name}</strong><small>${brl(ALL[id].price)}</small><br>
          <span class="qty"><button data-dec="${id}" aria-label="Diminuir">−</button><span>${cart[id]}</span><button data-inc="${id}" aria-label="Aumentar">+</button></span>
        </div>
        <span class="price">${brl(ALL[id].price * cart[id])}</span>
      </div>`).join('') : '<p class="drawer__empty">Sua sacola está vazia.<br>Que tal um aroma pra hoje?</p>';
  }
  function openCart(o) {
    document.body.classList.toggle('cart-open', o);
    $('.drawer').setAttribute('aria-hidden', String(!o));
  }
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) { const id = add.dataset.add; cart[id] = (cart[id] || 0) + 1; save(); renderCart(true); toast(`${ALL[id].name} ${I.t('added')}`); return; }
    const inc = e.target.closest('[data-inc]');
    if (inc) { cart[inc.dataset.inc]++; save(); renderCart(); return; }
    const dec = e.target.closest('[data-dec]');
    if (dec) { cart[dec.dataset.dec]--; if (cart[dec.dataset.dec] <= 0) delete cart[dec.dataset.dec]; save(); renderCart(); return; }
    if (e.target.closest('[data-cart-open]')) return openCart(true);
    if (e.target.closest('[data-cart-close]')) return openCart(false);
    const t = e.target.closest('[data-toast]');
    if (t) { e.preventDefault(); toast(t.dataset.toast); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openCart(false); });
  I.mount();
  I.onChange(() => { renderCart(); const c = $('[data-cart-cur]'); if (c) c.textContent = I.cur; });
  I.apply();


  /* ---------------- ícones de pagamento (rodapé) ---------------- */
  const PAY = [
    ['Pix', `<path d="M24 6.5 33.5 16 24 25.5 14.5 16z" fill="none" stroke="#32bcad" stroke-width="3" stroke-linejoin="round"/><path d="M19.5 16h9" stroke="#32bcad" stroke-width="3" stroke-linecap="round"/>`],
    ['Visa', `<text x="24" y="20.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="900" font-style="italic" fill="#1a1f71" letter-spacing=".5">VISA</text>`],
    ['Mastercard', `<circle cx="20" cy="16" r="8" fill="#eb001b"/><circle cx="28" cy="16" r="8" fill="#f79e1b"/><path d="M24 9.1a8 8 0 0 1 0 13.8 8 8 0 0 1 0-13.8z" fill="#ff5f00"/>`],
    ['Elo', `<rect x="6" y="7" width="36" height="18" rx="4" fill="#111"/><text x="24" y="21" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="#fff">elo</text><circle cx="12" cy="11" r="1.6" fill="#ffcb05"/><circle cx="36" cy="11" r="1.6" fill="#00a4e0"/><circle cx="36" cy="21" r="1.6" fill="#ef4123"/>`],
    ['American Express', `<rect x="6" y="7" width="36" height="18" rx="3" fill="#2e77bc"/><text x="24" y="20" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="9" font-weight="900" fill="#fff" letter-spacing=".6">AMEX</text>`],
    ['PayPal', `<text x="24" y="20.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="900" font-style="italic"><tspan fill="#003087">Pay</tspan><tspan fill="#009cde">Pal</tspan></text>`],
    ['Apple Pay', `<path d="M15.6 12.6c.9 0 1.6.6 2.4.6.8 0 1.4-.6 2.5-.6 1 0 1.8.5 2.3 1.2-1.8 1-1.5 3.6.3 4.3-.4 1.2-1.2 2.7-2.3 2.7-.8 0-1.1-.5-2-.5-.9 0-1.3.5-2 .5-1.2 0-2.6-2.4-2.6-4.4 0-2.3 1.4-3.8 3.4-3.8z" fill="#111"/><path d="M19.4 11.9c.1-1 .9-1.8 1.8-1.9 0 1-.8 1.9-1.8 1.9z" fill="#111"/><text x="31" y="20" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#111">Pay</text>`],
    ['Google Pay', `<text x="15.5" y="20.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12.5" font-weight="700" fill="#4285f4">G</text><text x="29" y="20" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#5f6368">Pay</text>`]
  ];
  const payBox = $('[data-payicons]');
  if (payBox) payBox.innerHTML = PAY.map(([n, g]) => `<li title="${n}"><svg viewBox="0 0 48 32" role="img" aria-label="${n}">${g}</svg></li>`).join('');

  /* ---------------- toast ---------------- */
  let tt;
  function toast(msg) {
    const b = $('[data-toastbox]');
    b.textContent = msg; b.classList.add('show');
    clearTimeout(tt); tt = setTimeout(() => b.classList.remove('show'), 2600);
  }

  $('[data-news]').addEventListener('submit', (e) => { e.preventDefault(); e.target.reset(); toast('Pronto! Você vai receber os rituais da lua.'); });

  /* ---------------- header / menu ---------------- */
  const header = $('.header');
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-float', y > 40);
    const max = document.documentElement.scrollHeight - innerHeight;
    header.style.setProperty('--p', (max > 0 ? Math.min(100, (y / max) * 100) : 0).toFixed(2) + '%');
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const mt = $('[data-menu-toggle]');
  mt.addEventListener('click', () => { const o = header.classList.toggle('menu-open'); mt.setAttribute('aria-expanded', o); });
  $$('[data-mobile-nav] a').forEach((a) => a.addEventListener('click', () => header.classList.remove('menu-open')));

  /* ---------------- app do clube: escolher 3 ---------------- */
  const picks = $$('[data-pick]');
  const pc = $('[data-pick-count]');
  picks.forEach((p) => p.addEventListener('click', () => {
    const on = picks.filter((x) => x.classList.contains('is-on'));
    if (p.classList.contains('is-on')) p.classList.remove('is-on');
    else if (on.length < 3) p.classList.add('is-on');
    else { on[0].classList.remove('is-on'); p.classList.add('is-on'); }
    pc.textContent = picks.filter((x) => x.classList.contains('is-on')).length + ' de 3';
  }));

  /* ---------------- reveal ---------------- */
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = ((i % 4) * 80) + 'ms'; io.observe(el); });

  /* ---------------- contador ---------------- */
  $$('[data-count]').forEach((el) => {
    const o = new IntersectionObserver((e) => {
      if (!e[0].isIntersecting) return; o.disconnect();
      const end = +el.dataset.count, t0 = performance.now();
      const tick = (t) => { const k = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString('pt-BR'); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    o.observe(el);
  });

  /* ---------------- fumaça ---------------- */
  const { Smoke, reduce } = window.SAHSmoke;
  if (reduce) return;

  const heroC = $('#heroSmoke');
  const ember = $('#ember');
  const hero = new Smoke(heroC, { rgb: '236,232,220', rate: 0.45, life: 340, rise: 0.75, filamentHeight: 210, filamentAlpha: 0.55, puffAlpha: 0.38 });
  const heroSrc = () => {
    const a = ember.getBoundingClientRect(), b = heroC.getBoundingClientRect();
    const k = Math.max(0.55, Math.min(1.2, a.width / 3.2)); // escala com o tamanho do svg
    hero.o.scale = k;
    return { x: a.left + a.width / 2 - b.left, y: a.top + a.height / 2 - b.top };
  };

  const photoC = $('#photoSmoke');
  const photo = new Smoke(photoC, { rgb: '245,240,232', rate: 0.3, life: 260, rise: 0.55, filamentHeight: 150, filamentAlpha: 0.32, puffAlpha: 0.45, spread: 0.9 });
  // ponta acesa do feixe na mão da artesã (posição relativa na foto 3:4)
  const photoSrc = () => ({ x: photo.w * 0.585, y: photo.h * 0.925 });

  const club = new Smoke($('#clubSmoke'), { rgb: '232,220,196', ambient: true, count: 9, puffAlpha: 0.18, filament: false });

  const foot = new Smoke($('#footSmoke'), { rgb: '232,220,196', rate: 0.3, life: 520, rise: 0.5, filamentAlpha: 0.22, puffAlpha: 0.3, spread: 1.8, filamentHeight: 320 });
  const footSrc = () => [{ x: foot.w * 0.12, y: foot.h + 10 }, { x: foot.w * 0.9, y: foot.h * 0.82 }];

  let last = 0;
  function loop(t) {
    requestAnimationFrame(loop);
    if (document.hidden) return;
    if (t - last < 15) return; // ~60fps máx
    last = t;
    if (hero.visible) hero.step(heroSrc());
    if (photo.visible) photo.step(photoSrc());
    club.step();
    if (foot.visible) foot.step(footSrc());
  }
  requestAnimationFrame(loop);
})();
