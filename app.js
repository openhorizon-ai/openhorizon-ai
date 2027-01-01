{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const cad = n => `$${n}`;
const gear = Object.fromEntries(SPORTS.flatMap(s => s.gear.map(([id, name, colour, price]) => [id, { id, name, colour, price, sport: s.name }])));

const LOCK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 7V5a4 4 0 0 1 8 0v2h1v7H3V7zm1.5 0h5V5a2.5 2.5 0 0 0-5 0z"/></svg>';

// ---------- Sport sections ----------
$('views').innerHTML = SPORTS.map(s => `
<section class="sport" id="${s.id}" data-view hidden aria-labelledby="${s.id}-h">
  <div class="scene">
    <img src="assets/${s.id}.jpg" alt="${s.alt}" width="1600" height="1000" loading="lazy" style="object-position:${s.focus}">
    <canvas data-mist="${s.id}" aria-hidden="true" style="object-position:${s.focus}"></canvas>
    <div class="copy"><h1 id="${s.id}-h">${s.name}</h1><p>${s.line}</p></div>
  </div>
  <div class="groups"><div class="wrap">
    <div class="lead"><h3>Training</h3><p>${s.note}</p></div>
    <ul>
      <li><b>${TRAINING.name}</b><span>Group session</span><span>${TRAINING.length}</span><span>${cad(TRAINING.price)} per person</span><a href="#train">Request a spot</a></li>
      <li class="off"><b>${s.name} groups</b><span>${LOCK}Coming soon</span></li>
    </ul>
  </div></div>
  <div class="gear"><div class="wrap">
    <h3>Physics-based ${s.name.toLowerCase()} apparel</h3>
    <div class="grid">${s.gear.map(([id, n, c, p]) => `<button type="button" class="item" data-item="${id}"><img src="assets/${id}.jpg" alt="" width="960" height="1200" loading="lazy"><b>${n}</b><span class="price">${cad(p)}</span><span class="col">${c}</span><span class="law"><i>${PHYSICS[id][1]}</i>${PHYSICS[id][0]}</span></button>`).join('')}</div>
  </div></div>
</section>`).join('');

$('soonList').innerHTML = SOON.map(([id, n, alt]) => `<li aria-disabled="true"><img src="assets/${id}.jpg" alt="${alt}" width="800" height="1000" loading="lazy"><div><h3>${n}</h3><span>${LOCK}Coming soon</span></div></li>`).join('');

$('tiles').innerHTML = SPORTS.map(s => `<a href="#${s.id}"><img src="assets/${s.id}.jpg" alt="" width="1600" height="1000" loading="lazy"><b>${s.name}</b><span>Shop apparel</span></a>`).join('');
$('laws').innerHTML = FEATURED.map(id => `<li><button type="button" data-item="${id}"><i>${PHYSICS[id][1]}</i><span><b>${PHYSICS[id][0]}</b>${gear[id].name}</span></button></li>`).join('');

document.querySelectorAll('[data-price]').forEach(e => { e.textContent = cad(TRAINING.price); });

// ---------- Tabs: training and each sport are views, chosen by the address (#soccer) so links and Back work ----------
const nav = $('nav');
nav.innerHTML = '<a href="#train">Training</a>' + SPORTS.map(s => `<a href="#${s.id}">${s.name}</a>`).join('') +
  SOON.map(([, n]) => `<span class="locked" aria-disabled="true" title="Coming soon">${LOCK}${n}<small>, coming soon</small></span>`).join('');
const head = $('head');
const onScroll = () => head.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
function route() {
  const el = document.getElementById(location.hash.slice(1)) || $('home');
  const view = el.closest('[data-view]') || $('home');
  document.querySelectorAll('[data-view]').forEach(v => { v.hidden = v !== view; });
  document.querySelectorAll('header a, footer nav a').forEach(a => a.getAttribute('href') === '#' + view.id && !a.matches('.logo') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const tab = nav.querySelector('[aria-current]');
  nav.scrollTo({ left: tab ? tab.offsetLeft - nav.clientWidth / 2 + tab.offsetWidth / 2 : 0 });
  const sport = SPORTS.find(s => s.id === view.id);
  document.title = sport ? `${sport.name} | NVRSAYNVR` : view.id === 'train' ? 'Fitness training | NVRSAYNVR' : 'NVRSAYNVR';
  if (el === view) scrollTo({ top: 0, behavior: 'instant' }); else el.scrollIntoView();
  onScroll();
}
addEventListener('hashchange', route);
// Clicking the tab you are already on returns to its top.
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); route(); } });

