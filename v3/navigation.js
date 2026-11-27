function showChapter() {
  const panels = [...document.querySelectorAll('.chapter')];
  const target = document.getElementById(location.hash.slice(1));
  const active = target?.closest('.chapter') || panels[0];
  const hasGraphs = active.id === 'simulation' || active.id === 'applications';
  document.getElementById('flow-workspace').hidden = !hasGraphs;
  document.getElementById('tail-control').hidden = active.id !== 'applications';
  for (const panel of panels) panel.hidden = panel !== active;
  for (const link of document.querySelectorAll('.chapters a')) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
}
const narrowScreen = matchMedia('(max-width: 820px)');
function fitDrawer() {
  document.getElementById('flow-drawer').open = !narrowScreen.matches;
}
fitDrawer();
narrowScreen.addEventListener('change', fitDrawer);
showChapter();
window.addEventListener('hashchange', showChapter);
