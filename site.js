/* legalemu.me: theme button and the before/after tabs. Every page works without this file. */
{
const root = document.documentElement, btn = document.getElementById('theme');
btn?.addEventListener('click', () => {
  const now = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = now === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

const tabs = [...document.querySelectorAll('[role=tab]')];
const pick = t => tabs.forEach(x => {
  const on = x === t;
  x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
  document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
});
tabs.forEach((t, i) => {
  t.addEventListener('click', () => pick(t));
  t.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = tabs[(i + 1) % tabs.length]; pick(n); n.focus();
  });
});
}
