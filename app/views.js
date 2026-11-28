import { deals } from './data.js';

const money = (v) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
const off = (d) => Math.round((1 - d.price / d.was) * 100);
const save = (d) => d.was - d.price;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function card(d) {
  return `<article class="card">
    <div class="card-top"><span class="cat">${esc(d.category)}</span><span class="badge">-${off(d)}%</span></div>
    <h3><a href="#/deal/${d.id}">${esc(d.title)}</a></h3>
    <p class="store">${esc(d.store)}</p>
    <p class="price">${money(d.price)} <s>${money(d.was)}</s></p>
    <p class="save">You save ${money(save(d))}</p>
    <p class="meta">Checked 2026-11-28 · <a href="${d.sourceUrl}" target="_blank" rel="noopener">source</a></p>
    <a class="btn" href="${d.url}" target="_blank" rel="noopener">View at ${esc(d.store)}</a>
  </article>`;
}

export function home(state) {
  const cats = ['All', ...new Set(deals.map((d) => d.category))];
  let list = deals.filter((d) =>
    (state.cat === 'All' || d.category === state.cat) &&
    (d.title + ' ' + d.store + ' ' + d.category).toLowerCase().includes(state.q.toLowerCase()));
  const sorters = {
    discount: (a, b) => off(b) - off(a),
    savings: (a, b) => save(b) - save(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
  };
  list = [...list].sort(sorters[state.sort] || sorters.discount);
  const avg = Math.round(deals.reduce((s, d) => s + off(d), 0) / deals.length);
  const best = [...deals].sort((a, b) => off(b) - off(a))[0];
  const biggest = [...deals].sort((a, b) => save(b) - save(a))[0];
  return `
  <section class="stats">
    <div><strong>${deals.length}</strong><span>checked deals</span></div>
    <div><strong>${avg}%</strong><span>average discount</span></div>
    <div><strong>-${off(best)}%</strong><span>deepest cut: ${esc(best.title)}</span></div>
    <div><strong>${money(save(biggest))}</strong><span>biggest saving: ${esc(biggest.title)}</span></div>
  </section>
  <section class="controls">
    <input id="q" type="search" placeholder="Search products or stores…" value="${esc(state.q)}" aria-label="Search deals">
    <div class="chips">${cats.map((c) => `<button data-cat="${esc(c)}" class="${c === state.cat ? 'on' : ''}">${esc(c)}</button>`).join('')}</div>
    <label>Sort <select id="sort">
      <option value="discount" ${state.sort === 'discount' ? 'selected' : ''}>Biggest % off</option>
      <option value="savings" ${state.sort === 'savings' ? 'selected' : ''}>Biggest $ saving</option>
      <option value="low" ${state.sort === 'low' ? 'selected' : ''}>Price: low to high</option>
      <option value="high" ${state.sort === 'high' ? 'selected' : ''}>Price: high to low</option>
    </select></label>
  </section>
  <p class="count">${list.length} deal${list.length === 1 ? '' : 's'} shown</p>
  <section class="grid">${list.map(card).join('') || '<p class="empty">No deals match — try another search.</p>'}</section>`;
}

export function detail(d) {
  return `<section class="detail">
    <a class="back" href="#/">← All deals</a>
    <span class="cat">${esc(d.category)}</span>
    <h2>${esc(d.title)}</h2>
    <p class="store">Sold by ${esc(d.store)}</p>
    <p class="price big">${money(d.price)} <s>${money(d.was)}</s> <span class="badge">-${off(d)}%</span></p>
    <div class="bar"><i style="width:${off(d)}%"></i></div>
    <p>You save <strong>${money(save(d))}</strong> off the usual ${money(d.was)} price.</p>
    <dl>
      <dt>Sale price</dt><dd>${money(d.price)}</dd>
      <dt>Usual price</dt><dd>${money(d.was)}</dd>
      <dt>Store</dt><dd>${esc(d.store)}</dd>
      <dt>Checked</dt><dd>2026-11-28</dd>
      <dt>Source</dt><dd><a href="${d.sourceUrl}" target="_blank" rel="noopener">${esc(d.source)}</a></dd>
    </dl>
    <a class="btn wide" href="${d.url}" target="_blank" rel="noopener">View this deal at ${esc(d.store)}</a>
    <p class="meta">Price read from the dated source above on 2026-11-28; the store price may have changed since.</p>
  </section>`;
}
