(() => {
  const button = document.querySelector('.theme');
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = localStorage.getItem('am-theme'); } catch {}
  function show(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(dark));
  }
  show(saved ? saved === 'dark' : preference.matches);
  button.hidden = false;
  button.addEventListener('click', () => {
    show(root.dataset.theme !== 'dark');
    try { localStorage.setItem('am-theme', root.dataset.theme); } catch {}
  });
  // Keep links to the original analytics sections useful.
  if (document.getElementById('programme') && ['#projects', '#process'].includes(location.hash)) {
    location.replace('analytics/' + location.hash);
  }
})();
