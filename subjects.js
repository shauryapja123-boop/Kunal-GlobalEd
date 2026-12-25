const searchInput = document.querySelector('#subject-search');
const searchStatus = document.querySelector('#search-status');
const subjectButtons = [...document.querySelectorAll('.subject-buttons button')];
const disciplineDetails = [...document.querySelectorAll('.discipline-list details')];
const results = document.querySelector('#subject-results');
const serviceResults = document.querySelector('#service-results');

const heading = results.querySelector('h2');
const hint = results.querySelector('p');
const defaultHeading = heading.textContent;
const defaultHint = hint.textContent;

function showServices(button) {
  subjectButtons.forEach(item => item.classList.toggle('selected', item === button));
  const keys = new Set(button ? button.dataset.services.split(',') : []);
  if (keys.has('dissertation')) keys.add('research');
  if (keys.has('writing')) keys.add('originality');
  if (keys.has('exam')) keys.add('tutoring');
  heading.textContent = button ? 'Support for ' + button.dataset.subject : defaultHeading;
  hint.textContent = button ? 'Select a service to explore what we can cover.' : defaultHint;
  for (const link of serviceResults.children) {
    link.hidden = Boolean(button) && !keys.has(link.dataset.service);
  }
  if (button && matchMedia('(max-width: 800px)').matches) {
    results.scrollIntoView({ block: 'start' });
  }
}

subjectButtons.forEach((button) => {
  button.addEventListener('click', () => showServices(button));
});

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  showServices(null);
  let visibleCount = 0;

  subjectButtons.forEach((button) => {
    const matches = button.dataset.subject.toLowerCase().includes(query);
    button.classList.toggle('hidden', query && !matches);
    if (matches) visibleCount += 1;
  });

  disciplineDetails.forEach((details) => {
    const hasVisibleSubject = [...details.querySelectorAll('.subject-buttons button')]
      .some((button) => !button.classList.contains('hidden'));
    details.hidden = query && !hasVisibleSubject;
    if (query && hasVisibleSubject) details.open = true;
  });

  searchStatus.textContent = query
    ? `${visibleCount} subject${visibleCount === 1 ? '' : 's'} found.`
    : 'Browse disciplines below or search for a subject.';
});
