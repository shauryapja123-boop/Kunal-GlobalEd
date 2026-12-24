const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

function setMenuOpen(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
}

menu.addEventListener('click', () => setMenuOpen(!nav.classList.contains('open')));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenuOpen(false);
    menu.focus();
  }
});
window.matchMedia('(max-width: 980px)').addEventListener('change', () => setMenuOpen(false));

const homeHeader = document.querySelector('.homepage .site-header');
if (homeHeader) {
  const updateHeader = () => homeHeader.classList.toggle('scrolled', window.scrollY > 24);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

document.querySelectorAll(
  '.proof-grid article, .section-heading, .service-card, .coverage-grid article, .field-cloud a, .process-grid article, .commitment-list article, .audience-grid article, .faq-grid > div, .contact-grid > div, .enquiry-form'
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

