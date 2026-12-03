(() => {
  const THEME_KEY = 'inkling-blog-theme';
  const LANG_KEY = 'inkling-blog-lang';
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const metaTheme = document.getElementById('meta-theme');
  const langBtns = [...document.querySelectorAll('[data-set-lang]')];

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch {} },
  };

  function applyTheme(theme) {
    const dark = theme === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#121316' : '#FFFFFF');
    if (!themeBtn) return;
    themeBtn.setAttribute('aria-pressed', String(dark));
    for (const label of themeBtn.querySelectorAll('.theme-label')) {
      const zh = label.dataset.i18n === 'zh';
      label.textContent = dark ? (zh ? '浅色' : 'Light') : (zh ? '深色' : 'Dark');
    }
  }

  function applyLang(lang) {
    const en = lang === 'en';
    root.dataset.lang = en ? 'en' : 'zh';
    root.lang = en ? 'en' : 'zh-CN';
    for (const b of langBtns) b.setAttribute('aria-pressed', String(b.dataset.setLang === root.dataset.lang));
  }

  applyTheme(root.dataset.theme);
  applyLang(root.dataset.lang);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
      store.set(THEME_KEY, root.dataset.theme);
    });
  }

  for (const b of langBtns) {
    b.addEventListener('click', () => {
      applyLang(b.dataset.setLang);
      store.set(LANG_KEY, root.dataset.lang);
    });
  }

  const colorScheme = matchMedia('(prefers-color-scheme: dark)');
  colorScheme.addEventListener('change', (e) => {
    if (store.get(THEME_KEY)) return;
    applyTheme(e.matches ? 'dark' : 'light');
  });

  window.addEventListener('storage', (e) => {
    if (e.key === THEME_KEY && e.newValue) applyTheme(e.newValue);
    if (e.key === LANG_KEY && e.newValue) applyLang(e.newValue);
  });

  const tocLinks = [...document.querySelectorAll('.ar-toc a')];
  const sections = tocLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const id = '#' + e.target.id;
        for (const a of tocLinks) a.classList.toggle('active', a.getAttribute('href') === id);
      }
    }, { rootMargin: '-15% 0px -70% 0px' });
    for (const s of sections) io.observe(s);
  }
})();
