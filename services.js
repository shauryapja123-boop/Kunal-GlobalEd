const filters = document.querySelector('.filters');
const offerings = [...document.querySelectorAll('.offerings article')];
const count = document.querySelector('.directory-heading [role="status"]');
const chosenTopic = new URLSearchParams(location.search).get('subject');
if (chosenTopic) {
  for (const link of document.querySelectorAll('.catalogue a[href^="contact.html"]')) {
    const url = new URL(link.href);
    url.searchParams.set('subject', chosenTopic.slice(0, 100));
    link.href = url.href;
  }
}

function filterServices(group) {
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === group));
  }
  for (const item of offerings) {
    item.hidden = group !== 'all' && item.dataset.group !== group;
  }
  count.textContent = offerings.filter(item => !item.hidden).length + ' services';
}

filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (location.hash) history.replaceState(null, '', location.href.split('#')[0]);
  filterServices(button.dataset.filter);
});

function revealService() {
  const item = offerings.find(entry => '#' + entry.id === location.hash);
  if (!item) return;
  if (item.hidden) filterServices('all');
  item.querySelector('details').open = true;
  item.scrollIntoView({ behavior: 'instant', block: 'start' });
}

window.addEventListener('hashchange', revealService);
revealService();
