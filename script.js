const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

menu.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelectorAll(
  '.section-heading, .service-card, .coverage-grid article, .field-cloud span, .process-grid article, .commitment-list article, .audience-grid article, .faq-grid > div, .contact-grid > div, .enquiry-form'
).forEach((element) => element.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

document.querySelector('#enquiry').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    'Hello Kunal GlobalEd! I would like to discuss academic support.',
    '',
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Phone: ${data.get('phone')}`,
    `Academic level: ${data.get('level')}`,
    `Support needed: ${data.get('support')}`,
    `Brief details: ${data.get('message') || 'Not provided'}`
  ].join('\n');

  window.location.href = `https://wa.me/919530054349?text=${encodeURIComponent(message)}`;
});

const quickForm = document.querySelector('#quick-enquiry');
const deadlineInput = quickForm.querySelector('[name="deadline"]');
deadlineInput.min = new Date().toISOString().split('T')[0];

quickForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    'Hello Kunal GlobalEd! I would like to discuss academic support.',
    '',
    `Support needed: ${data.get('support')}`,
    `Academic level: ${data.get('level')}`,
    `Deadline: ${data.get('deadline')}`
  ].join('\n');

  window.location.href = `https://wa.me/919530054349?text=${encodeURIComponent(message)}`;
});
