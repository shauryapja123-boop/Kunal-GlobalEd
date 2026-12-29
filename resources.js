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

const planner = document.querySelector('#planner');
const due = document.querySelector('#due');
const schedule = document.querySelector('#schedule');
const savePlan = document.querySelector('#save-plan');
const day = 86400000;
const formatDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
});

// Treat the local calendar day like a date input, independent of daylight saving.
function today() {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
}

function resetPlan() {
  due.min = new Date(today()).toISOString().slice(0, 10);
  schedule.replaceChildren();
  savePlan.hidden = true;
}
planner.hidden = false;
resetPlan();
due.addEventListener('input', resetPlan);
planner.addEventListener('submit', event => {
  event.preventDefault();
  resetPlan();
  if (!planner.reportValidity()) return;
  const start = today();
  const days = (due.valueAsNumber - start) / day;
  const milestones = [
    [0, 'Read the brief and outline your argument'],
    [0.3, 'Gather sources and organise evidence'],
    [0.7, 'Complete a first draft'],
    [0.9, 'Revise your argument and check citations'],
    [1, 'Proofread and submit before your deadline']
  ];
  const list = document.createElement('ol');
  for (const [fraction, task] of milestones) {
    const item = document.createElement('li');
    const date = document.createElement('strong');
    date.textContent = formatDate.format(start + Math.floor(days * fraction) * day);
    item.append(date, ' - ' + task);
    list.append(item);
  }
  schedule.append(list);
  savePlan.hidden = false;
});
savePlan.addEventListener('click', () => {
  const lines = [...schedule.querySelectorAll('li')].map(item => item.textContent);
  const file = new Blob(['KGE writing plan\n\n', lines.join('\n')], { type: 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'KGE-plan-' + due.value + '.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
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
