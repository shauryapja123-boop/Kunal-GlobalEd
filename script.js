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

const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

document.querySelectorAll(
  '.proof-grid article, .section-heading, .university-grid article, .service-card, .coverage-grid article, .field-cloud a, .process-grid article, .commitment-list article, .audience-grid article, .faq-grid > div, .contact-grid > div, .enquiry-form'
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

const universityFilters = document.querySelectorAll('.university-filters button');
const universityCards = document.querySelectorAll('.university-grid article');

universityFilters.forEach((button) => {
  button.addEventListener('click', () => {
    const country = button.dataset.country;
    universityFilters.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    universityCards.forEach((card) => {
      card.classList.toggle('hidden', country !== 'all' && card.dataset.country !== country);
    });
  });
});

function openWhatsApp(message) {
  window.location.href = `https://wa.me/919530054349?text=${encodeURIComponent(message)}`;
}

function handleEnquiry(form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);

    if (data.get('website')) return;

    const message = [
      'Hello Kunal GlobalEd! I would like to discuss academic support.',
      '',
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone')}`,
      `Country of residence: ${data.get('country') || 'Not provided'}`,
      `Preferred currency: ${data.get('currency') || 'Not provided'}`,
      ...(data.get('timezone') ? [`Preferred time zone: ${data.get('timezone')}`] : []),
      ...(data.get('destination') ? [`Study destination: ${data.get('destination')}`] : []),
      `Academic subject: ${data.get('subject')}`,
      `Academic level: ${data.get('level')}`,
      `Service required: ${data.get('support')}`,
      `Brief details: ${data.get('message') || 'Not provided'}`
    ].join('\n');

    openWhatsApp(message);
  });
}

const enquiryForm = document.querySelector('#enquiry');
if (enquiryForm) handleEnquiry(enquiryForm);

const contactEnquiry = document.querySelector('#contact-enquiry');
if (contactEnquiry) handleEnquiry(contactEnquiry);

const studentInquiry = document.querySelector('#student-inquiry');
if (studentInquiry) handleEnquiry(studentInquiry);

const studentLogin = document.querySelector('#student-login');
if (studentLogin) {
  studentLogin.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.querySelector('#login-status');
    status.textContent = 'Student portal login is coming in the next phase. Request access through WhatsApp for current support.';
  });
}

