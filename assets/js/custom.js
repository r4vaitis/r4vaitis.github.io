// LD11. Laukus tikriname įvedant tekstą ir paliekant lauką.
const form = document.querySelector('#feedback');
const fields = [...form.querySelectorAll('input')];
const send = document.querySelector('#send');
const result = document.querySelector('#result');

function formatPhone(value) {
  let digits = value.replace(/\D/g, '').replace(/^370/, '').slice(0, 8);
  if (!digits) return '';
  return '+370 ' + digits.slice(0, 3) + (digits.length > 3 ? ' ' + digits.slice(3) : '');
}

function errorMessage(field) {
  const value = field.value.trim();
  if (!value) return 'Užpildykite šį lauką.';
  if (['vardas','pavarde'].includes(field.name) && !/^\p{L}+$/u.test(value))
    return 'Naudokite tik raides.';
  if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    return 'Įveskite tinkamą el. pašto adresą.';
  if (field.type === 'tel' && !/^\+370 6\d{2} \d{5}$/.test(value))
    return 'Įveskite 8 skaitmenis, pradėkite nuo 6.';
  if (field.type === 'number' && (!Number.isInteger(+value) || +value < 1 || +value > 10))
    return 'Pasirinkite sveikąjį skaičių nuo 1 iki 10.';
  return '';
}

function checkField(field) {
  const error = errorMessage(field);
  document.getElementById(field.id + '-error').textContent = error;
  field.setAttribute('aria-invalid', String(Boolean(error)));
  send.disabled = fields.some(input => errorMessage(input) !== '');
}

for (const field of fields) {
  field.addEventListener('input', () => {
    if (field.type === 'tel') field.value = formatPhone(field.value);
    checkField(field);
  });
  field.addEventListener('blur', () => checkField(field));
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (fields.some(field => errorMessage(field))) return;
  const data = {};
  const lines = [];
  for (const field of fields) {
    data[field.name] = field.type === 'number' ? Number(field.value) : field.value.trim();
    lines.push(field.labels[0].textContent + ': ' + data[field.name]);
  }
  console.log(data);
  const average = (data.turinys + data.dizainas + data.patogumas) / 3;
  lines.push(data.vardas + ' ' + data.pavarde + ': ' + average.toFixed(2));
  result.textContent = lines.join('\n');
});

form.addEventListener('reset', () => {
  for (const field of fields) {
    document.getElementById(field.id + '-error').textContent = '';
    field.removeAttribute('aria-invalid');
  }
  send.disabled = true;
  result.textContent = '';
});
