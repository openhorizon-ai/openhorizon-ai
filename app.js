{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const cad = n => `$${n}`;
const gear = Object.fromEntries(SPORTS.flatMap(s => s.gear.map(([id, name, colour, price]) => [id, { id, name, colour, price, sport: s.name }])));

// ---------- Sport sections ----------
$('sports').innerHTML = SPORTS.map(s => `
<section class="sport" id="${s.id}" aria-labelledby="${s.id}-h">
  <div class="scene">
    <img src="assets/${s.id}.jpg" alt="${s.alt}" width="1600" height="1000" loading="lazy" style="object-position:${s.focus}">
    <div class="copy"><h2 id="${s.id}-h">${s.name}</h2><p>${s.line}</p></div>
  </div>
  <div class="groups"><div class="wrap">
    <div class="lead"><h3>Group training</h3><p>${s.note}</p></div>
    <ul>${s.groups.map(([n, l, t, c], i) => `<li><b>${n}</b><span>${l}</span><span>${t}</span><span>Up to ${c} players</span><button type="button" data-group="${s.id}:${i}" aria-label="Request a spot in ${s.name} ${n}">Request a spot</button></li>`).join('')}</ul>
  </div></div>
  <div class="gear"><div class="wrap">
    <h3>${s.name} apparel</h3>
    <div class="grid">${s.gear.map(([id, n, c, p]) => `<button type="button" class="item" data-item="${id}"><img src="assets/${id}.jpg" alt="" width="960" height="1200" loading="lazy"><b>${n}</b><span class="price">${cad(p)}</span><span class="col">${c}</span></button>`).join('')}</div>
  </div></div>
</section>`).join('');

$('soonList').innerHTML = SOON.map(([id, n, alt]) => `<li aria-disabled="true"><img src="assets/${id}.jpg" alt="${alt}" width="800" height="1000" loading="lazy"><div><h3>${n}</h3><span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 7V5a4 4 0 0 1 8 0v2h1v7H3V7zm1.5 0h5V5a2.5 2.5 0 0 0-5 0z"/></svg>Coming soon</span></div></li>`).join('');

// ---------- Header ----------
const head = $('top'), menu = $('menuBtn');
const onScroll = () => head.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const setMenu = o => { head.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); };
menu.onclick = () => setMenu(!head.classList.contains('open'));
$('nav').onclick = () => setMenu(false);
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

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
    <button type="button" class="btn red" id="pAdd">Add to bag</button></div>`;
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
  const g = t.closest('[data-group]'); if (g) {
    const [s, i] = g.dataset.group.split(':'); pick(s, i);
    $('train').scrollIntoView(); $('fName').focus({ preventScroll: true });
  }
});

// ---------- Training request ----------
$('fSport').innerHTML = SPORTS.map((s, i) => `<label><input type="radio" name="sport" id="sport-${s.id}" value="${s.id}" ${i ? '' : 'checked'}><span>${s.name}</span></label>`).join('');
function groups(id, i = 0) {
  $('fGroup').innerHTML = SPORTS.find(s => s.id === id).groups.map(([n, l, t]) => `<option>${n}, ${l.toLowerCase()}, ${t}</option>`).join('');
  $('fGroup').selectedIndex = i;
}
function pick(id, i) { $('sport-' + id).checked = true; groups(id, +i); $('fMsg').textContent = ''; }
$('fSport').onchange = e => groups(e.target.value);
groups('basketball');
const msg = (t, bad) => { $('fMsg').textContent = t; $('fMsg').classList.toggle('bad', !!bad); };
$('form').onsubmit = e => {
  e.preventDefault();
  for (const [id, m] of [['fName', 'Enter your name.'], ['fEmail', 'Enter an email address like name@example.com.']]) {
    const f = $(id), bad = !f.checkValidity() || !f.value.trim(); f.toggleAttribute('aria-invalid', bad);
    if (bad) { f.setAttribute('aria-invalid', 'true'); f.focus(); return msg(m, true); }
  }
  // TODO before launch: send this to a booking service. Nothing leaves the browser today.
  msg('Your details look good. This is a preview, so the request hasn’t been sent; online booking opens at launch.');
};

// Keep a half-written request if the hosted preview reloads.
const hot = window.claude?.hot;
hot?.snapshot(() => ({ s: document.querySelector('[name=sport]:checked').value, g: $('fGroup').selectedIndex, v: ['fName', 'fEmail', 'fNote'].map(i => $(i).value) }));
hot?.ready?.(d => { if (d?.s) { pick(d.s, d.g); ['fName', 'fEmail', 'fNote'].forEach((i, k) => $(i).value = d.v[k]); } });
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
