import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource-variable/dm-sans';
import './style.css';
import { categories, money, productPhoto, products, views } from './catalog.js';
import { icon } from './icons.js';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const productById = new Map(products.map(product => [product.id, product]));
const catalog = { audience: 'Todas', category: 'Todas', order: 'featured' };
const storageKey = 'orla.sacola.v1';
const phone = '5571983789492';
const bagDialog = $('#bag-dialog');
const productDialog = $('#product-dialog');
const searchDialog = $('#search-dialog');
const closeButton = '<button class="icon-button close" data-close aria-label="Fechar">' + icon('close') + '</button>';
const normalize = str => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
let bag = loadBag();

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return Object.fromEntries(Object.entries(saved).filter(([id, qty]) => productById.has(id) && Number.isSafeInteger(qty) && qty > 0 && qty <= 99));
  } catch { return {}; }
}

function updateCounts() {
  const count = Object.values(bag).reduce((a, b) => a + b, 0);
  $$('.bag-count').forEach(el => { el.textContent = count; });
  $$('[data-bag]').forEach(el => el.setAttribute('aria-label', `Abrir sacola, ${count} ${count === 1 ? 'peça' : 'peças'}`));
}

function setQty(id, qty) {
  if (!productById.has(id)) return;
  if (qty <= 0) delete bag[id];
  else bag[id] = Math.min(qty, 99);
  try { localStorage.setItem(storageKey, JSON.stringify(bag)); } catch { /* A sacola continua disponível nesta página. */ }
  updateCounts();
}

function card(product) {
  return `<article class="product">
    <button class="product-photo" data-product="${product.id}" aria-label="Ver fotos e detalhes de ${product.name}">
      <img src="${productPhoto(product.id)}" loading="lazy" width="720" height="720" alt="${product.name} em fundo claro">
    </button>
    <div class="product-info"><p class="item-meta">${product.detail}</p>
    <h3><button data-product="${product.id}">${product.name}</button></h3><p class="price">${money(product.price)}</p></div>
    <button class="quick-add" data-add="${product.id}" aria-label="Adicionar ${product.name} à sacola">${icon('plus')}</button>
  </article>`;
}

function renderCatalog() {
  let list = products.filter(p => (catalog.audience === 'Todas' || p.audience === catalog.audience) && (catalog.category === 'Todas' || p.category === catalog.category));
  if (catalog.order !== 'featured') list.sort((a, b) => (a.price - b.price) * (catalog.order === 'asc' ? 1 : -1));
  $('.products').innerHTML = list.length ? list.map(card).join('') : '<p class="empty-result">Nenhuma joia nesta seleção. <button id="reset-empty" class="underlined">Ver todas as peças</button></p>';
  $('.result-count').textContent = `${list.length} ${list.length === 1 ? 'peça' : 'peças'}`;
  $$('.categories button').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.category === catalog.category)));
  $$('.desktop-nav a').forEach(el => el.dataset.audience === catalog.audience ? el.setAttribute('aria-current','page') : el.removeAttribute('aria-current'));
  const labels = [catalog.audience, catalog.category].filter(v => v !== 'Todas');
  $('.filter-summary').hidden = !labels.length;
  $('.filter-summary span').textContent = labels.join(' · ');
}

function openDialog(dialog) {
  $$('dialog[open]').filter(d => d !== dialog).forEach(d => d.close());
  if (!dialog.open) dialog.showModal();
}

function showProduct(id) {
  const p = productById.get(id);
  if (!p) return;
  productDialog.innerHTML = `${closeButton}<div class="product-detail">
    <div class="gallery"><img class="large-photo" src="${productPhoto(id)}" alt="${p.name} — Estúdio" width="720" height="720">
    <div class="thumbnails" aria-label="Fotos da peça">${Object.entries(views).map(([view, label]) => `<button data-view="${view}" data-id="${id}" aria-pressed="${view === 'studio'}"><img src="${productPhoto(id,view)}" alt="" width="80" height="80"><span>${label}</span></button>`).join('')}</div></div>
    <div class="detail-copy"><p class="eyebrow">${p.audience} · ${p.category}</p>
    <h2 id="product-title">${p.name}</h2><p class="detail-price">${money(p.price)}</p><p class="description">${p.description}</p>
    <button class="primary" data-add="${p.id}">${icon('bag')}Adicionar à sacola</button></div></div>`;
  openDialog(productDialog);
}

