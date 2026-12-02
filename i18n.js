/* Idiomas, moedas e bandeiras (simulação para o protótipo) */
window.SAHi18n = (function () {
  const FLAGS = {
    pt: "<svg viewBox='0 0 30 20'><rect width='30' height='20' fill='#229e45'/><path d='M15 2.4 27.6 10 15 17.6 2.4 10z' fill='#f8d40a'/><circle cx='15' cy='10' r='4.7' fill='#2b49a3'/><path d='M10.5 9.1c3.1-.9 6.4-.4 9 1.5' style='stroke:#fff;stroke-width:.8;fill:none'/></svg>",
    en: "<svg viewBox='0 0 30 20'><rect width='30' height='20' fill='#fff'/><g fill='#b22234'><rect y='0' width='30' height='1.54'/><rect y='3.08' width='30' height='1.54'/><rect y='6.15' width='30' height='1.54'/><rect y='9.23' width='30' height='1.54'/><rect y='12.31' width='30' height='1.54'/><rect y='15.38' width='30' height='1.54'/><rect y='18.46' width='30' height='1.54'/></g><rect width='13' height='10.77' fill='#3c3b6e'/></svg>",
    es: "<svg viewBox='0 0 30 20'><rect width='30' height='20' fill='#aa151b'/><rect y='5' width='30' height='10' fill='#f1bf00'/></svg>",
    fr: "<svg viewBox='0 0 30 20'><rect width='10' height='20' fill='#0055a4'/><rect x='10' width='10' height='20' fill='#fff'/><rect x='20' width='10' height='20' fill='#ef4135'/></svg>"
  };
  const LANGS = [
    { id: 'pt', name: 'Português', code: 'PT', locale: 'pt-BR', cur: 'BRL' },
    { id: 'en', name: 'English', code: 'EN', locale: 'en-US', cur: 'USD' },
    { id: 'es', name: 'Español', code: 'ES', locale: 'es-ES', cur: 'EUR' },
    { id: 'fr', name: 'Français', code: 'FR', locale: 'fr-FR', cur: 'EUR' }
  ];
  // taxas fictícias, só para demonstrar a conversão
  const CURS = { BRL: { rate: 1, sym: 'R$' }, USD: { rate: 0.19, sym: '$' }, EUR: { rate: 0.17, sym: '€' } };

  const T = {
    'nav.shop': ['Incensos', 'Incense', 'Inciensos', 'Encens'],
    'nav.kits': ['Kits', 'Kits', 'Kits', 'Coffrets'],
    'nav.club': ['Clube Ritual', 'Ritual Club', 'Club Ritual', 'Club Rituel'],
    'nav.story': ['Nossa história', 'Our story', 'Nuestra historia', 'Notre histoire'],
    'nav.rituals': ['Rituais', 'Rituals', 'Rituales', 'Rituels'],
    'loc.lang': ['Idioma', 'Language', 'Idioma', 'Langue'],
    'loc.cur': ['Moeda', 'Currency', 'Moneda', 'Devise'],
    'loc.note': ['Pagamento internacional em reais, dólar ou euro, com conversão automática.', 'International checkout in reais, dollars or euros, converted automatically.', 'Pago internacional en reales, dólares o euros, con conversión automática.', 'Paiement international en réais, dollars ou euros, converti automatiquement.'],
    'hero.title': ['O cheiro de Trancoso, <em>em qualquer casa</em> do Brasil.', 'The scent of Trancoso, <em>in any home</em> in the world.', 'El aroma de Trancoso, <em>en cualquier hogar</em> del mundo.', 'Le parfum de Trancoso, <em>dans chaque maison</em> du monde.'],
    'hero.lead': ['Palo santo, flores secas e resinas, amarrados à mão e maturados com tempo. Sem nada sintético, do jeito que a natureza entrega.', 'Palo santo, dried flowers and resins, hand-tied and slowly cured. Nothing synthetic, just the way nature gives it.', 'Palo santo, flores secas y resinas, atados a mano y madurados con tiempo. Nada sintético, como lo entrega la naturaleza.', 'Palo santo, fleurs séchées et résines, liés à la main et mûris avec le temps. Rien de synthétique, tel que la nature le donne.'],
    'hero.cta1': ['Comprar incensos', 'Shop incense', 'Comprar inciensos', 'Acheter'],
    'hero.cta2': ['Conhecer o Clube Ritual', 'Discover the Ritual Club', 'Conocer el Club Ritual', 'Découvrir le Club'],
    'hero.t1': ['100% natural', '100% natural', '100% natural', '100% naturel'],
    'hero.t2': ['Feito à mão', 'Handmade', 'Hecho a mano', 'Fait main'],
    'hero.t3': ['Enviamos pro Brasil e o mundo', 'Shipping to Brazil & worldwide', 'Envíos a todo el mundo', 'Livraison dans le monde entier'],
    'hero.cap': ['Palo santo + lavanda · amarrado à mão', 'Palo santo + lavender · hand-tied', 'Palo santo + lavanda · atado a mano', 'Palo santo + lavande · lié à la main'],
    'int.eye': ['Encontre seu ritual', 'Find your ritual', 'Encuentra tu ritual', 'Trouvez votre rituel'],
    'int.h': ['Cada aroma tem <em>uma intenção</em>.', 'Every scent has <em>an intention</em>.', 'Cada aroma tiene <em>una intención</em>.', 'Chaque parfum a <em>une intention</em>.'],
    'int.p': ['Escolha pelo que você quer sentir. A gente indica a combinação de plantas certa pra esse momento.', 'Choose by how you want to feel. We suggest the right blend of plants for that moment.', 'Elige por lo que quieres sentir. Te indicamos la mezcla de plantas ideal.', 'Choisissez selon ce que vous voulez ressentir. Nous indiquons le bon mélange de plantes.'],
    'shop.eye': ['Os mais amados', 'Best loved', 'Los más queridos', 'Les plus aimés'],
    'shop.h': ['Incensos <em>naturais</em>', 'Natural <em>incense</em>', 'Inciensos <em>naturales</em>', 'Encens <em>naturels</em>'],
    'kits.eye': ['Kits & presentes', 'Kits & gifts', 'Kits y regalos', 'Coffrets & cadeaux'],
    'kits.h': ['Pra presentear <em>alguém</em>, ou você mesmo.', 'A gift for <em>someone</em>, or yourself.', 'Para regalar a <em>alguien</em>, o a ti.', 'À offrir à <em>quelqu’un</em>, ou à soi.'],
    'club.eye': ['Clube Ritual · assinatura', 'Ritual Club · subscription', 'Club Ritual · suscripción', 'Club Rituel · abonnement'],
    'club.h': ['Trancoso chega na sua casa <em>todo mês</em>.', 'Trancoso at your door <em>every month</em>.', 'Trancoso llega a tu casa <em>cada mes</em>.', 'Trancoso chez vous <em>chaque mois</em>.'],
    'story.eye': ['Nossa história', 'Our story', 'Nuestra historia', 'Notre histoire'],
    'story.h': ['Nada nasce <em>pronto</em>.', 'Nothing is born <em>ready</em>.', 'Nada nace <em>listo</em>.', 'Rien ne naît <em>prêt</em>.'],
    'jr.eye': ['Rituais da semana', 'Rituals of the week', 'Rituales de la semana', 'Rituels de la semaine'],
    'jr.h': ['Como usar <em>seu incenso</em>', 'How to use <em>your incense</em>', 'Cómo usar <em>tu incienso</em>', 'Comment utiliser <em>votre encens</em>'],
    'ig.h': ['Direto da <em>nossa bancada</em>', 'Straight from <em>our workbench</em>', 'Directo de <em>nuestro taller</em>', 'Directement de <em>notre atelier</em>'],
    'add': ['Adicionar', 'Add', 'Añadir', 'Ajouter'],
    'addbag': ['Adicionar à sacola', 'Add to bag', 'Añadir a la bolsa', 'Ajouter au panier'],
    'added': ['foi pra sacola', 'added to your bag', 'en tu bolsa', 'ajouté au panier'],
    'cart.h': ['Sua sacola', 'Your bag', 'Tu bolsa', 'Votre panier'],
    'ft.big': ['Acenda <em>Trancoso</em><br>na sua casa.', 'Light up <em>Trancoso</em><br>at home.', 'Enciende <em>Trancoso</em><br>en tu casa.', 'Allumez <em>Trancoso</em><br>chez vous.'],
    'ft.side': ['Do nosso ateliê na Bahia pra qualquer lugar do mundo. Feito à mão, embalado com cuidado, enviado com carinho.', 'From our studio in Bahia to anywhere in the world. Handmade, carefully packed, sent with love.', 'De nuestro taller en Bahía a cualquier lugar del mundo. Hecho a mano, embalado con cuidado.', 'De notre atelier à Bahia vers le monde entier. Fait main, emballé avec soin.'],
    'ft.buy': ['Comprar agora', 'Shop now', 'Comprar ahora', 'Acheter'],
    'ft.about': ['Incensos naturais feitos à mão com plantas e resinas, para seus rituais e momentos.', 'Natural handmade incense with plants and resins, for your rituals and moments.', 'Inciensos naturales hechos a mano con plantas y resinas.', 'Encens naturels faits main avec plantes et résines.'],
    'ft.shop': ['Loja', 'Shop', 'Tienda', 'Boutique'],
    'ft.help': ['Ajuda', 'Help', 'Ayuda', 'Aide'],
    'ft.visit': ['Visite o ateliê', 'Visit the studio', 'Visita el taller', 'Visitez l’atelier'],
    'ft.pay': ['Pagamento seguro', 'Secure payment', 'Pago seguro', 'Paiement sécurisé'],
    'ft.cur': ['Moedas aceitas', 'Currencies', 'Monedas', 'Devises'],
    'ft.lang': ['Idiomas', 'Languages', 'Idiomas', 'Langues'],
    'ft.proto': ['protótipo: preços ilustrativos', 'prototype: sample prices', 'prototipo: precios ilustrativos', 'prototype : prix indicatifs'],
    'ft.by': ['site por', 'site by', 'sitio por', 'site par'],
    'ft.sig': ['paz de espírito é fazer o site com a', 'peace of mind is building your site with', 'paz mental es hacer tu sitio con', 'la sérénité, c’est faire son site avec']
  };

  let lang = 'pt', cur = 'BRL';
  try { lang = localStorage.getItem('sah-lang') || 'pt'; cur = localStorage.getItem('sah-cur') || 'BRL'; } catch (e) {}
  if (!LANGS.find((l) => l.id === lang)) lang = 'pt';
  if (!CURS[cur]) cur = 'BRL';
  const subs = [];

  const idx = () => LANGS.findIndex((l) => l.id === lang);
  const t = (k) => (T[k] ? T[k][idx()] : k);
  const fmt = (brlValue, opts = {}) => {
    const L = LANGS[idx()];
    return (brlValue * CURS[cur].rate).toLocaleString(L.locale, { style: 'currency', currency: cur, maximumFractionDigits: opts.int ? 0 : 2, minimumFractionDigits: opts.int ? 0 : 2 });
  };

  function apply() {
    document.documentElement.lang = LANGS[idx()].locale;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll('[data-price]').forEach((el) => { el.textContent = fmt(+el.dataset.price); });
    document.querySelectorAll('[data-price-int]').forEach((el) => { el.textContent = fmt(+el.dataset.priceInt, { int: true }); });
    document.querySelectorAll('[data-flag]').forEach((el) => { el.innerHTML = FLAGS[lang]; });
    document.querySelectorAll('[data-locale-code]').forEach((el) => { el.textContent = LANGS[idx()].code + ' · ' + CURS[cur].sym; });
    document.querySelectorAll('[data-lang-list] .locale__opt').forEach((b) => b.classList.toggle('is-on', b.dataset.lang === lang));
    document.querySelectorAll('[data-cur-list] button').forEach((b) => b.classList.toggle('is-on', b.dataset.cur === cur));
    try { localStorage.setItem('sah-lang', lang); localStorage.setItem('sah-cur', cur); } catch (e) {}
    subs.forEach((f) => f());
  }

  function mount() {
    const ll = document.querySelector('[data-lang-list]');
    ll.innerHTML = LANGS.map((l) => `<button class="locale__opt" data-lang="${l.id}" role="menuitem"><span class="flag">${FLAGS[l.id]}</span>${l.name}<small>${l.code}</small></button>`).join('');
    document.querySelector('[data-cur-list]').innerHTML = Object.keys(CURS).map((c) => `<button data-cur="${c}">${CURS[c].sym} ${c}</button>`).join('');
    const fl = document.querySelector('[data-foot-langs]');
    if (fl) fl.innerHTML = LANGS.map((l) => `<li title="${l.name}"><span class="flag" aria-label="${l.name}">${FLAGS[l.id]}</span></li>`).join('');

    const box = document.querySelector('[data-locale]');
    const tog = box.querySelector('[data-locale-toggle]');
    tog.addEventListener('click', (e) => { e.stopPropagation(); const o = box.classList.toggle('is-open'); tog.setAttribute('aria-expanded', o); });
    document.addEventListener('click', (e) => { if (!box.contains(e.target)) box.classList.remove('is-open'); });
    ll.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lang]'); if (!b) return;
      lang = b.dataset.lang; cur = LANGS[idx()].cur; apply(); setTimeout(() => box.classList.remove('is-open'), 250);
    });
    document.querySelector('[data-cur-list]').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cur]'); if (!b) return; cur = b.dataset.cur; apply();
    });
    apply();
  }

  return { mount, t, fmt, onChange: (f) => subs.push(f), get cur() { return cur; }, apply };
})();
