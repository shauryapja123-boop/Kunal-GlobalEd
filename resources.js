const filters = document.querySelector('.topics');
const guides = document.querySelectorAll('.guides article');
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const category = button.textContent;
  for (const choice of filters.children) {
    choice.setAttribute('aria-pressed', String(choice === button));
  }
  for (const guide of guides) {
    guide.hidden = category !== 'All' && guide.dataset.category !== category;
  }
});

// A collection link should still open its guide after a different filter was selected.
function openResource() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  if (target.hidden && target.matches('.guides article')) filters.querySelector('button').click();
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