function orderUrl(items, total) {
  const lines = items.map(([p,q]) => `${q} × ${p.name} (${money(p.price)} cada) — ${money(p.price * q)}`);
  const message = ['Olá, Orla! Gostaria de pedir estas joias:', '', ...lines, '', 'Total das peças: ' + money(total)].join('\n');
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function showBag() {
  const items = Object.entries(bag).map(([id, q]) => [productById.get(id), q]);
  const total = items.reduce((sum, [p,q]) => sum + p.price * q, 0);
  bagDialog.innerHTML = `<div class="dialog-heading"><h2 id="bag-title">Sua sacola</h2>${closeButton}</div>` + (items.length ? `
    <div class="bag-items">${items.map(([p,q]) => `<article class="bag-row"><img src="${productPhoto(p.id)}" alt="" width="84" height="84">
    <div class="bag-line"><span class="item-meta">${p.detail}</span><h3>${p.name}</h3><div class="quantity"><button data-change="-1" data-id="${p.id}" aria-label="Diminuir quantidade de ${p.name}">${icon('minus')}</button><span>${q}</span><button data-change="1" data-id="${p.id}" ${q === 99 ? 'disabled' : ''} aria-label="Aumentar quantidade de ${p.name}">${icon('plus')}</button></div></div>
    <div class="bag-line-end"><strong>${money(p.price*q)}</strong><button class="icon-button" data-remove="${p.id}" aria-label="Remover ${p.name}">${icon('trash')}</button></div></article>`).join('')}</div>
    <div class="bag-bottom"><p class="total"><span>Total das peças</span><strong>${money(total)}</strong></p><p>Confira sua seleção e envie o pedido na conversa com a Orla.</p>
    <a class="primary" href="${orderUrl(items,total)}" target="_blank" rel="noopener noreferrer">${icon('chat')}Enviar pedido pelo WhatsApp</a><button class="continue" data-close>Continuar escolhendo</button></div>` :
    `<div class="empty-bag">${icon('bag')}<h3>Sua sacola está vazia</h3><p>Escolha as joias que deseja pedir.</p><a href="#catalogo" class="primary" data-close>Explorar catálogo</a></div>`);
  openDialog(bagDialog);
}

function renderSearch(query) {
  const tokens = normalize(query.trim()).split(/\s+/);
  const matches = products.filter(p => tokens.every(t => normalize([p.name,p.detail,p.category,p.audience,p.description].join(' ')).includes(t)));
  $('.search-results').innerHTML = matches.length ? matches.map(p => `<button data-product="${p.id}"><img src="${productPhoto(p.id)}" alt="" width="56" height="56"><span>${p.name}<small>${p.detail}</small></span><strong>${money(p.price)}</strong></button>`).join('') : '<p>Nenhuma joia encontrada. Experimente outro nome ou acabamento.</p>';
}

function showSearch() {
  searchDialog.innerHTML = `<div class="dialog-heading"><h2 id="search-title">Buscar joias</h2>${closeButton}</div><label class="search-field">${icon('search')}<input type="search" id="search-input" placeholder="Nome, categoria ou acabamento" aria-label="Buscar no catálogo" autocomplete="off"></label><div class="search-results"></div>`;
  renderSearch('');
  openDialog(searchDialog);
  $('#search-input').focus();
}

document.addEventListener('click', event => {
  const target = event.target.closest('button, a');
  if (!target) return;
  const data = target.dataset;
  if ('close' in data) target.closest('dialog')?.close();
  else if ('audience' in data) {
    catalog.audience = data.audience;
    catalog.category = 'Todas';
    renderCatalog();
  } else if ('category' in data) {
    catalog.category = data.category;
    renderCatalog();
  } else if (target.id === 'clear-filter' || target.id === 'reset-empty') {
    catalog.audience = catalog.category = 'Todas';
    renderCatalog();
  } else if ('product' in data) showProduct(data.product);
  else if ('add' in data) {
    setQty(data.add, (bag[data.add] || 0) + 1);
    showBag();
  } else if ('change' in data || 'remove' in data) {
    const id = data.id || data.remove;
    setQty(id, data.remove ? 0 : bag[id] + Number(data.change));
    showBag();
    (bagDialog.querySelector(`[data-id="${id}"][data-change="${data.change}"]:enabled`) || bagDialog.querySelector('[data-close]')).focus();
  } else if ('bag' in data) showBag();
  else if ('search' in data) showSearch();
  else if ('view' in data) {
    $('.large-photo').src = productPhoto(data.id, data.view);
    $('.large-photo').alt = productById.get(data.id).name + ' — ' + views[data.view];
    $$('.thumbnails button').forEach(b => b.setAttribute('aria-pressed', String(b === target)));
  } else if ('slide' in data) {
    const panel = $$('.panel')[Number(data.slide)];
    $('.campaign-track').scrollTo({left: panel.offsetLeft - $('.panel').offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
});

$$('dialog').forEach(dialog => dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
}));
document.addEventListener('input', e => { if (e.target.id === 'search-input') renderSearch(e.target.value); });
$('#order').addEventListener('change', e => { catalog.order = e.target.value; renderCatalog(); });
window.addEventListener('storage', event => {
  if (event.key !== storageKey && event.key !== null) return;
  bag = loadBag();
  updateCounts();
  if (bagDialog.open) showBag();
});

const track = $('.campaign-track');
track.addEventListener('scroll', () => {
  const panels = $$('.panel');
  const index = panels.reduce((closest, p, i) =>
    Math.abs(p.offsetLeft - panels[0].offsetLeft - track.scrollLeft) < Math.abs(panels[closest].offsetLeft - panels[0].offsetLeft - track.scrollLeft) ? i : closest, 0);
  $$('.dots button').forEach((b,i) => b.setAttribute('aria-pressed',String(i === index)));
}, {passive:true});
$$('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon); });
$('.categories').innerHTML = categories.map(([category, key]) => `<button data-category="${category}">${icon(key)}${category}</button>`).join('');
renderCatalog();
updateCounts();
