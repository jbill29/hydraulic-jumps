function showChapter() {
  const panels = [...document.querySelectorAll('.chapter')];
  const target = document.getElementById(location.hash.slice(1));
  const active = target?.closest('.chapter') || panels[0];
  for (const panel of panels) panel.hidden = panel !== active;
  for (const link of document.querySelectorAll('.chapters a')) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
}
showChapter();
window.addEventListener('hashchange', showChapter);
