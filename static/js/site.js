(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');

  toggle?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', root.dataset.theme);
  });

  const input = document.getElementById('search');
  if (!input) return;
  let index = [];
  fetch((document.querySelector('link[rel="alternate"]')?.href) || '/index.json')
    .then(r => r.json()).then(data => { index = data; }).catch(() => {});

  let box;
  input.addEventListener('input', () => {
    if (!box) {
      box = document.createElement('div');
      box.className = 'search-results';
      input.parentElement.appendChild(box);
    }
    const q = input.value.trim().toLocaleLowerCase();
    box.innerHTML = '';
    if (!q) { box.remove(); box = null; return; }
    const hits = index.filter(x => (x.title + ' ' + (x.description || '') + ' ' + (x.tags || []).join(' ')).toLocaleLowerCase().includes(q)).slice(0,10);
    if (!hits.length) { box.innerHTML = '<div class="search-empty">نتیجه‌ای پیدا نشد.</div>'; return; }
    hits.forEach(hit => {
      const a = document.createElement('a');
      a.className = 'search-result';
      a.href = hit.url;
      a.textContent = hit.title;
      box.appendChild(a);
    });
  });
  document.addEventListener('click', e => { if (box && !input.parentElement.contains(e.target)) { box.remove(); box=null; } });
})();