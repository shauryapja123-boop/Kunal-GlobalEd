// Add new residence markets here. Currency and destination options share this list.
const residenceCurrencies = {
  Argentina: 'ARS', Australia: 'AUD', Austria: 'EUR', Bahrain: 'BHD',
  Bangladesh: 'BDT', Belgium: 'EUR', Brazil: 'BRL', Brunei: 'BND',
  Cambodia: 'KHR', Canada: 'CAD', China: 'CNY', Colombia: 'COP',
  Cyprus: 'EUR', 'Czech Republic (Czechia)': 'CZK', Denmark: 'DKK',
  Egypt: 'EGP', Estonia: 'EUR', Finland: 'EUR', France: 'EUR',
  Germany: 'EUR', Ghana: 'GHS', Greece: 'EUR', 'Hong Kong': 'HKD',
  Hungary: 'HUF', India: 'INR', Indonesia: 'IDR', Ireland: 'EUR',
  Israel: 'ILS', Italy: 'EUR', Japan: 'JPY', Jordan: 'JOD',
  Kazakhstan: 'KZT', Kenya: 'KES', Kuwait: 'KWD', Malaysia: 'MYR',
  Maldives: 'MVR', Mauritius: 'MUR', Mexico: 'MXN', Nepal: 'NPR',
  Netherlands: 'EUR', 'New Zealand': 'NZD', Nigeria: 'NGN', Norway: 'NOK',
  Oman: 'OMR', Pakistan: 'PKR', Philippines: 'PHP', Poland: 'PLN',
  Portugal: 'EUR', Qatar: 'QAR', 'Saudi Arabia': 'SAR', Singapore: 'SGD',
  'United Arab Emirates': 'AED', 'United Kingdom': 'GBP', 'United States': 'USD'
};

function configureMarkets(form) {
  const { country, currency, destination } = form.elements;
  for (const name of Object.keys(residenceCurrencies).sort()) {
    country.add(new Option(name, name));
    destination.list.append(new Option(name, name));
  }
  country.add(new Option('Other', 'Other'));

  const names = new Intl.DisplayNames(['en'], { type: 'currency' });
  for (const code of [...new Set(Object.values(residenceCurrencies))].sort()) {
    const parts = new Intl.NumberFormat('en', {
      style: 'currency', currency: code, currencyDisplay: 'narrowSymbol'
    }).formatToParts(1);
    const symbol = parts.find(part => part.type === 'currency').value;
    const suffix = symbol === code ? '' : ' (' + symbol + ')';
    currency.add(new Option(code + ' — ' + names.of(code) + suffix, code));
  }

  country.addEventListener('change', () => {
    currency.value = residenceCurrencies[country.value] || '';
  });
}

document.querySelectorAll('#contact-enquiry, #student-inquiry').forEach(configureMarkets);

const requestedService = new URLSearchParams(location.search).get('service');
const requestedSubject = new URLSearchParams(location.search).get('subject');
const subjectInput = document.querySelector('#contact-enquiry input[name="subject"]');
if (subjectInput && requestedSubject) subjectInput.value = requestedSubject.slice(0, 100);
if (requestedService) {
  const support = document.querySelector('#contact-enquiry select[name="support"]');
  const choice = support && [...support.options].find(option => option.dataset.service === requestedService);
  if (choice) choice.selected = true;
}
