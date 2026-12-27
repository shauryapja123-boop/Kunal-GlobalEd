const search = document.querySelector('#subject-search');
const statusText = document.querySelector('#search-status');
const clearSearch = document.querySelector('#clear-search');
const suggestions = document.querySelector('.suggestions');
const fields = [...document.querySelectorAll('.field-list article')];
const dialog = document.querySelector('#subject-results');
const serviceLinks = [...dialog.querySelectorAll('[data-service]')];

const aliases = new Map([
  ['ai', 'artificial intelligence'], ['cs', 'computer science'],
  ['it', 'computer science'], ['math', 'mathematics'], ['maths', 'mathematics'],
  ['stats', 'statistics'], ['seo', 'seo'], ['search engine optimisation', 'seo'],
  ['search engine optimization', 'seo'], ['hr', 'human resource management'],
  ['hrm', 'human resource management'], ['ml', 'machine learning'],
  ['dsa', 'data structures and algorithms'], ['scm', 'supply chain management']
]);

function normalise(text) {
  return text.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
}

function filterTopics() {
  const input = normalise(search.value);
  const query = aliases.get(input) || input;
  let groups = 0;
  let topics = 0;
  for (const field of fields) {
    const match = normalise(field.querySelector('h3').textContent).includes(query);
    let visible = 0;
    for (const row of field.querySelectorAll('li')) {
      row.hidden = !match && !normalise(row.textContent).includes(query);
      if (!row.hidden) visible++;
    }
    field.hidden = !visible;
    if (visible) groups++;
    topics += visible;
  }
  clearSearch.hidden = !search.value;
  statusText.textContent = topics
    ? groups + ' discipline' + (groups === 1 ? '' : 's') + ' \u00b7 ' + topics + ' topic' + (topics === 1 ? '' : 's')
    : 'No matches. Try a broader term or ask us below.';
}

search.addEventListener('input', filterTopics);
suggestions.hidden = false;
suggestions.addEventListener('click', event => {
  if (event.target.matches('a')) {
    search.value = '';
    filterTopics();
    return;
  }
  if (!event.target.matches('button')) return;
  search.value = event.target.textContent;
  filterTopics();
  search.focus();
});
clearSearch.addEventListener('click', () => {
  search.value = '';
  filterTopics();
  search.focus();
});
window.addEventListener('pageshow', filterTopics);

document.querySelector('.field-list').addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || !dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const field = link.closest('article');
  const topic = link.textContent;
  dialog.querySelector('#field-name').textContent = field.querySelector('h3').textContent;
  dialog.querySelector('#topic-name').textContent = topic;
  dialog.querySelector('#topic-enquiry').href = link.href;
  const services = field.dataset.services.split(' ');
  for (const service of serviceLinks) {
    service.hidden = !services.includes(service.dataset.service);
    service.href = 'services.html?subject=' + encodeURIComponent(topic) + '#' + service.dataset.service;
  }
  dialog.showModal();
  dialog.scrollTop = 0;
});
