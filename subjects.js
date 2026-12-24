const serviceMap = {
  assignments: { label: 'Assignments & academic writing', href: 'assignment-help.html' },
  projects: { label: 'Projects & technical guidance', href: 'project-help.html' },
  dissertation: { label: 'Dissertations & thesis', href: 'dissertation-thesis-help.html' },
  presentations: { label: 'Presentations & slides', href: 'presentation-help.html' },
  exam: { label: 'Exam preparation', href: 'exam-preparation.html' },
  writing: { label: 'Writing & editing', href: 'writing-editing.html' }
};

const searchInput = document.querySelector('#subject-search');
const searchStatus = document.querySelector('#search-status');
const subjectButtons = [...document.querySelectorAll('.subject-buttons button')];
const disciplineDetails = [...document.querySelectorAll('.discipline-list details')];
const results = document.querySelector('#subject-results');
const serviceResults = document.querySelector('#service-results');

function showServices(button) {
  subjectButtons.forEach((item) => item.classList.remove('selected'));
  button.classList.add('selected');
  const subject = button.dataset.subject;
  const keys = button.dataset.services.split(',');
  results.querySelector('h2').textContent = `Support for ${subject}`;
  results.querySelector('p').textContent = 'Relevant KGE services are listed below. Final support capacity is confirmed after reviewing your brief.';
  serviceResults.innerHTML = keys.map((key) => {
    const service = serviceMap[key];
    return `<a href="${service.href}">${service.label}<span>↗</span></a>`;
  }).join('');
}

subjectButtons.forEach((button) => {
  button.addEventListener('click', () => showServices(button));
});

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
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