// ---------- Bag ----------
const KEY = 'nvrsaynvr-bag';
let bag = [];
try { bag = (JSON.parse(localStorage.getItem(KEY)) || []).filter(l => gear[l.id] && SIZES.includes(l.size) && l.qty > 0); } catch {}
const saveBag = () => { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch {} drawBag(); };
function drawBag() {
  const n = bag.reduce((a, l) => a + l.qty, 0), sum = bag.reduce((a, l) => a + l.qty * gear[l.id].price, 0);
  $('bagCount').textContent = n;
  $('bagBtn').setAttribute('aria-label', `Bag, ${n} item${n === 1 ? '' : 's'}`);
  $('bagBody').innerHTML = !n ? '<p class="empty">Your bag is empty.</p><button type="button" class="btn navy" data-close>Keep browsing</button>' :
    `<ul>${bag.map((l, i) => { const g = gear[l.id]; return `<li><img src="assets/${g.id}.jpg" alt=""><div><b>${g.name}</b><span>${g.colour}, size ${l.size}</span><div class="qty"><button type="button" data-q="${i}:-1" aria-label="Remove one ${g.name}">−</button><span>${l.qty}</span><button type="button" data-q="${i}:1" aria-label="Add one ${g.name}">+</button></div></div><span>${cad(g.price * l.qty)}</span></li>`; }).join('')}</ul>
     <p class="total"><span>Subtotal</span><b>${cad(sum)} CAD</b></p>
     <button type="button" class="btn navy" disabled>Checkout opens at launch</button>`;
}
$('bagBody').addEventListener('click', e => {
  const b = e.target.closest('[data-q]'); if (!b) return;
  const [i, d] = b.dataset.q.split(':').map(Number);
  bag[i].qty += d; if (bag[i].qty < 1) bag.splice(i, 1);
  saveBag(); ($('bagBody').querySelector(`[data-q="${i}:${d}"]`) || $('bag').querySelector('[data-close]')).focus();
});
$('bagBtn').onclick = () => $('bag').showModal();
drawBag();

// ---------- Product ----------
function openItem(id) {
  const g = gear[id];
  $('pBody').innerHTML = `<img src="assets/${id}.jpg" alt="${g.name} in ${g.colour}"><div class="info">
    <button type="button" class="x" data-close>Close</button>
    <span>${g.sport}</span><h2 id="pName">${g.name}</h2><p>${g.colour}</p><p class="big">${cad(g.price)} CAD</p>
    <fieldset><legend>Size</legend><div class="pills">${SIZES.map(z => `<label><input type="radio" name="size" value="${z}" id="size-${z}" ${z === 'M' ? 'checked' : ''}><span>${z}</span></label>`).join('')}</div></fieldset>
    <button type="button" class="btn red" id="pAdd">Add to bag</button>
    <div class="why"><i>${PHYSICS[id][1]}</i><h3>${PHYSICS[id][0]}</h3><p>${PHYSICS[id][2]}</p></div></div>`;
  $('pAdd').onclick = () => {
    const size = $('pBody').querySelector('input:checked').value, l = bag.find(l => l.id === id && l.size === size);
    l ? l.qty++ : bag.push({ id, size, qty: 1 });
    saveBag(); $('product').close(); $('bag').showModal();
  };
  $('product').showModal();
}
document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('[data-close]') || t.tagName === 'DIALOG') return t.closest('dialog')?.close();
  const item = t.closest('[data-item]'); if (item) return openItem(item.dataset.item);
});

// ---------- Training request ----------
$('fWhen').innerHTML = ['Mornings', 'Afternoons', 'Evenings', 'Weekends'].map(w => `<label><input type="checkbox" id="when-${w.toLowerCase()}" value="${w}"><span>${w}</span></label>`).join('');
const people = () => Math.min(20, Math.max(1, Math.round(+$('fPeople').value) || 1));
const heads = n => `${n} ${n === 1 ? 'person' : 'people'}`;
function total() {
  const n = people();
  $('fTotal').textContent = `${cad(n * TRAINING.price)} CAD`;
  $('fEach').textContent = `${heads(n)}, ${TRAINING.length}`;
}
$('fPeople').oninput = total;
$('fPeople').onchange = () => { $('fPeople').value = people(); total(); };
document.querySelectorAll('[data-step]').forEach(b => { b.onclick = () => { $('fPeople').value = Math.min(20, Math.max(1, people() + +b.dataset.step)); total(); }; });
total();
const msg = (t, bad) => { $('fMsg').textContent = t; $('fMsg').classList.toggle('bad', !!bad); };
$('form').onsubmit = e => {
  e.preventDefault();
  for (const [id, m] of [['fName', 'Enter your name.'], ['fEmail', 'Enter an email address like name@example.com.']]) {
    const f = $(id), bad = !f.checkValidity() || !f.value.trim(); f.toggleAttribute('aria-invalid', bad);
    if (bad) { f.setAttribute('aria-invalid', 'true'); f.focus(); return msg(m, true); }
  }
  // TODO before launch: send this to a booking service. Nothing leaves the browser today.
  msg(`Your details look good: ${heads(people())}, ${cad(people() * TRAINING.price)} for the hour. This is a preview, so the request hasn’t been sent; online booking opens at launch.`);
};

// Keep a half-written request if the hosted preview reloads.
const hot = window.claude?.hot;
const KEEP = ['fPeople', 'fName', 'fEmail', 'fNote'];
hot?.snapshot(() => ({ v: KEEP.map(i => $(i).value), w: [...document.querySelectorAll('#fWhen :checked')].map(i => i.id) }));
hot?.ready?.(d => { if (d?.w) { KEEP.forEach((i, k) => { $(i).value = d.v[k]; }); d.w.forEach(i => { $(i).checked = true; }); total(); } });
route();
}
