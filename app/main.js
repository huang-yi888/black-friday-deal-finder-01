import { deals } from './data.js';
import { home, detail } from './views.js';

const app = document.getElementById('app');
const state = { q: '', cat: 'All', sort: 'discount' };

function render() {
  const m = location.hash.match(/^#\/deal\/(.+)$/);
  if (m) {
    const d = deals.find((x) => x.id === m[1]);
    app.innerHTML = d ? detail(d) : '<p class="empty">Deal not found. <a href="#/">Back to all deals</a></p>';
    return;
  }
  app.innerHTML = home(state);
  const q = document.getElementById('q');
  q.addEventListener('input', () => { state.q = q.value; const pos = q.selectionStart; render(); const nq = document.getElementById('q'); nq.focus(); nq.setSelectionRange(pos, pos); });
  document.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => { state.cat = b.dataset.cat; render(); }));
  document.getElementById('sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
}
addEventListener('hashchange', render);
render();
