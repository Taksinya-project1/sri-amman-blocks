// Main WhatsApp number (91 = India). Change here if needed.
const PHONE = '919842479173';

// Gallery: photographs from the yard
const PHOTOS = [
  ['images/solid-blocks.jpg', 'Solid blocks'],
  ['images/stacked-units.jpg', 'Stacked blocks'],
  ['images/rectangle-pavers.jpg', 'Rectangle paver bricks'],
  ['images/red-pavers.jpg', 'Paver bricks'],
  ['images/red-pavers-2.jpg', 'Paver bricks'],
  ['images/grey-pavers.jpg', 'Paver bricks'],
  ['images/holed-blocks.jpg', 'Blocks with openings'],
  ['images/wall-panels.jpg', 'Compound wall panels'],
  ['images/wall-panels-2.jpg', 'Compound wall panels'],
  ['images/wall-panel.jpg', 'Compound wall panel'],
  ['images/wall-posts.jpg', 'Compound wall posts'],
  ['images/cement-rings.jpg', 'Cement rings'],
  ['images/cement-rings-2.jpg', 'Cement rings and covers'],
  ['images/truck.jpg', 'Truck'],
];

const waLink = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

document.querySelectorAll('[data-wa]').forEach(a => {
  const item = a.dataset.wa;
  a.href = waLink(`Hello Sri Amman Blocks, I would like to enquire about ${item || 'your products'}.`);
  a.target = '_blank';
  a.rel = 'noopener';
});

const form = document.getElementById('form');
// Reject blank entries and incomplete phone numbers
form.addEventListener('input', e => e.target.setCustomValidity(''));
form.addEventListener('submit', e => {
  e.preventDefault();
  [...form.querySelectorAll('input, select')].forEach(el => {
    el.value = el.value.trim();
    el.setCustomValidity('');
  });
  const { phone } = form.elements;
  const digits = phone.value.replace(/\D/g, '');
  if (phone.value && (!/^[+\d\s-]+$/.test(phone.value) || digits.length < 10 || digits.length > 13)) {
    phone.setCustomValidity('Enter a valid phone number with at least 10 digits.');
  }
  if (!form.reportValidity()) return;
  const d = Object.fromEntries(new FormData(form));
  window.open(waLink(['Hello Sri Amman Blocks,', '', `*Name:* ${d.name}`, `*Phone Number:* ${d.phone}`, `*Product:* ${d.product}`, `*Quantity:* ${d.qty}`, `*Delivery / Site Address:* ${d.place}`].join('\n')), '_blank', 'noopener');
});

const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

const src = f => (window.IMG && window.IMG[f]) || f;
const box = document.getElementById('box');
function zoom(url, label) {
  box.querySelector('img').src = url;
  box.querySelector('img').alt = label;
  box.querySelector('p').textContent = label;
  box.showModal();
}
// Product photos also open in the lightbox
document.querySelectorAll('#products article img').forEach(img => {
  img.tabIndex = 0;
  img.addEventListener('click', () => zoom(img.src, img.alt));
  img.addEventListener('keydown', e => { if (e.key === 'Enter') zoom(img.src, img.alt); });
});
PHOTOS.forEach(([file, label]) => {
  const button = document.createElement('button');
  button.innerHTML = `<img src="${src(file)}" loading="lazy" alt="${label}"><span>${label}</span>`;
  button.addEventListener('click', () => zoom(src(file), label));
  document.getElementById('shots').append(button);
});
document.getElementById('close').addEventListener('click', () => box.close());
// Previous / next through the pictures in the same section
let current = 0, group = [];
const step = d => {
  if (!group.length) return;
  current = (current + d + group.length) % group.length;
  box.querySelector('img').src = group[current].src;
  box.querySelector('img').alt = box.querySelector('p').textContent = group[current].alt;
};
document.querySelectorAll('#products article img, .shots button').forEach(el => el.addEventListener('click', () => {
  const img = el.tagName === 'IMG' ? el : el.querySelector('img');
  group = [...img.closest('section').querySelectorAll('article img, .shots img')];
  current = group.indexOf(img);
}));
box.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => step(Number(b.dataset.step))));
box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });

// Highlight the current section in the navigation
const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) nav.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.hash === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50%' });
document.querySelectorAll('main section').forEach(s => spy.observe(s));

// Back to top arrow
const top_ = document.getElementById('top');
addEventListener('scroll', () => top_.classList.toggle('show', scrollY > 500), { passive: true });
top_.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
box.addEventListener('click', e => { if (e.target === box) box.close(); });

// Header state and gentle entrance animations
const head = document.querySelector('header');
addEventListener('scroll', () => head.classList.toggle('small', scrollY > 40), { passive: true });
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('main h2, article, .row, .split > *, .shots button, .two > *').forEach(el => { el.classList.add('rv'); reveal.observe(el); });
}
