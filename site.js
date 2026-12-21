const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu.hidden = false;
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

const hero = document.querySelector('.hero');
if (hero) {
  const slides = hero.querySelectorAll('.slide');
  const markers = hero.querySelectorAll('.progress button');
  const [previous, next] = hero.querySelectorAll('.step button');
  const counter = hero.querySelector('.progress strong');
  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
      markers[i].setAttribute('aria-pressed', i === current);
    });
    counter.textContent = String(current + 1).padStart(2, '0');
  }

  markers.forEach((marker, index) => marker.addEventListener('click', () => showSlide(index)));
  previous.addEventListener('click', () => showSlide(current - 1));
  next.addEventListener('click', () => showSlide(current + 1));
  hero.querySelector('.controls').hidden = false;

  const links = navigation.querySelectorAll('a');
  const sections = Array.from(links, link => document.querySelector(link.hash));
  function updateNavigation() {
    const threshold = document.querySelector('.site-header').offsetHeight + 50;
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= threshold) active = index;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1) {
      active = sections.length - 1;
    }
    if (links[active].hasAttribute('aria-current')) return;
    links.forEach(link => link.removeAttribute('aria-current'));
    links[active].setAttribute('aria-current', 'location');
  }
  updateNavigation();
  window.addEventListener('scroll', updateNavigation, { passive: true });
  window.addEventListener('resize', updateNavigation);
}

const filters = document.querySelector('.filters');
if (filters) {
  const buttons = filters.querySelectorAll('button');
  const products = document.querySelectorAll('[data-category]');
  filters.hidden = false;
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
      products.forEach(product => {
        product.hidden = category !== 'all' && category !== product.dataset.category;
      });
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    });
  });
}
