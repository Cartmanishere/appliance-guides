'use strict';

const filters = new Map();
const normalize = value => value.normalize('NFKC').toLowerCase();

for (const block of document.querySelectorAll('[data-filter]')) {
  const controls = block.querySelector('[data-controls]');
  const query = controls.querySelector('[data-query]');
  const category = controls.querySelector('[data-category]');
  const count = controls.querySelector('[data-count]');
  const empty = block.querySelector('[data-empty]');
  const entries = Array.from(block.querySelectorAll('[data-item]'), item => ({
    item,
    number: Number(item.id.match(/^menu-(\d+)$/)?.[1] ?? (item.cells?.[0].textContent)),
    text: normalize(item.dataset.search),
  }));

  function applyFilter() {
    const value = normalize(query.value).trim();
    const menu = value.match(/^(?:menu\s+)?(\d+)$/);
    const terms = value.split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const {item, number, text} of entries) {
      const matches = menu ? number === Number(menu[1]) : terms.every(term => text.includes(term));
      item.hidden = !(matches && (!category.value || category.value === item.dataset.group));
      if (!item.hidden) visible++;
    }
    count.textContent = `${visible} of ${entries.length} ${block.dataset.filter}`;
    empty.hidden = visible !== 0;
    const list = block.querySelector('.table-scroll');
    if (list) list.scrollTop = 0;
  }

  function clearFilter() {
    query.value = '';
    category.value = '';
    applyFilter();
  }

  query.addEventListener('input', applyFilter);
  category.addEventListener('change', applyFilter);
  controls.querySelector('[data-clear]').addEventListener('click', () => {
    clearFilter();
    query.focus();
  });
  filters.set(block, clearFilter);
  applyFilter();
  controls.hidden = false;
}

function revealHash() {
  let id;
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  if (!target || target.tagName !== 'DETAILS') return;
  if (target.hidden) filters.get(target.closest('[data-filter]'))?.();
  target.open = true;
  requestAnimationFrame(() => target.scrollIntoView({block: 'start'}));
}
window.addEventListener('hashchange', revealHash);
// A link to the current fragment does not fire hashchange.
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) revealHash();
});
revealHash();

const print = document.getElementById('print');
print.hidden = false;
print.addEventListener('click', () => window.print());
let printState;
window.addEventListener('beforeprint', () => {
  if (printState) return;
  const details = Array.from(document.querySelectorAll('details'), item => [item, item.open]);
  const hidden = Array.from(document.querySelectorAll('[data-item][hidden]'));
  printState = {details, hidden};
  for (const [item] of details) item.open = true;
  for (const item of hidden) item.hidden = false;
});
window.addEventListener('afterprint', () => {
  if (!printState) return;
  for (const [item, open] of printState.details) item.open = open;
  for (const item of printState.hidden) item.hidden = true;
  printState = null;
});

if ('IntersectionObserver' in window) {
  const links = Array.from(document.querySelectorAll('.topbar nav a'));
  const observer = new IntersectionObserver(entries => {
    const visible = entries.find(entry => entry.isIntersecting);
    if (visible) {
      for (const link of links) {
        if (link.hash === `#${visible.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }, {rootMargin: '-14% 0px -68% 0px'});
  for (const link of links) observer.observe(document.querySelector(link.hash));
}
