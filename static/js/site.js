(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    if (theme !== 'dark' && theme !== 'light') return;
    root.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }

  function currentTheme() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  // Restore on load (in case head script didn't run, or after navigation)
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      root.dataset.theme = 'dark';
    }
  } catch (e) {}

  toggle?.addEventListener('click', () => {
    applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
  });

  // Keep theme in sync when switching browser tabs
  window.addEventListener('storage', (e) => {
    if (e.key === 'theme' && (e.newValue === 'dark' || e.newValue === 'light')) {
      root.dataset.theme = e.newValue;
    }
  });

  // Re-apply when tab becomes visible again (fixes some browsers restoring old DOM)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') {
        root.dataset.theme = saved;
      }
    } catch (e) {}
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
    const hits = index.filter(x => (x.title + ' ' + (x.description || '') + ' ' + (x.tags || []).join(' ')).toLocaleLowerCase().includes(q)).slice(0, 10);
    if (!hits.length) { box.innerHTML = '<div class="search-empty">نتیجه‌ای پیدا نشد.</div>'; return; }
    hits.forEach(hit => {
      const a = document.createElement('a');
      a.className = 'search-result';
      a.href = hit.url;
      a.textContent = hit.title;
      box.appendChild(a);
    });
  });
  document.addEventListener('click', e => {
    if (box && !input.parentElement.contains(e.target)) {
      box.remove();
      box = null;
    }
  });
})();
