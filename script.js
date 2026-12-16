// VIBEBOX — конфігуратор замовлення

// Кнопки «Обрати START / PRO» підставляють тариф у форму
const planSelect = document.querySelector('#plan');

document.querySelectorAll('.choose').forEach(btn => {
  btn.addEventListener('click', () => {
    planSelect.value = btn.dataset.plan;
    document.querySelector('#order-form').scrollIntoView({ behavior: 'smooth' });
    planSelect.focus({ preventScroll: true });
  });
});

// Перевірка форми (демонстраційний режим, без відправки)
const form = document.querySelector('#order');
const result = document.querySelector('#result');

form.addEventListener('input', () => {
  result.textContent = '';
});

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!form.reportValidity()) {
    result.textContent = 'Перевірте обов’язкові поля форми.';
    return;
  }
  result.textContent = 'Тест пройдено: форму заповнено коректно. Дані не надіслано (демонстраційний режим).';
});

// Шапка: фон з’являється після прокрутки
const header = document.querySelector('.top');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Бічна навігація 01–06: підсвічує поточний розділ,
// а стрілка веде до наступного
const railLinks = [...document.querySelectorAll('.rail a[data-target]')];
const nextLink = document.querySelector('.rail-next');
const sections = railLinks.map(a => document.getElementById(a.dataset.target));

const setActive = index => {
  railLinks.forEach((a, i) => {
    a.classList.toggle('active', i === index);
    if (i === index) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  const next = sections[index + 1];
  nextLink.hidden = !next;
  if (next) nextLink.href = '#' + next.id;
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) setActive(sections.indexOf(entry.target));
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(s => observer.observe(s));
setActive(0);
