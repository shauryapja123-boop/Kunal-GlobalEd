function openResource() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  const panel = target.matches('details') ? target : target.querySelector('details');
  if (panel) {
    panel.open = true;
    target.scrollIntoView({block: 'start'});
  }
}
window.addEventListener('hashchange', openResource);
document.querySelector('.resources').addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) openResource();
});
openResource();
